---
title: "Hyperliquid API in Node.js and TypeScript: complete getting started guide"
titleTemplate: ":title | Siebly Docs"
description: "Get started with the Hyperliquid API in Node.js and TypeScript using @siebly/hyperliquid-api. Read perpetual and Spot market data, stream live prices, check positions and balances, and place and cancel a Testnet limit order."
faq:
  - q: "How do I use the Hyperliquid API in Node.js?"
    a: "Install @siebly/hyperliquid-api and create a RestClient. Use it to read market data and account state, and WebsocketClient to stream live updates."
  - q: "Does the Hyperliquid API need an API key?"
    a: "Market data and account queries do not need credentials. To place or cancel orders, approve a dedicated API wallet for your main account and pass its private key together with the main account address. Hyperliquid does not issue API key and secret pairs."
  - q: "Can one package handle Hyperliquid perpetuals and Spot?"
    a: "Yes. The same RestClient and WebsocketClient cover perpetual and Spot markets. Use nameToCoin() to turn a readable Spot pair such as HYPE/USDC into the coin name used by the API."
  - q: "How do I test Hyperliquid orders without real funds?"
    a: "Set testnet: true and use a Testnet account with test USDC and an API wallet approved on Testnet. Mainnet and Testnet accounts, balances and approvals are separate."
  - q: "Which Hyperliquid client do I use for live prices?"
    a: "Use WebsocketClient. It connects to public and private streams, reconnects after unexpected disconnects and restores subscriptions automatically."
---

# Hyperliquid API in Node.js and TypeScript

