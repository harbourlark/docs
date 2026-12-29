---
title: "Binance TypeScript & JavaScript SDK for Node.js"
description: "Open-source Binance TypeScript and JavaScript SDK for Node.js (binance). Unified typed REST and WebSocket clients for Spot, USD-M Futures, COIN-M Futures and Portfolio Margin."
---

<script setup>
import sdk from './.vitepress/generated.json';
</script>

# Binance TypeScript & JavaScript API SDK

[`binance`](https://www.npmjs.com/package/binance) provides TypeScript and JavaScript clients for Binance Spot, USD-M Futures, COIN-M Futures and Portfolio Margin REST and WebSocket APIs in one package. Keep API keys locked down with strict IP whitelists and minimum required permissions.

Start with a public price request, subscribe to market updates, or connect an account to place and manage orders.

<p class="sdk-release">JavaScript &amp; TypeScript <span>·</span> v{{ sdk.version }} <span>·</span> {{ sdk.license }} license</p>

## Installation

<!--@include: ./.vitepress/snippets/installation.md-->

## First request {#usage}

Follow the [Node.js quickstart](/getting-started) to read a public BTC price. It includes the complete JavaScript program, run command and expected output. No credentials are needed.

## Choose a client

<!--@include: ./clients.md#client-list-->

## Why use JavaScript or TypeScript for the Binance API {#why-javascript}

The Binance API is the same REST and WebSocket interface in every language. This is the leading community maintained open-source JavaScript and TypeScript SDK for that API:

- One package covers Spot, USD-M futures, COIN-M futures, REST and WebSockets.
- Plain JavaScript runs in Node.js with no compile step. TypeScript types ship with the package if you want them later.
- The same client works in Node.js, Bun, Deno, Cloudflare Workers, and browser apps.
- Signing, reconnects and rate-limit headers are handled by the SDK.

### Why not build your own Binance client? {#why-not-diy}

A basic signed request is easy to write. The work is everything after it: timestamp and recvWindow errors, key types (HMAC, RSA and Ed25519), WebSocket disconnects and resubscribes, listen key and user data stream upkeep, rate limits, and keeping up when Binance changes an endpoint. That work never really finishes, and it becomes a real maintenance burden over time, especially at scale when a platform runs several exchange integrations in production. Lean on ours instead, and spend your time on what matters.

If you build with AI coding agents, the same applies to your usage limits. Every hour or token spent rebuilding, debugging and maintaining exchange connectivity is one not spent on your actual product. Point your agent at this SDK and it can get straight to your trading logic.

Frequently raised questions:

- **Dependencies:** a small, well known set (`ws`, `axios`, `isomorphic-ws` and `nanoid`), each pinned to an exact version, so an install never pulls in an untested update.
- **Track record:** maintained since 2017 and used heavily in production, by Siebly, the team behind 10 open-source exchange SDKs with over 4.8 million npm downloads and more than 1,900 GitHub stars so far. Test suites run against the live REST and WebSocket APIs.
- **Lock-in:** MIT licensed and fully typed, with method names that follow the Binance endpoints, so the official API docs still map directly to your code.
- **Size of change:** you can adopt it for one part of your app, such as market data or user data streams, without rewriting the rest.

The [quickstart](/getting-started) is a public price request in plain JavaScript. No API key is required.

## Next steps

- [Run your first request](/getting-started).
- [Follow the complete Binance API guide in Node.js and TypeScript](/guides/binance-api-nodejs).
- [Read market data, order books and klines](/guides/market-data).
- [Subscribe to WebSocket streams](/guides/websockets) or use the [WebSocket API](/guides/websocket-api).
- [Create an API key](/guides/api-key) and [authenticate](/guides/authentication).
- [Use Testnet or demo trading](/guides/testing-environments).
- [Call the Futures API](/guides/futures-api).
- [Stay within rate limits](/guides/rate-limits).
- [Prepare for production](/guides/production) or [troubleshoot a problem](/guides/troubleshooting).
- [Browse the complete API reference](/reference).
- [Use crypto exchange APIs in TypeScript across 10 exchanges](/guides/crypto-exchange-api-typescript).
- [Build a crypto trading bot in TypeScript across 10 exchanges](/guides/crypto-trading-bot-typescript).

For a longer walkthrough, see the [Binance JavaScript tutorial on Siebly.io](https://siebly.io/sdk/binance/javascript/tutorial).

Looking for a quick answer? Read the [frequently asked questions](/faq/).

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
