---
title: "Hyperliquid TypeScript & JavaScript SDK for Node.js"
description: "Open-source Hyperliquid TypeScript and JavaScript SDK for Node.js (@siebly/hyperliquid-api). Typed REST, WebSocket streams, WebSocket API, perpetuals, Spot, HIP-3, Testnet and API wallet signing."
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
| Receive market updates               | [WebSocket subscriptions](/guides/websockets) |
| Query accounts or configure a signer | [Authentication](/guides/authentication)      |
| Choose a network and set timeouts    | [Configuration](/guides/configuration)        |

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
| [Read crypto order books and market depth](/guides/crypto-order-book-api) | Bid-ask spreads, liquidity and estimated execution prices |
| [Read and record crypto trades](/guides/crypto-trades-api) | Recent and live public trades, VWAP and buy and sell volume |
| [Build live crypto candlestick charts](/guides/crypto-ohlcv-api) | OHLCV candles, resampling and chart data |
| [Download historical crypto data](/guides/historical-crypto-data-api) | Candles for a date range, exported to CSV, JSON or SQLite |
| [Read crypto futures and open interest](/guides/crypto-futures-api) | Perpetual contract specifications, mark prices and index prices |
| [Compare crypto funding rates](/guides/crypto-funding-rate-api) | Current and historical perpetual funding rates |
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
| [Build a crypto trading bot for 10 exchanges](https://docs.siebly.com/binance/guides/crypto-trading-bot-typescript.html) | Closed candles and orders across several exchanges |
| [Connect TradingView webhooks to crypto exchanges](/guides/tradingview-webhook) | Authenticated alerts converted to exchange orders |
| [Build an AI crypto trading bot](/guides/ai-crypto-trading-bot) | Language model tools with order limits |
| [Use crypto exchange data in an MCP server](/guides/mcp-server) | Read-only market data tools for AI agents |

## Next steps

- [Run your first request](/getting-started).
- [Follow the complete Hyperliquid API guide in Node.js and TypeScript](/guides/hyperliquid-api-nodejs).
- [Read market data, order books and candles](/guides/market-data).
- [Subscribe to WebSocket streams](/guides/websockets) or use the [WebSocket API](/guides/websocket-api).
- [Set up an API wallet, the Hyperliquid API key](/guides/api-key), and [authenticate](/guides/authentication).
- [Use Testnet](/guides/testing-environments).
- [Stay within rate limits](/guides/rate-limits).
- [Prepare for production](/guides/production) or [troubleshoot a problem](/guides/troubleshooting).
- [Read the Hyperliquid SDK FAQ](/faq/).
- [Is there a Hyperliquid TypeScript SDK?](/faq/is-there-a-hyperliquid-typescript-sdk)
- [Browse the complete API reference](/reference).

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