To use the Hyperliquid API in Node.js, install the open-source [`@siebly/hyperliquid-api`](https://www.npmjs.com/package/@siebly/hyperliquid-api) SDK from Siebly and create a `RestClient`. The SDK gives you typed methods for Hyperliquid market data and accounts, signs trading actions, and manages WebSocket connections. TypeScript definitions are included.

This guide walks through a complete integration: read perpetual and Spot market data, stream live prices and order book updates, check an account's positions and balances, and then place and cancel a limit order on Testnet. If you only want a single request, see the shorter [Node.js quickstart](/getting-started).

## What you need for each task {#api-overview}

| Task | SDK client and method | Credentials needed |
| --- | --- | --- |
| Order book | `RestClient.getOrderBook()` | No |
| Candles | `RestClient.getCandles()` | No |
| Mark price, funding and open interest | `RestClient.getPerpAssetContexts()` | No |
| Mid prices for Spot and perpetuals | `RestClient.getAllMids()` | No |
| Live prices and order book | `WebsocketClient.subscribe()` | No for public topics |
| Positions and balances | `RestClient.getPerpAccountSummary()`, `RestClient.getSpotBalances()` | Account address only |
| Place and cancel orders | `RestClient.submitLimitOrder()`, `RestClient.cancelOrders()` | Approved API wallet |

## Install the Hyperliquid SDK {#install}

Use Node.js 24, which can run TypeScript files directly.

```sh
mkdir hyperliquid-api-guide
cd hyperliquid-api-guide
npm init -y
npm pkg set type=module
npm install @siebly/hyperliquid-api
npm install --save-dev typescript @types/node
```

The SDK chooses the exchange hosts from its configuration, so your code does not need to set any URLs.

## Read Hyperliquid market data {#market-data}

For every perpetual, HIP-3 and Spot market, with CSV and JSON exports and a local API, see the [Hyperliquid market data explorer](https://docs.siebly.com/hyperliquid/guides/market-data.html#hyperliquid-market-data-api).

Save this program as `hyperliquid-market-data.ts`. It reads the BTC perpetual order book, hourly candles, mark price, funding and open interest, plus the HYPE/USDC Spot price.

<<< @/../examples/hyperliquid-api-nodejs-market-data.ts

Run it and check its types:

```sh
npx tsc --noEmit --strict --target es2022 --module nodenext --skipLibCheck --types node hyperliquid-market-data.ts
node hyperliquid-market-data.ts
```

Hyperliquid returns most prices and sizes as strings. Keep them as strings when storing or sending values, and convert them only for calculations. In an order book, `levels[0]` contains bids and `levels[1]` contains asks, best price first. The funding rate returned for a perpetual is an hourly rate.

## Stream live Hyperliquid prices {#stream}

Save this program as `hyperliquid-stream.ts`.

<<< @/../examples/hyperliquid-api-nodejs-stream.ts

Run it with `node hyperliquid-stream.ts`. It prints mid prices and BTC order book updates for 15 seconds and then closes. Add listeners before subscribing. Each `l2Book` message is a full snapshot, so replace your stored book with the new levels. The client reconnects after unexpected disconnects and restores subscriptions. For more channels, see [WebSocket streams](/guides/websockets).

## Read Hyperliquid positions and balances {#account-balance}

Hyperliquid account queries use the public address of the main account. Do not load a private key into an application that only reads account data.

```dotenv
HYPERLIQUID_ACCOUNT_ADDRESS=0x1111111111111111111111111111111111111111
```

Replace the example address with your own main account or subaccount address. Save the following as `hyperliquid-account.ts`.

<<< @/../examples/hyperliquid-api-nodejs-account.ts

Add `.env` to `.gitignore`, then run:

```sh
echo .env >> .gitignore
node --env-file=.env hyperliquid-account.ts
```

The program uses Mainnet by default. Add `HYPERLIQUID_TESTNET=true` to read a Testnet account. For unified accounts or portfolio margin, the Spot balances include collateral shared across Spot and perpetuals.

## Place and cancel a Hyperliquid limit order on Testnet {#place-order}

[Testnet](/guides/testing-environments#testnet) is a separate network. You need a Testnet account with test USDC and an API wallet approved on Testnet. See [API wallet setup](/guides/api-key).

Use a separate API wallet for each trading process, set an expiry, and give it only the minimum permissions needed. Never use your main wallet's private key for a trading application. Keep the API wallet key on a server you control, and apply strict IP whitelists on your servers and infrastructure wherever supported.

Save this program as `hyperliquid-order.ts`.

<<< @/../examples/hyperliquid-api-nodejs-order.ts

First, print the order without sending it:

```sh
HYPERLIQUID_ORDER_SIZE=0.001 HYPERLIQUID_LIMIT_PRICE=20000 node hyperliquid-order.ts
```

These values are illustrative. Choose a price below the current Testnet bid and check the exchange's tick and lot size rules. Orders worth less than 10 USDC are rejected. The SDK converts prices and sizes to the canonical decimal format before signing; see [canonical decimal strings](/guides/orders#canonical-decimal-strings).

To send the order to Testnet, use a private `.env` file with your Testnet details:

```dotenv
HYPERLIQUID_ACCOUNT_ADDRESS=0x1111111111111111111111111111111111111111
HYPERLIQUID_API_WALLET_KEY=your_testnet_api_wallet_key
HYPERLIQUID_ORDER_SIZE=0.001
HYPERLIQUID_LIMIT_PRICE=20000
```

Then place and cancel the order:

```sh
node --env-file=.env hyperliquid-order.ts place
HYPERLIQUID_ORDER_ID=the_returned_order_id node --env-file=.env hyperliquid-order.ts cancel
```

The order is a post-only limit buy. Hyperliquid rejects it if it would execute immediately. A resting order can fill before you cancel it, and cancelling does not reverse a fill. Closing the program does not cancel an open order.

If a request times out, check open orders and fills before sending another order, because the original request may have reached Hyperliquid. For continuous tracking, start [account updates](/guides/private-streams) before placing orders. This order program always uses Testnet. When moving your own integration to Mainnet, use a separate Mainnet API wallet with an expiry and the minimum permissions needed, and restrict access to the server with strict IP whitelists wherever supported.

## Handle Hyperliquid API errors and rate limits

| Problem | What to check |
| --- | --- |
| User or API wallet does not exist | The API wallet is approved for this account on the selected network and has not expired. |
| Account query fails when a signer is set | `accountAddress` is the main account, not the API wallet. |
| Invalid or rejected order | Price and size rules, the minimum order value, and whether a post-only order would have traded immediately. |
| Rate limit | Pause requests, use WebSocket streams for live data, and retry read requests with bounded backoff. |
| Timeout while placing an order | Check open orders and fills before sending another order. |

Log the operation and error messages rather than environment variables or signed request details. See [Error handling](/guides/errors), [Rate limits](/guides/rate-limits) and [Production usage](/guides/production).

## Frequently asked questions

### How do I use the Hyperliquid API in Node.js?

Install @siebly/hyperliquid-api and create a RestClient. Use it to read market data and account state, and WebsocketClient to stream live updates.

### Does the Hyperliquid API need an API key?

Market data and account queries do not need credentials. To place or cancel orders, approve a dedicated API wallet for your main account and pass its private key together with the main account address. Hyperliquid does not issue API key and secret pairs.

### Can one package handle Hyperliquid perpetuals and Spot?

Yes. The same RestClient and WebsocketClient cover perpetual and Spot markets. Use nameToCoin() to turn a readable Spot pair such as HYPE/USDC into the coin name used by the API.

### How do I test Hyperliquid orders without real funds?

Set testnet: true and use a Testnet account with test USDC and an API wallet approved on Testnet. Mainnet and Testnet accounts, balances and approvals are separate.

### Which Hyperliquid client do I use for live prices?

Use WebsocketClient. It connects to public and private streams, reconnects after unexpected disconnects and restores subscriptions automatically.

## Where to go next

- [Build a live dashboard with the Hyperliquid JavaScript SDK](/guides/hyperliquid-javascript-sdk)
- [Migrate Hyperliquid API code from another npm package](/guides/hyperliquid-sdk-migration)
- [Hyperliquid API reference](/reference)
- [Hyperliquid SDK overview on Siebly.com](https://siebly.com/sdk/hyperliquid/)
- [Hyperliquid JavaScript tutorial on Siebly.io](https://siebly.io/sdk/hyperliquid/javascript/tutorial)
- [Build a Hyperliquid trading bot in TypeScript](/guides/trading-bot)
- [Binance API in Node.js and TypeScript](https://docs.siebly.com/binance/guides/binance-api-nodejs.html)
- [Use crypto exchange APIs in TypeScript across 10 exchanges](https://docs.siebly.com/binance/guides/crypto-exchange-api-typescript.html)

## Add other exchanges to a Hyperliquid application

- [List crypto trading pairs and map symbols](/guides/crypto-trading-pairs-api)
- [Get Bitcoin and crypto prices](/guides/crypto-price-api)
- [Stream live crypto prices over WebSocket](/guides/crypto-websocket-api)
- [Read crypto portfolio balances](/guides/crypto-portfolio-api)
- [Place, check and cancel crypto orders](/guides/crypto-trading-api)
- [Build a crypto trading bot for 10 exchanges](https://docs.siebly.com/binance/guides/crypto-trading-bot-typescript.html)
- [Connect TradingView webhooks to crypto exchanges](/guides/tradingview-webhook)
- [Use crypto exchange data in an MCP server](/guides/mcp-server)

For take profit and stop loss, batch orders, modifications and position closing, see the [Hyperliquid order manager](/guides/orders#hyperliquid-order-manager).

The [Hyperliquid TypeScript and JavaScript SDK](https://docs.siebly.com/hyperliquid/) includes a reusable module for market snapshots, account queries and live order books across perpetual, Spot and HIP-3 markets.
