---
title: "Hyperliquid TypeScript & JavaScript SDK for Node.js"
description: "Open-source Hyperliquid TypeScript and JavaScript SDK for Node.js (@siebly/hyperliquid-api). Typed REST, WebSocket streams, WebSocket API, perpetuals, Spot, HIP-3, Testnet and API wallet signing."
faq:
  - q: "Can I use the Hyperliquid API without an account?"
    a: "Yes. Public Hyperliquid market data requires no account, registration or API key. Call getAllMids() for current perpetual and Spot mid prices. Requests are subject to Hyperliquid API rate limits: each IP address has a REST weight budget of 1200 per minute."
  - q: "Does Hyperliquid have an API key?"
    a: "Hyperliquid uses API wallets instead of API key and secret pairs. Your main account approves an API wallet, which signs orders and cancellations on its behalf. Reading positions and balances needs only the public address of the main account. Use a dedicated API wallet with minimum required permissions, keep its key on your server, and apply strict IP whitelists on servers and infrastructure wherever supported."
  - q: "Can I use the Hyperliquid SDK with JavaScript and TypeScript?"
    a: "Yes. @siebly/hyperliquid-api includes ES module and CommonJS builds along with its own TypeScript definitions. Follow the Hyperliquid JavaScript SDK guide to run a program without compiling, or use the typed Hyperliquid TypeScript examples."
  - q: "Does the Hyperliquid SDK support Spot and HIP-3 markets?"
    a: "Yes. The same SDK covers native perpetuals, Hyperliquid Spot and HIP-3 perpetual markets. Call nameToCoin() to resolve a readable Spot pair such as HYPE/USDC to the coin identifier used by the API. See the Hyperliquid perpetuals API guide for futures positions, funding and orders."
  - q: "How do I stream live Hyperliquid prices?"
    a: "Create a WebsocketClient, register a listener for the message event, and subscribe to { type: 'allMids' } or { type: 'l2Book', coin: 'BTC' }. The client reconnects and restores subscriptions after an unexpected disconnect. Close it with closeAll() when the program stops. See Hyperliquid WebSocket streams, or use the WebSocket API when you want a promise for a single request."
  - q: "Is there a Hyperliquid testnet for API development?"
    a: "Yes. Pass testnet: true to REST and WebSocket clients. Approve a separate API wallet on Testnet and use a Testnet account funded with test USDC. The Hyperliquid Testnet guide shows how to check the connection and place a test order."
---

<script setup>
import sdk from './.vitepress/generated.json';
</script>

# Hyperliquid TypeScript & JavaScript API SDK

