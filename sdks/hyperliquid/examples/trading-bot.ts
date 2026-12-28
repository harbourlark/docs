import {
  RestClient,
  WebsocketClient,
  type Candle,
  type ExchangeResponse,
  type OpenOrder,
  type OrderResponseData,
  type OrderStatus,
  type PerpAssetPosition,
  type ResolvedAsset,
  type SubmitLimitOrderRequest,
} from '@siebly/hyperliquid-api';

// Example Hyperliquid trading bot: a moving average crossover on BTC perpetuals.
// Dry run by default. It only signs and submits orders when HYPERLIQUID_BOT_LIVE=true,
// and then only on Testnet unless HYPERLIQUID_TESTNET=false is also set.

const COIN = 'BTC';
const INTERVAL = '5m';
const INTERVAL_MS = 5 * 60 * 1000;
const FAST_PERIOD = 9;
const SLOW_PERIOD = 21;
const ORDER_SIZE = '0.001'; // BTC
const SLIPPAGE = 0.01; // IOC limit price offset from the latest close
const LIVE = process.env.HYPERLIQUID_BOT_LIVE === 'true';
const TESTNET = process.env.HYPERLIQUID_TESTNET !== 'false';

type Signal = 'long' | 'short' | 'none';

const privateKey = process.env.HYPERLIQUID_API_WALLET_KEY;
const accountAddress = process.env.HYPERLIQUID_ACCOUNT_ADDRESS;
if (LIVE && (!privateKey || !accountAddress)) {
  throw new Error(
    'Live mode needs HYPERLIQUID_API_WALLET_KEY and HYPERLIQUID_ACCOUNT_ADDRESS.',
  );
}

const rest = new RestClient({
  testnet: TESTNET,
  ...(LIVE ? { privateKey, accountAddress } : {}),
});
const stream = new WebsocketClient({ testnet: TESTNET });

// Closed candles, oldest first, keyed by open time so stream updates replace in place.
const closed = new Map<number, Candle>();
let current: Candle | undefined;
let asset: ResolvedAsset;
let busy = false;
let lastSignal: Signal = 'none';

function sma(candles: Candle[], period: number, endOffset = 0): number {
  const end = candles.length - endOffset;
  const window = candles.slice(end - period, end);
  return window.reduce((sum, candle) => sum + Number(candle.c), 0) / period;
}

function crossover(candles: Candle[]): Signal {
  if (candles.length < SLOW_PERIOD + 1) return 'none';
  const fastNow = sma(candles, FAST_PERIOD);
  const slowNow = sma(candles, SLOW_PERIOD);
  const fastPrev = sma(candles, FAST_PERIOD, 1);
  const slowPrev = sma(candles, SLOW_PERIOD, 1);
  if (fastPrev <= slowPrev && fastNow > slowNow) return 'long';
  if (fastPrev >= slowPrev && fastNow < slowNow) return 'short';
  return 'none';
}

// Hyperliquid accepts integer prices, and otherwise at most 5 significant figures
// and (6 - szDecimals) decimal places for perpetuals. Round towards the market.
function formatPrice(price: number, side: 'buy' | 'sell'): string {
  const maxDecimals = Math.max(0, 6 - (asset.szDecimals ?? 0));
  for (let decimals = maxDecimals; decimals >= 0; decimals -= 1) {
    const factor = 10 ** decimals;
    const scaled = side === 'buy' ? Math.ceil(price * factor) : Math.floor(price * factor);
    const text = (scaled / factor).toFixed(decimals);
    const [integer, fraction = ''] = text.split('.');
    const significant = `${integer}${fraction}`.replace(/^0+/, '').length;
    if (!fraction || significant <= 5) {
      return fraction ? text.replace(/0+$/, '').replace(/\.$/, '') : text;
    }
  }
  return String(side === 'buy' ? Math.ceil(price) : Math.floor(price));
}

function formatSize(size: string): string {
  const decimals = asset.szDecimals ?? 0;
  const factor = 10 ** decimals;
  const floored = Math.floor(Number(size) * factor + 1e-9) / factor;
  const text = floored.toFixed(decimals);
  return text.includes('.') ? text.replace(/0+$/, '').replace(/\.$/, '') : text;
}

function describeStatus(status: OrderStatus | undefined): string {
  if (!status) return 'no status returned';
  if ('error' in status) return `rejected: ${status.error}`;
  if ('resting' in status) return `resting, order ${status.resting.oid}`;
  return `filled ${status.filled.totalSz} at ${status.filled.avgPx}`;
}

