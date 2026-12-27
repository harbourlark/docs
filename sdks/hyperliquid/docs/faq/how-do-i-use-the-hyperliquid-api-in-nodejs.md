---
title: "How do I use the Hyperliquid API in Node.js?"
titleTemplate: ":title | Hyperliquid SDK FAQ | Siebly Docs"
description: "Use the Hyperliquid API in Node.js with the @siebly/hyperliquid-api JavaScript and TypeScript SDK: read market data, stream updates, query accounts and place signed orders on perpetuals, Spot and HIP-3 markets."
sidebar: false
prev: false
next: false
faq:
  - q: "How do I use the Hyperliquid API in Node.js?"
    a: "Install @siebly/hyperliquid-api and create a RestClient. Public market data such as getAllMids(), getOrderBook() and getCandles() needs no credentials. Account queries need the public account address, and signed actions such as orders need an approved API wallet private key plus the account address."
  - q: "Does the Hyperliquid API need an API key?"
    a: "Public market data needs no credentials. Signed actions use an API wallet (agent wallet) instead of an API key and secret: a separate key that the main account approves. Use a dedicated API wallet per process, keep its key on a server, and apply strict IP whitelists on your infrastructure wherever supported."
---

# How do I use the Hyperliquid API in Node.js?

The Hyperliquid API has two HTTP endpoints, `/info` for market and account queries and `/exchange` for signed actions, plus WebSocket streams and a WebSocket request protocol. The [`@siebly/hyperliquid-api`](https://www.npmjs.com/package/@siebly/hyperliquid-api) SDK wraps all of them in typed JavaScript and TypeScript clients, so you call methods instead of building request bodies and signatures by hand.

Install it with `npm install @siebly/hyperliquid-api`.

## 1. Read public market data

Public `/info` queries need no credentials. Create a `RestClient` and call a market data method:

<<< @/../examples/first-call.ts{js}

`getOrderBook()`, `getCandles()`, `getRecentTrades()` and the funding rate methods work the same way. See [Market data](/guides/market-data) for order books, candles, funding, [Spot prices](/faq/how-do-i-get-hyperliquid-spot-prices-in-nodejs) and [HIP-3 markets](/guides/market-data#hip-3).

## 2. Stream live updates

Use `WebsocketClient` for continuous updates instead of polling REST:

<<< @/../examples/stream.ts{js}

See [WebSocket subscriptions](/guides/websockets) for the available topics, and [WebSocket API](/guides/websocket-api) for request and response calls over a socket.

## 3. Query an account

Account queries are public reads keyed by address. Pass the public master `accountAddress` and call methods such as `getPerpAccountSummary()` for perpetual positions and margin, or `getSpotBalances()` for Spot balances. No private key is needed. See [positions and balances](/faq/how-do-i-get-hyperliquid-positions-and-balances-in-nodejs).

## 4. Place signed actions

Orders, cancels and other `/exchange` actions need a signer. Hyperliquid has no API key and secret pair; its equivalent is an **API wallet** (agent wallet) that your main account approves.

<<< @/../examples/authenticated-client.ts

Then call `submitLimitOrder()`, `submitMarketOrder()` or `cancelOrders()`. Try signed actions on [Testnet](/guides/testing-environments) first with `testnet: true`. The [quickstart](/getting-started#place-a-testnet-order) places a post-only Testnet order, and [order management](/guides/orders) covers cancelling and recovery.

When you set up an API wallet:

- Use a dedicated API wallet for each trading process, and give it an expiry.
- Keep the API wallet key on a server you control, never in browser or mobile code or a public repository.
- Apply strict IP whitelists on your servers and infrastructure wherever supported, and grant only the minimum required permissions.

See [API wallet setup](/guides/api-key) for the full steps.

## Mainnet and Testnet

Mainnet is the default. Pass `testnet: true` to `RestClient`, `WebsocketClient` or `WebsocketAPIClient` to use Testnet. Balances and API wallet approvals are separate on each network.

## Where to go next

- [Hyperliquid API SDK quickstart](/getting-started)
- [Is there a Hyperliquid JavaScript SDK?](/faq/is-there-a-hyperliquid-javascript-sdk)
- [Is there a Hyperliquid SDK for TypeScript and Node.js?](/faq/is-there-a-hyperliquid-sdk-for-typescript-and-nodejs)
- [Hyperliquid protocol reference](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api)
- [Hyperliquid JavaScript tutorial on Siebly.io](https://siebly.io/sdk/hyperliquid/javascript/tutorial)
- [Source code on GitHub](https://github.com/sieblyio/hyperliquid-api)
- [More Hyperliquid SDK questions](/faq/)