[`@siebly/hyperliquid-api`](https://www.npmjs.com/package/@siebly/hyperliquid-api) is a Hyperliquid TypeScript and JavaScript SDK for Node.js covering perpetuals, Spot, HIP-3, market data, account queries, signed trading actions and WebSocket subscriptions. Use a dedicated API wallet with minimum required permissions when enabling authenticated actions.

Start with a public price request, then add account access, orders or streaming updates as needed.

<p class="sdk-release">JavaScript &amp; TypeScript <span>·</span> v{{ sdk.version }} <template v-if="sdk.license"><span>·</span> {{ sdk.license }} license</template></p>

## Installation

<!--@include: ./.vitepress/snippets/installation.md-->

## First request {#usage}

Follow the [Node.js quickstart](/getting-started) to read a public BTC price. It includes the complete JavaScript program, run command and expected output. No credentials are needed.

## Clients

| Client                                                  | Purpose                                                                  |
| ------------------------------------------------------- | ------------------------------------------------------------------------ |
| [`RestClient`](/api/classes/RestClient)                 | Query market data and account state, or submit signed actions over HTTP. |
| [`WebsocketClient`](/api/classes/WebsocketClient)       | Subscribe to market data and account updates.                            |
| [`WebsocketAPIClient`](/api/classes/WebsocketAPIClient) | Call the REST client's methods over a WebSocket connection.              |

See [Clients](/clients) for setup and cleanup, or the [API reference](/reference) for methods and types.

## Common tasks

| Task                                 | Guide                                         |
| ------------------------------------ | --------------------------------------------- |
| Read prices, order books and candles | [Market data](/guides/market-data)            |
| Diagnose API errors and rejected orders | [Hyperliquid API errors](/guides/errors#error-diagnostics) |
| Receive market updates               | [WebSocket subscriptions](/guides/websockets) |
| Query accounts or configure a signer | [Authentication](/guides/authentication)      |
| Choose a network and set timeouts    | [Configuration](/guides/configuration)        |
| Trade perpetuals, Spot or HIP-3 | [Perpetuals](/guides/hyperliquid-perpetuals-api), [Spot](/guides/hyperliquid-spot-api) and [HIP-3](/guides/hyperliquid-hip3-api) |
| Set up a TypeScript project | [Hyperliquid TypeScript SDK](/environments/typescript) |
| Connect alerts from TradingView | [TradingView webhooks](/guides/tradingview-webhook) |

## Read Hyperliquid prices with TypeScript {#typescript-example}

This program uses `RestClient` to read BTC, ETH, SOL and HYPE perpetual prices, 24-hour changes and trading volume. It needs no API wallet or private key. Save it as `hyperliquid-prices.mts` and run `node hyperliquid-prices.mts`.

<<< @/../examples/hyperliquid-prices.ts

## Build a market data service with Hyperliquid and nine other exchanges {#market-data-service}

This reusable TypeScript module uses the [Siebly SDKs](https://siebly.io/) to build a backend for a web or mobile application. It reads prices and order books from Hyperliquid, Binance, Bybit, OKX, Bitget, KuCoin, Gate.io, Coinbase, Kraken and HTX, and it can run as an HTTP server that serves a browser page.

### Install the SDKs {#market-data-install}

Use Node.js 24 or later.

```sh
mkdir exchange-market-data
cd exchange-market-data
npm init -y
npm pkg set type=module
npm install @siebly/hyperliquid-api binance bybit-api okx-api bitget-api kucoin-api gateio-api coinbase-api @siebly/kraken-api @siebly/htx-api
```

| Exchange | SDK calls |
| --- | --- |
| Hyperliquid | `getPerpAssetContexts()`, `getOrderBook()` |
| Binance | `get24hrChangeStatistics()`, `getOrderBook()` |
| Bybit | `getTickers()`, `getOrderbook()` |
| OKX | `getTickers()`, `getOrderBook()` |
| Bitget | `getSpotTicker()`, `getSpotOrderBookDepth()` |
| KuCoin | `getTickers()`, `getOrderBookLevel100()` |
| Gate.io | `getSpotTicker()`, `getSpotOrderBook()` |
| Coinbase | `getPublicProducts()`, `getPublicProductBook()` |
| Kraken | `getAssetPairs()`, `getTicker()`, `getOrderBook()` |
| HTX | `getTickers()`, `get24hMarketSummary()`, `getMarketDepth()` |

Hyperliquid data comes from perpetual markets quoted in USDC. The other exchanges use Spot markets, quoted in USD on Coinbase and Kraken and in USDT elsewhere. The service keeps these fields in each result. For different market names, use the [crypto trading pairs API guide](/guides/crypto-trading-pairs-api).

### Run the service {#market-data-run}

Save the complete program below as `crypto-exchange-service.mts`, then run one of these commands:

```sh
node crypto-exchange-service.mts BTC,ETH,SOL
node crypto-exchange-service.mts BTC hyperliquid,binance,kraken
node crypto-exchange-service.mts --serve
```

With `--serve`, open [http://127.0.0.1:8080](http://127.0.0.1:8080) to load prices and order books in the browser. Other clients can call the JSON endpoints:

```sh
curl 'http://127.0.0.1:8080/api/tickers?assets=BTC,ETH&exchanges=hyperliquid,binance'
curl 'http://127.0.0.1:8080/api/orderbooks?asset=BTC'
curl 'http://127.0.0.1:8080/api/health'
```

| Endpoint | Response |
| --- | --- |
| `/api/tickers?assets=BTC,ETH` | Price, 24-hour change and quote volume for up to 10 assets. Assets without a price are listed under `missing`. |
| `/api/orderbooks?asset=BTC` | Up to 10 bid and ask levels and the bid-ask spread as a percentage. |
| `/api/health` | Active and queued requests, cache size, and request, failure and latency information for each exchange. |

The optional `exchanges` parameter accepts the names used in the command above. Invalid input returns HTTP 400. If some exchanges fail, the server still returns HTTP 200 with an individual status for every exchange. If every selected exchange is unavailable, it returns HTTP 503.

### Import the service into your application {#market-data-import}

Save this as `app.mts` beside the service file:

```typescript
import { createExchangeService } from './crypto-exchange-service.mts';

const exchanges = createExchangeService({
  cacheMs: 5_000,
  timeoutMs: 4_000,
  concurrency: 3,
});

const prices = await exchanges.getTickers('BTC,HYPE', ['hyperliquid', 'binance']);
for (const result of prices) {
  if (result.status === 'unavailable') {
    console.error(result.exchange, result.error);
    continue;
  }
  // Use stale data for display, but check the status before using it for trading.
  console.log(result.exchange, result.status, result.data);
}

const books = await exchanges.getOrderBooks('BTC', ['hyperliquid']);
console.log(books[0]?.data?.spreadPercent);
```

Run `node app.mts`. Create the service once when your application starts. Each service instance creates one REST client per exchange and reuses those clients.

### Caching, concurrency and exchange failures {#market-data-failures}

| Option | Default | Behaviour |
| --- | --- | --- |
| `cacheMs` | 10,000 | Return cached data for this many milliseconds. Results read from this cache have the status `cached`. |
| `staleMs` | 60,000 | After the cache expires, return the previous data as `stale` for up to this many additional milliseconds if a new request fails. |
| `timeoutMs` | 8,000 | Stop waiting for an exchange operation after this time. The underlying SDK request continues until it finishes or reaches the SDK's own timeout. |
| `concurrency` | 5 | Maximum number of exchange operations running at once within the service. |
| `maxCacheEntries` | 200 | Maximum number of cached ticker responses and, separately, cached order books. The least recently used entry is removed first. |

Identical requests that arrive while a request is still running share its result. The service retries a read once after a delay of 250 to 499 milliseconds when the error is an HTTP 5xx response or a recognised network error. HTTP 429 and 418 pause that exchange for 30 seconds without an immediate retry. Three consecutive failures also pause it for 30 seconds. After the pause, the next request tests the exchange again.

An invalid market on an exchange counts as a failed request for order books, so choose listed markets before polling. Each response includes `receivedAt`, which is the time the service received the data.

### Deploy the market data service {#market-data-deploy}

The server listens on `127.0.0.1`. Set `PORT` to change the port. To require a token for the JSON endpoints, set `EXCHANGE_SERVICE_TOKEN` on the server and send `Authorization: Bearer <token>` from your backend. The built-in browser page does not send a token, so use that page for local testing and keep the token out of public frontend code.

Use a reverse proxy for HTTPS and connect your own frontend through an authenticated backend. The cache is held in memory, so each server process has its own copy. For continuous updates, use the [crypto WebSocket API guide](/guides/crypto-websocket-api). To add account balances or orders, follow the [crypto portfolio API guide](https://docs.siebly.com/hyperliquid/guides/crypto-portfolio-api.html) and the [crypto trading API guide](/guides/crypto-trading-api). For those requests, use dedicated keys with strict IP whitelists wherever supported, grant only the minimum required permissions and disable withdrawals.


### Complete market data service program {#market-data-program}

<details>
<summary>Show crypto-exchange-service.mts</summary>

<<< @/../examples/crypto-exchange-service.ts

</details>

## Why use JavaScript or TypeScript for the Hyperliquid API {#why-javascript}

The Hyperliquid API is the same REST and WebSocket interface in every language. This is the leading community maintained open-source JavaScript and TypeScript SDK for that API:

- One package covers perpetuals, Spot, HIP-3 markets, account queries, signed exchange actions, WebSocket streams and the WebSocket API.
- Plain JavaScript runs in Node.js with no compile step. TypeScript types ship with the package if you want them later.
- The same client works in Node.js, Bun, Deno, Cloudflare Workers, and browser apps.
- Signing, nonces, asset IDs, reconnects and resubscribes are handled by the SDK, on Mainnet and Testnet.

### Why not build your own Hyperliquid client? {#why-not-diy}

A basic info request is easy to write. The work is everything after it: EIP-712 and MessagePack action signing, API wallet (agent wallet) approvals, nonces that stay unique per signer, mapping coin names to asset IDs across perpetuals, Spot and HIP-3, WebSocket heartbeats, reconnects and resubscribes, rate limits, and keeping up when Hyperliquid changes the API. That work never really finishes, and it becomes a real maintenance burden over time, especially at scale when a platform runs several exchange integrations in production. Lean on ours instead, and spend your time on what matters.

If you build with AI coding agents, the same applies to your usage limits. Every hour or token spent rebuilding, debugging and maintaining exchange connectivity is one not spent on your actual product. Point your agent at this SDK and it can get straight to your trading logic.

Frequently raised questions:

- **Dependencies:** a short list of well known packages: `ws`, `isomorphic-ws` and `axios` for networking, `ethers` and `@msgpack/msgpack` for signing, `fflate` for compressed WebSocket messages, and `events`. The network libraries `ws` and `axios` are pinned to exact versions.
- **Track record:** built and maintained by Siebly, the team behind 10 open-source exchange SDKs dating back to 2017, with over 4.8 million npm downloads and more than 1,900 GitHub stars so far. Every change runs test suites against the live Hyperliquid REST and WebSocket APIs.
- **Lock-in:** MIT licensed and fully typed. Trading methods accept Hyperliquid's own coin names and asset IDs, so the official API docs still map directly to your code.
- **Size of change:** you can adopt it for one part of your app, such as market data or account streams, without rewriting the rest.

The [quickstart](/getting-started) is a public price request in plain JavaScript. No wallet or private key is required.

## Hyperliquid guides for market data, trading and bots {#cross-exchange-guides}

The [crypto exchange API guide in TypeScript](https://docs.siebly.com/binance/guides/crypto-exchange-api-typescript.html) reads BTC prices from Hyperliquid, Binance, Bybit, OKX, Bitget, KuCoin, Gate.io, Coinbase, Kraken and HTX in one program. Each guide below works with the Hyperliquid SDK.

### Market data and streams

| Guide | What the examples cover |
| --- | --- |
| [List crypto trading pairs and map symbols](/guides/crypto-trading-pairs-api) | Find listed markets, read tick sizes and detect listings and delistings |
| [Get Bitcoin and crypto prices](/guides/crypto-price-api) | Current prices, 24-hour changes and trading volume |
| [Convert between cryptocurrencies](/guides/crypto-converter-api) | Current and historical cryptocurrency conversion across 10 exchanges |
| [Monitor stablecoin prices](/guides/stablecoin-api) | USD prices and depeg alerts for stablecoins across 10 exchanges |
| [Monitor crypto price alerts](/guides/crypto-price-alerts-api) | Threshold, percentage movement and cross-exchange alerts with webhooks |
| [Build an embeddable crypto price widget](/guides/crypto-price-widget-api) | Live website iframes, SVG images and JSON price data across 10 exchanges |
| [Export crypto prices to Google Sheets and Excel](/guides/crypto-google-sheets-excel) | Current and historical prices, holding values and automatic spreadsheet updates across 10 exchanges |
| [Build a crypto GraphQL API](/guides/crypto-graphql-api) | Query prices, candles and Hyperliquid funding across 10 exchanges through one GraphQL endpoint |
| [Build a crypto market data API](/guides/crypto-market-data-api) | Self-hosted REST API with OpenAPI, combined market snapshots and price streams across 10 exchanges |
| [Backtest crypto trading rules](/guides/crypto-backtesting-api) | Compare simulated trading rules across 10 exchanges and replay saved candles |
| [Compare crypto Spot markets](/guides/crypto-spot-api) | Read Spot order books and candles from 10 exchanges and estimate buy and sell prices |
| [Calculate crypto PnL](/guides/crypto-pnl-api) | Calculate realised and unrealised profit and loss across 10 exchanges |
| [Aggregate crypto open interest](/guides/crypto-open-interest-api) | Compare and monitor perpetual futures open interest across 10 exchanges |
| [Detect crypto candlestick patterns](/guides/crypto-candlestick-patterns-api) | Find candlestick patterns, support and resistance across 10 exchanges |
| [Calculate crypto portfolio risk](/guides/crypto-risk-api) | Calculate value at risk, expected shortfall and stress scenarios across 10 exchanges |
| [Build a Claude Code crypto trading bot](/guides/claude-code-crypto-trading-bot) | Build a paper trading bot with Claude Code across 10 exchanges |
| [Build a ChatGPT crypto trading bot](/guides/chatgpt-crypto-trading-bot) | Connect ChatGPT to live prices and paper trading on 10 exchanges |
| [Build a crypto DCA bot](/guides/crypto-dca-bot) | Schedule and simulate recurring crypto purchases across 10 exchanges |
| [Connect crypto exchanges to n8n](/guides/crypto-n8n) | Automate crypto market reports and price alerts across 10 exchanges |
| [Crypto grid trading bot](/guides/crypto-grid-bot) | Backtest and paper trade crypto grids across 10 exchanges |
| [Crypto TWAP API](/guides/crypto-twap-api) | Plan, simulate and paper trade TWAP, VWAP and percentage-of-volume orders across 10 exchanges |
| [Crypto chart API](/guides/crypto-chart-api) | Create candlestick, line, Heikin Ashi and comparison charts across 10 exchanges |
| [Crypto whale tracker API](/guides/crypto-whale-tracker-api) | Detect large trades and order book walls across 10 exchanges and identify Hyperliquid taker wallets |
| [Crypto database API](/guides/crypto-database-api) | Store prices and volume from 10 exchanges in SQLite, query saved snapshots and serve a crypto database API |
| [Crypto watchlist API](/guides/crypto-watchlist-api) | Save multiple crypto watchlists, track changes across 10 exchanges and monitor price targets |
| [Crypto ticker API](/guides/crypto-ticker-api) | Get normalised prices, bid and ask spreads and 24-hour volume across 10 exchanges through REST and live streams |
| [Crypto basis API](/guides/crypto-basis-api) | Compare Spot and perpetual futures prices across 10 exchanges and get historical Hyperliquid basis and funding |
| [Build a crypto market heatmap](/guides/crypto-heatmap-api) | Market treemap sized by trading volume and coloured by price change across 10 exchanges |
| [Measure crypto market sentiment](/guides/crypto-market-sentiment-api) | Sentiment scores across 10 exchanges and Hyperliquid funding |
| [Read crypto order books and market depth](/guides/crypto-order-book-api) | Bid-ask spreads, liquidity and estimated execution prices |
| [Read and record crypto trades](/guides/crypto-trades-api) | Recent and live public trades, VWAP and buy and sell volume |
| [Build live crypto candlestick charts](/guides/crypto-ohlcv-api) | OHLCV candles, resampling and chart data |
| [Download historical crypto data](/guides/historical-crypto-data-api) | Candles for a date range, exported to CSV, JSON or SQLite |
| [Read crypto futures and open interest](/guides/crypto-futures-api) | Perpetual contract specifications, mark prices and index prices |
| [Hyperliquid chart API](/guides/hyperliquid-chart-api) | Live candlestick charts with volume and technical indicators |
| [Hyperliquid React API](/guides/hyperliquid-react) | Build a React and Vite dashboard with candlestick charts and a saved watchlist |
| [Hyperliquid API with Bun and Deno](/guides/hyperliquid-bun-deno) | Serve Hyperliquid markets, candles and live WebSocket data from Bun or Deno |
| [Hyperliquid account permissions API](/guides/hyperliquid-account-permissions-api) | Audit API wallets, multisig signers, approved builders and subaccounts |
| [Hyperliquid Vue API](/guides/hyperliquid-vue) | Build a Vue 3 dashboard with live prices from 10 exchanges |
| [Hyperliquid Angular API](/guides/hyperliquid-angular) | Build an Angular app for perpetual markets, order books, positions and Spot balances |
| [Hyperliquid Svelte API](/guides/hyperliquid-svelte) | Build a Svelte 5 app for crypto market movers and market breadth |
| [Hyperliquid Trade History API](/guides/hyperliquid-trade-history-api) | Export account fills, group them by order, calculate average execution prices and keep a local archive |
| [Hyperliquid Order History API](/guides/hyperliquid-order-history-api) | Read open, filled, cancelled and rejected orders, check order status, watch updates and archive history |
| [Hyperliquid Price Alerts API](/guides/hyperliquid-price-alerts-api) | Monitor price thresholds and percentage movements, save alerts and send webhooks |
| [Hyperliquid Close Position API](/guides/hyperliquid-close-position-api) | Preview and submit full or partial closes with reduce-only market and limit orders |
| [Hyperliquid Multisig API](/guides/hyperliquid-multisig-api) | Multisig signers, approval thresholds, API wallet audits and change monitoring |
| [Hyperliquid Status API](/guides/hyperliquid-status-api) | API availability, latency, clock offset, market data freshness and Prometheus metrics |
| [Hyperliquid Prometheus and Grafana](/guides/hyperliquid-prometheus-grafana) | Export perpetual, HIP-3, Spot and order book metrics and create monitoring dashboards |
| [Hyperliquid Account Balance API](/guides/hyperliquid-account-balance-api) | Read Spot, perpetual, HIP-3 and subaccount balances, value tokens, export CSV and compare snapshots |
| [Hyperliquid API with Docker](/guides/hyperliquid-docker) | Run a persistent market data collector with Docker and Docker Compose, query stored prices and candles, and back up SQLite |
| [Hyperliquid API Testing and Mocking](/guides/hyperliquid-api-testing) | Write offline unit tests for market data, errors, timeouts and orders, and run them in GitHub Actions |
| [Check crypto exchange API status](/guides/crypto-exchange-status-api) | Availability, maintenance, latency and server time across 10 exchanges |
| [Crypto API rate limits](/guides/crypto-api-rate-limits) | Queue, cache and retry public market data requests across 10 exchanges |
| [Hyperliquid Trading Pairs API](/guides/hyperliquid-pairs-api) | Search trading pairs, resolve asset IDs, round prices and sizes, and detect listings and delistings |
| [Hyperliquid Oracle API](/guides/hyperliquid-oracle-api) | Oracle, mark and mid prices, deviations, premium history and live WebSocket updates |
| [Hyperliquid Volatility API](/guides/hyperliquid-volatility-api) | Historical volatility, ATR, drawdowns and price spikes |
| [Hyperliquid Volume API](/guides/hyperliquid-volume-api) | Trading volume across perpetual, Spot and HIP-3 markets, volume profiles and spikes |
| [Hyperliquid Order Flow API](/guides/hyperliquid-order-flow-api) | Cumulative volume delta, footprint charts, VWAP and live trade analysis |
| [Hyperliquid Stocks API](/guides/hyperliquid-stocks-api) | Stock, commodity, index and forex perpetuals across HIP-3 DEXs |
| [Hyperliquid Whale Tracker API](/guides/hyperliquid-whale-tracker-api) | Large trades, active wallets, whale positions and live trade recordings |
| [Compare crypto funding rates](/guides/crypto-funding-rate-api) | Current and historical perpetual funding rates |
| [Stream Hyperliquid markets and accounts over WebSocket](/guides/websockets#multi-market-service) | Live Hyperliquid prices, order books, trades, candles and account updates |
| [Stream live crypto prices over WebSocket](/guides/crypto-websocket-api) | Price updates from every exchange in one program |

### Accounts and trading

| Guide | What the examples cover |
| --- | --- |
| [Read crypto portfolio balances](/guides/crypto-portfolio-api) | Account balances and portfolio value |
| [Place, check and cancel crypto orders](/guides/crypto-trading-api) | Limit, post-only and market orders with exchange-specific rounding |

### Trading bots and AI agents

| Guide | What the examples cover |
| --- | --- |
| [Build a Hyperliquid trading bot](/guides/trading-bot) | A TypeScript bot for Hyperliquid market data and orders |
| [Build a Hyperliquid grid trading bot](/guides/hyperliquid-grid-bot) | Arithmetic and geometric grids, backtesting and post-only orders |
| [Build a Hyperliquid DCA bot](/guides/hyperliquid-dca-bot) | Scheduled Spot and perpetual purchases across several markets, backtesting and paper trading |
| [Build a Hyperliquid market making bot](/guides/hyperliquid-market-making-bot) | Post-only bids and asks around the mid price, inventory limits, backtesting and paper trading |
| [Build a Hyperliquid Spot rebalancing bot](/guides/hyperliquid-rebalancing-bot) | Target portfolio percentages, threshold rebalancing, backtesting and paper trading |
| [Build a Hyperliquid algorithmic trading program](/guides/hyperliquid-algorithmic-trading) | RSI, Bollinger Bands and breakouts, backtesting and long or short perpetual positions |
| [Build a crypto algorithmic trading program](/guides/crypto-algorithmic-trading) | Backtesting, saved paper sessions and orders across 10 exchanges |
| [Build a DEX API with Hyperliquid](/guides/dex-api) | Discover DEX markets, read public wallets and compare quotes across 10 exchanges |
| [Build a crypto testnet API program](/guides/crypto-testnet-api) | Compare test and production markets, and place and cancel test orders across 10 exchanges |
| [Build a Bitcoin API](/guides/bitcoin-api) | Read live and historical Bitcoin prices from 10 exchanges, convert satoshis and stream BTC trades |
| [Build an Ethereum API](/guides/ethereum-api) | Read ETH prices, funding and ETH/BTC ratios from 10 exchanges and convert wei |
| [Build a Solana API](/guides/solana-api) | Read SOL prices from 10 exchanges and Solana ecosystem tokens, and convert SOL to lamports |
| [Build a crypto Telegram bot](/guides/crypto-telegram-bot) | Get prices from 10 exchanges and receive price alerts and watchlist digests in Telegram |
| [Build a Hyperliquid scalping bot](/guides/hyperliquid-scalping-bot) | WebSocket order book and trade imbalances, recorded data replay, paper trading and live orders |
| [Build a Hyperliquid arbitrage bot](/guides/hyperliquid-arbitrage-bot) | Spot, perpetual and HIP-3 price differences, funding estimates, paper trading and paired orders |
| [Backtest Hyperliquid strategies](/guides/hyperliquid-backtesting-api) | Historical candles, funding and comparisons between trading rules |
| [Paper trade Hyperliquid perpetual futures](/guides/hyperliquid-paper-trading) | Leveraged long and short positions, funding, trailing stops and liquidations |
| [Build a crypto trading bot for 10 exchanges](https://docs.siebly.com/binance/guides/crypto-trading-bot-typescript.html) | Closed candles and orders across several exchanges |
| [Connect TradingView webhooks to crypto exchanges](/guides/tradingview-webhook) | Authenticated alerts converted to exchange orders |
| [Build an AI crypto trading bot](/guides/ai-crypto-trading-bot) | Language model tools with order limits |
| [Use crypto exchange data in an MCP server](/guides/mcp-server) | Read-only market data tools for AI agents |
| [Connect AI agents with a Hyperliquid MCP server](/guides/hyperliquid-mcp-server) | Set up Claude, Cursor or Codex, or build a custom Hyperliquid MCP server |

## Next steps

- [Run your first request](/getting-started).
- [Follow the complete Hyperliquid API guide in Node.js and TypeScript](/guides/hyperliquid-api-nodejs).
- [Send Hyperliquid REST API requests and run a local JSON API](/guides/hyperliquid-rest-api).
- [Build a live dashboard with the Hyperliquid JavaScript SDK](/guides/hyperliquid-javascript-sdk).
- [Build a Hyperliquid browser trading app with a connected wallet](/guides/hyperliquid-browser-trading).
- [Read market data, order books and candles](/guides/market-data).
- [Calculate Hyperliquid PnL by market, day and month](/guides/hyperliquid-pnl-api).
- [Simulate crypto orders on 10 exchanges with the crypto paper trading API](/guides/crypto-paper-trading-api).
- [Serve crypto candlesticks from 10 exchanges to TradingView charts with a UDF datafeed](/guides/tradingview-crypto-datafeed).
- [Calculate crypto historical volatility, rolling volatility and drawdowns across 10 exchanges](/guides/crypto-volatility-api).
- [Compare crypto trading volume and build volume profiles across 10 exchanges](/guides/crypto-volume-api).
- [Read Hyperliquid token supply, market capitalisation and distribution with the Hyperliquid Token API](/guides/hyperliquid-token-api).
- [Read balances and move tokens between HyperCore and HyperEVM with the Hyperliquid HyperEVM API](/guides/hyperliquid-hyperevm-api).
- [Calculate crypto technical indicators from 10 exchanges](/guides/crypto-technical-indicators-api).
- [Export crypto order history from 10 exchanges](/guides/crypto-order-history-api).
- [Track Hyperliquid wallets and calculate copy trading orders](/guides/hyperliquid-copy-trading-api).
- [Place stop-loss and take-profit orders across 10 exchanges](/guides/crypto-stop-loss-take-profit-api).
- [Get crypto futures positions across 10 exchanges](/guides/crypto-positions-api).
- [Export crypto trade history and calculate average execution prices across 10 exchanges](/guides/crypto-trade-history-api).
- [Export and match crypto deposits and withdrawals across 10 exchanges](/guides/crypto-deposits-withdrawals-api).
- [Check crypto blockchain networks and deposit addresses across 10 exchanges](/guides/crypto-networks-api).
- [Stream crypto account orders, fills and balances across 10 exchanges](/guides/crypto-account-updates-api).
- [Check crypto exchange API authentication and key permissions across 10 exchanges](/guides/crypto-exchange-api-authentication).
- [Connect TradingView alerts and Pine Script strategies to Hyperliquid](/guides/hyperliquid-tradingview-webhook).
- [Export and summarise crypto transaction history from 10 exchanges](/guides/crypto-transaction-history-api).
- [Manage Hyperliquid subaccounts, balances, positions, transfers and orders](/guides/hyperliquid-subaccounts-api).
- [List and compare subaccounts across 10 crypto exchanges](/guides/crypto-subaccounts-api).
- [Stream, summarise and export crypto liquidations across exchanges](/guides/crypto-liquidations-api).
- [Calculate Hyperliquid margin and set cross or isolated leverage](/guides/hyperliquid-margin-api).
- [Read and change crypto leverage and margin across 10 exchanges](/guides/crypto-margin-api).
- [Place, cancel and track Hyperliquid TWAP orders](/guides/hyperliquid-twap-api).
- [Read Hyperliquid lending reserves, interest rates and wallet borrowing data](/guides/hyperliquid-lending-api).
- [Use the Hyperliquid perpetuals API for futures markets, funding and positions](/guides/hyperliquid-perpetuals-api).
- [Read and record Hyperliquid open interest across perpetual DEXs](/guides/hyperliquid-open-interest-api).
- [Compare crypto exchange APIs, authentication and live market data across 10 exchanges](/guides/crypto-exchange-api-comparison).
- [Screen crypto markets for gainers, losers, volume and spreads across 10 exchanges](/guides/crypto-market-screener-api).
- [Read current, historical and live Hyperliquid prices](/guides/hyperliquid-price-api).
- [Calculate live Hyperliquid RSI, MACD and other technical indicators](/guides/hyperliquid-technical-indicators-api).
- [Detect Hyperliquid candlestick patterns, support and resistance](/guides/hyperliquid-candlestick-patterns-api).
- [Record Hyperliquid trades and find the wallets behind them](/guides/hyperliquid-trades-api).
- [Calculate Hyperliquid cumulative volume delta and build footprint charts](/guides/hyperliquid-order-flow-api).
- [Map Hyperliquid liquidation prices and read liquidation history](/guides/hyperliquid-liquidations-api).
- [Calculate crypto returns and drawdowns across 10 exchanges](/guides/crypto-performance-api).
- [Calculate crypto correlations and Bitcoin beta across 10 exchanges](/guides/crypto-correlation-api).
- [Read a Hyperliquid wallet across Spot, perpetuals, staking and vaults](/guides/hyperliquid-wallet-api).
- [Read Hyperliquid portfolio history and export portfolio reports](/guides/hyperliquid-portfolio-api).
- [Read Hyperliquid unified account and portfolio margin balances](/guides/hyperliquid-unified-account-api).
- [Archive Hyperliquid historical candles and funding rates in SQLite](/guides/hyperliquid-historical-data-api).
- [Migrate Hyperliquid API code from another npm package](/guides/hyperliquid-sdk-migration).
- [Compare crypto arbitrage prices across 10 exchanges](/guides/crypto-arbitrage-api).
- [Build a custom crypto index from 10 exchanges](/guides/crypto-index-api).
- [Read, record and stream Hyperliquid order books for perpetual, Spot and HIP-3 markets](/guides/hyperliquid-order-book-api).
- [Use the Hyperliquid Spot API for tokens, balances and Spot orders](/guides/hyperliquid-spot-api).
- [Read and monitor Hyperliquid positions, margin and account history](/guides/hyperliquid-positions-api).
- [Place, monitor and cancel native Hyperliquid trailing stop orders](/guides/hyperliquid-trailing-stop-api).
- [Discover, stream and trade Hyperliquid HIP-3 markets](/guides/hyperliquid-hip3-api).
- [Read Hyperliquid HYPE staking balances, validators and rewards](/guides/hyperliquid-staking-api).
- [Track and make Hyperliquid deposits, withdrawals and transfers](/guides/hyperliquid-transfers-api).
- [Read and monitor Hyperliquid vaults, depositors and child vault positions](/guides/hyperliquid-vaults-api).
- [Read, estimate and stream Hyperliquid funding rates](/guides/hyperliquid-funding-rate-api).
- [Send signed Hyperliquid webhooks for trades, price alerts and account events](/guides/hyperliquid-webhooks).
- [Subscribe to WebSocket streams](/guides/websockets) or use the [WebSocket API](/guides/websocket-api).
- [Set up an API wallet, the Hyperliquid API key](/guides/api-key), and [authenticate](/guides/authentication).
- [Use Testnet](/guides/testing-environments).
- [Stay within rate limits](/guides/rate-limits).
- [Prepare for production](/guides/production) or [troubleshoot a problem](/guides/troubleshooting).
- [Discover, stream and trade Hyperliquid HIP-4 prediction markets](/guides/hyperliquid-prediction-markets-api).
- [Read the Hyperliquid SDK FAQ](/faq/).
- [Is there a Hyperliquid TypeScript SDK?](/faq/is-there-a-hyperliquid-typescript-sdk)
- [Browse the complete API reference](/reference).

## Hyperliquid API and SDK questions {#hyperliquid-api-faq}

### Can I use the Hyperliquid API without an account?

Yes. Public Hyperliquid market data requires no account, registration or API key. Call `getAllMids()` for current perpetual and Spot mid prices. Requests are subject to [Hyperliquid API rate limits](/guides/rate-limits): each IP address has a REST weight budget of 1200 per minute.

### Does Hyperliquid have an API key?

Hyperliquid uses API wallets instead of API key and secret pairs. Your main account approves an [API wallet](/guides/api-key), which signs orders and cancellations on its behalf. Reading positions and balances needs only the public address of the main account. Use a dedicated API wallet with minimum required permissions, keep its key on your server, and apply strict IP whitelists on servers and infrastructure wherever supported.

### Can I use the Hyperliquid SDK with JavaScript and TypeScript?

Yes. `@siebly/hyperliquid-api` includes ES module and CommonJS builds along with its own TypeScript definitions. Follow the [Hyperliquid JavaScript SDK guide](/guides/hyperliquid-javascript-sdk) to run a program without compiling, or use the [typed Hyperliquid TypeScript examples](/faq/is-there-a-hyperliquid-typescript-sdk).

### Does the Hyperliquid SDK support Spot and HIP-3 markets?

Yes. The same SDK covers native perpetuals, [Hyperliquid Spot](/guides/hyperliquid-spot-api) and [HIP-3 perpetual markets](/guides/hyperliquid-hip3-api). Call `nameToCoin()` to resolve a readable Spot pair such as HYPE/USDC to the coin identifier used by the API. See the [Hyperliquid perpetuals API guide](/guides/hyperliquid-perpetuals-api) for futures positions, funding and orders.

### How do I stream live Hyperliquid prices?

Create a `WebsocketClient`, register a listener for the `message` event, and subscribe to `{ type: 'allMids' }` or `{ type: 'l2Book', coin: 'BTC' }`. The client reconnects and restores subscriptions after an unexpected disconnect. Close it with `closeAll()` when the program stops. See [Hyperliquid WebSocket streams](/guides/websockets), or use the [WebSocket API](/guides/websocket-api) when you want a promise for a single request.

### Is there a Hyperliquid testnet for API development?

Yes. Pass `testnet: true` to REST and WebSocket clients. Approve a separate API wallet on Testnet and use a Testnet account funded with test USDC. The [Hyperliquid Testnet guide](/guides/testing-environments) shows how to check the connection and place a test order.

## Using the SDK

[Error handling](/guides/errors) covers failed requests and rejected orders. [Production usage](/guides/production) covers retries, recovery and shutdown. Start with [Troubleshooting](/guides/troubleshooting) for a specific failure.

For an overview of the [Hyperliquid JavaScript SDK](https://siebly.io/sdk/hyperliquid/javascript) ([Siebly.com](https://siebly.com/sdk/hyperliquid/)) and a longer walkthrough, see the [Hyperliquid JavaScript tutorial on Siebly.io](https://siebly.io/sdk/hyperliquid/javascript/tutorial).

## Other Siebly crypto exchange API SDKs {#other-sdks}

Siebly maintains open-source TypeScript and JavaScript SDKs for 10 crypto exchange APIs. Each SDK has its own documentation on [docs.siebly.com](https://docs.siebly.com/), with a quickstart, guides and an API reference. To use several exchanges from one TypeScript program, see [crypto exchange APIs in TypeScript](https://docs.siebly.com/binance/guides/crypto-exchange-api-typescript.html). See the [Siebly SDK overview on Siebly.io](https://siebly.io/) and [Siebly.com](https://siebly.com/).

| Exchange | Documentation | npm package | GitHub |
| --- | --- | --- | --- |
| Hyperliquid | [Hyperliquid TypeScript and JavaScript SDK docs](https://docs.siebly.com/hyperliquid/) | [`@siebly/hyperliquid-api`](https://www.npmjs.com/package/@siebly/hyperliquid-api) | [sieblyio/hyperliquid-api](https://github.com/sieblyio/hyperliquid-api) |
| Binance | [Binance TypeScript and JavaScript SDK docs](https://docs.siebly.com/binance/) | [`binance`](https://www.npmjs.com/package/binance) | [sieblyio/binance](https://github.com/sieblyio/binance) |
| Bybit | [Bybit TypeScript and JavaScript SDK docs](https://docs.siebly.com/bybit/) | [`bybit-api`](https://www.npmjs.com/package/bybit-api) | [sieblyio/bybit-api](https://github.com/sieblyio/bybit-api) |
| OKX | [OKX TypeScript and JavaScript SDK docs](https://docs.siebly.com/okx/) | [`okx-api`](https://www.npmjs.com/package/okx-api) | [sieblyio/okx-api](https://github.com/sieblyio/okx-api) |
| Bitget | [Bitget TypeScript and JavaScript SDK docs](https://docs.siebly.com/bitget/) | [`bitget-api`](https://www.npmjs.com/package/bitget-api) | [sieblyio/bitget-api](https://github.com/sieblyio/bitget-api) |
| KuCoin | [KuCoin TypeScript and JavaScript SDK docs](https://docs.siebly.com/kucoin/) | [`kucoin-api`](https://www.npmjs.com/package/kucoin-api) | [sieblyio/kucoin-api](https://github.com/sieblyio/kucoin-api) |
| Gate.io | [Gate.io TypeScript and JavaScript SDK docs](https://docs.siebly.com/gateio/) | [`gateio-api`](https://www.npmjs.com/package/gateio-api) | [sieblyio/gateio-api](https://github.com/sieblyio/gateio-api) |
| Coinbase | [Coinbase TypeScript and JavaScript SDK docs](https://docs.siebly.com/coinbase/) | [`coinbase-api`](https://www.npmjs.com/package/coinbase-api) | [sieblyio/coinbase-api](https://github.com/sieblyio/coinbase-api) |
| Kraken | [Kraken TypeScript and JavaScript SDK docs](https://docs.siebly.com/kraken/) | [`@siebly/kraken-api`](https://www.npmjs.com/package/@siebly/kraken-api) | [sieblyio/kraken-api](https://github.com/sieblyio/kraken-api) |
| HTX | [HTX TypeScript and JavaScript SDK docs](https://docs.siebly.com/htx/) | [`@siebly/htx-api`](https://www.npmjs.com/package/@siebly/htx-api) | [sieblyio/htx-api](https://github.com/sieblyio/htx-api) |

When an exchange uses API keys, restrict each key with a strict IP whitelist and grant only the minimum required permissions.

Common questions: [Is there a Hyperliquid JavaScript SDK?](/faq/is-there-a-hyperliquid-javascript-sdk), [How do I use the Hyperliquid API in Node.js?](/faq/how-do-i-use-the-hyperliquid-api-in-nodejs) and [How do I get Hyperliquid Spot prices in Node.js?](/faq/how-do-i-get-hyperliquid-spot-prices-in-nodejs).

To check a Testnet connection, compare networks and run a complete test order, see the [Hyperliquid Testnet API guide](/guides/testing-environments#hyperliquid-testnet-toolkit).