function describeResult(result: ExchangeResponse<OrderResponseData>): string {
  if (result.status !== 'ok') return `request rejected: ${result.response}`;
  return describeStatus(result.response.data.statuses[0]);
}

async function positionSize(): Promise<number> {
  if (!accountAddress) return 0;
  const summary = await rest.getPerpAccountSummary();
  const row: PerpAssetPosition | undefined = summary.assetPositions.find(
    ({ position }) => position.coin === COIN,
  );
  return row ? Number(row.position.szi) : 0;
}

async function cancelOpenOrders(): Promise<void> {
  if (!accountAddress) return;
  const open: OpenOrder[] = await rest.getOpenOrders();
  const mine = open.filter((order) => order.coin === COIN);
  if (!mine.length) return;
  const result = await rest.cancelOrders({
    cancels: mine.map((order) => ({ a: COIN, o: order.oid })),
  });
  console.log(`Cancelled ${mine.length} open ${COIN} order(s):`, JSON.stringify(result));
}

async function placeIoc(
  side: 'buy' | 'sell',
  size: string,
  referencePrice: number,
  reduceOnly: boolean,
): Promise<void> {
  const rawPrice =
    side === 'buy' ? referencePrice * (1 + SLIPPAGE) : referencePrice * (1 - SLIPPAGE);
  const order: SubmitLimitOrderRequest = {
    symbol: COIN,
    side,
    price: formatPrice(rawPrice, side),
    size: formatSize(size),
    timeInForce: 'IOC',
    reduceOnly,
  };
  if (Number(order.size) <= 0) return;
  if (!LIVE) {
    console.log('Dry run, order not sent:', order);
    return;
  }
  const result = await rest.submitLimitOrder(order);
  console.log(`${side} ${order.size} ${COIN} at ${order.price}:`, describeResult(result));
}

async function act(signal: Signal, referencePrice: number): Promise<void> {
  const position = LIVE || accountAddress ? await positionSize() : 0;
  console.log(
    `Signal ${signal} at ${referencePrice}. Position: ${position} ${COIN}. Mode: ${
      LIVE ? (TESTNET ? 'live Testnet' : 'live Mainnet') : 'dry run'
    }`,
  );
  if (LIVE) await cancelOpenOrders();

  if (signal === 'long') {
    if (position < 0) await placeIoc('buy', String(-position), referencePrice, true);
    if (position <= 0) await placeIoc('buy', ORDER_SIZE, referencePrice, false);
  } else if (signal === 'short') {
    if (position > 0) await placeIoc('sell', String(position), referencePrice, true);
    if (position >= 0) await placeIoc('sell', ORDER_SIZE, referencePrice, false);
  }
}

async function onClosedCandle(): Promise<void> {
  const candles = [...closed.values()].sort((a, b) => a.t - b.t);
  const signal = crossover(candles);
  const latest = candles.at(-1);
  if (signal === 'none' || signal === lastSignal || !latest) return;
  lastSignal = signal;
  await act(signal, Number(latest.c));
}

function record(candle: Candle): boolean {
  // A candle is closed once a candle with a later open time arrives.
  if (current && candle.t > current.t) {
    closed.set(current.t, current);
    current = candle;
    return true;
  }
  if (!current || candle.t === current.t) current = candle;
  return false;
}

async function main(): Promise<void> {
  asset = await rest.resolveAsset(COIN);
  const history = await rest.getCandles({
    coin: COIN,
    interval: INTERVAL,
    startTime: Date.now() - (SLOW_PERIOD + 30) * INTERVAL_MS,
  });
  const now = Date.now();
  for (const candle of history) {
    if (candle.T < now) closed.set(candle.t, candle);
    else current = candle;
  }
  console.log(
    `Loaded ${closed.size} closed ${INTERVAL} ${COIN} candles. Network: ${
      TESTNET ? 'Testnet' : 'Mainnet'
    }. Mode: ${LIVE ? 'live' : 'dry run'}.`,
  );

  stream.on('exception', (event) => console.error('Stream error:', event));
  stream.on('message', (event) => {
    if (event.channel !== 'candle' || event.data.s !== COIN) return;
    if (!record(event.data) || busy) return;
    busy = true;
    onClosedCandle()
      .catch((error) => console.error('Signal handling failed:', error))
      .finally(() => {
        busy = false;
      });
  });

  const stop = () => {
    stream.closeAll();
    process.exit(0);
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);

  await stream.subscribe({ type: 'candle', coin: COIN, interval: INTERVAL });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
