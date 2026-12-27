import {
  RestClient,
  type AllMidsResponse,
  type Candle,
  type ExchangeResponse,
  type OrderResponseData,
  type OrderStatus,
  type PerpAssetPosition,
  type SubmitLimitOrderRequest,
} from '@siebly/hyperliquid-api';

// Response types come from the package, so every field access below is checked.
function readMid(mids: AllMidsResponse, coin: string): string | null {
  return mids[coin] ?? null;
}

function latestClose(candles: Candle[]): string | null {
  return candles.at(-1)?.c ?? null;
}

function openPositions(positions: PerpAssetPosition[]): PerpAssetPosition[] {
  return positions.filter(({ position }) => Number(position.szi) !== 0);
}

// Request types catch misspelled fields and invalid values before the code runs.
function postOnlyBid(symbol: string, price: string, size: string): SubmitLimitOrderRequest {
  return { symbol, side: 'buy', price, size, postOnly: true };
}

// Narrow the response union instead of casting it.
export function describeOrderResult(
  result: ExchangeResponse<OrderResponseData>,
): string {
  if (result.status !== 'ok') {
    return `Rejected: ${result.response}`;
  }
  const status: OrderStatus | undefined = result.response.data.statuses[0];
  if (!status) return 'No order status returned.';
  if ('error' in status) return `Order rejected: ${status.error}`;
  if ('resting' in status) return `Resting order ${status.resting.oid}`;
  return `Filled ${status.filled.totalSz} at ${status.filled.avgPx}`;
}

async function main() {
  const client = new RestClient();

  const mids: AllMidsResponse = await client.getAllMids();
  const btcMid = readMid(mids, 'BTC');
  console.log('BTC mid price:', btcMid);

  const candles: Candle[] = await client.getCandles({
    coin: 'BTC',
    interval: '1h',
    startTime: Date.now() - 24 * 60 * 60 * 1000,
  });
  console.log('Latest 1h close:', latestClose(candles));

  // Build a typed order request. Nothing is signed or submitted here.
  // Prices are strings with the precision Hyperliquid accepts for the asset.
  const bid: SubmitLimitOrderRequest = postOnlyBid('BTC', '50000', '0.001');
  console.log('Typed order request:', bid);

  // Account queries need only the public account address, never a private key.
  const accountAddress = process.env.HYPERLIQUID_ACCOUNT_ADDRESS;
  if (accountAddress) {
    const summary = await new RestClient({ accountAddress }).getPerpAccountSummary();
    for (const { position } of openPositions(summary.assetPositions)) {
      console.log(position.coin, 'size:', position.szi, 'uPnL:', position.unrealizedPnl);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
