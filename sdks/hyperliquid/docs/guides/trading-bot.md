---
title: "Build a Hyperliquid trading bot in TypeScript"
titleTemplate: ":title | Siebly Docs"
description: "Build a Hyperliquid trading bot in TypeScript with the @siebly/hyperliquid-api Hyperliquid API SDK. Stream BTC candles over WebSocket, act on a moving average crossover, and place Testnet orders, with a dry run by default."
faq:
  - q: "How do I build a Hyperliquid trading bot in TypeScript?"
    a: "Install @siebly/hyperliquid-api, load recent candles with RestClient.getCandles(), subscribe to the candle stream with WebsocketClient, calculate your signal when a candle closes, and send orders with RestClient.submitLimitOrder() signed by an approved API wallet. Start in dry run mode, then on Testnet."
  - q: "Can I test a Hyperliquid trading bot without real funds?"
    a: "Yes. The example bot runs as a dry run by default and only prints the orders it would send. Set HYPERLIQUID_BOT_LIVE=true to place orders on Testnet, which uses separate test funds and a separate Testnet API wallet."
  - q: "Does a Hyperliquid trading bot need an API key?"
    a: "Reading candles and streaming updates needs no credentials. Placing or cancelling orders needs an API wallet (agent wallet) approved by your main account, passed as privateKey together with the main accountAddress."
---

# Build a Hyperliquid trading bot in TypeScript

A Hyperliquid trading bot is a Node.js process that reads market data, decides when to trade, and sends signed orders through the Hyperliquid API. With the [`@siebly/hyperliquid-api`](https://www.npmjs.com/package/@siebly/hyperliquid-api) Hyperliquid TypeScript SDK, the bot calls typed methods for candles, streams, positions and orders, and the SDK handles request signing, nonces, asset IDs and WebSocket reconnects.

The example on this page is a moving average crossover bot for BTC perpetuals. It loads recent 5 minute candles, follows the candle stream, and acts when a candle closes and the 9 period average crosses the 21 period average. It runs as a dry run by default, so it prints the orders it would send without signing anything. The crossover is a simple, readable signal for showing the structure of a bot. Replace it with your own rules.

## What the bot does

1. **Load history:** `RestClient.getCandles()` returns recent BTC candles, so the averages are ready before the first live update.
2. **Stream candles:** `WebsocketClient` subscribes to `{ type: 'candle', coin: 'BTC', interval: '5m' }`. Hyperliquid sends updates for the open candle, so the bot treats a candle as closed when a candle with a later open time arrives.
3. **Calculate the signal:** when a candle closes, the bot compares the fast and slow simple moving averages of the closes on this candle and the previous one.
4. **Check the position:** `getPerpAccountSummary()` returns the signed BTC position size, so the bot knows whether it is long, short or flat.
5. **Place orders:** `submitLimitOrder()` sends an IOC limit order priced 1% through the latest close. An opposite position is closed first with a reduce-only order.
6. **Clear stale orders:** before acting, `getOpenOrders()` and `cancelOrders()` remove any open BTC orders left by the bot.

## Run the bot

Use Node.js 24, which runs TypeScript files directly.

```sh
npm install @siebly/hyperliquid-api
```

Save the example below as `trading-bot.mts` and start it:

```sh
node trading-bot.mts
```

Without extra settings, the bot connects to Testnet and runs as a dry run. It prints the candles it loaded, then each signal and the order it would send:

```text
Loaded 51 closed 5m BTC candles. Network: Testnet. Mode: dry run.
```

After that, the bot prints each signal and the order it would send when a crossover happens. Stop the bot with Ctrl+C.

## Place Testnet orders

To let the bot place orders, create a Testnet account, fund it with test USDC and approve a Testnet API wallet on the [Testnet API page](https://app.hyperliquid-testnet.xyz/API). Put the Testnet API wallet key and the account address in a private `.env` file and add that file to `.gitignore`:

```dotenv
HYPERLIQUID_ACCOUNT_ADDRESS=0x1111111111111111111111111111111111111111 # Your Testnet account
HYPERLIQUID_API_WALLET_KEY=0x2222222222222222222222222222222222222222222222222222222222222222 # Your Testnet API wallet key
HYPERLIQUID_BOT_LIVE=true # Send orders instead of printing them
```

```sh
node --env-file=.env trading-bot.mts
```

The bot stays on Testnet unless `HYPERLIQUID_TESTNET=false` is set. Mainnet and Testnet have separate balances and separate API wallet approvals, so move to Mainnet only after the bot behaves as you expect on Testnet, and use a Mainnet account and API wallet.

## Example bot

<<< @/../examples/trading-bot.ts

## Order prices and sizes

Hyperliquid rejects prices that break its precision rules, and the SDK checks them before signing. Integer prices are always accepted. Other perpetual prices can have at most 5 significant figures and at most `6 - szDecimals` decimal places. The bot reads `szDecimals` from `resolveAsset('BTC')` and rounds its IOC price towards the market within those limits. It also floors the order size to `szDecimals` and writes prices and sizes without trailing zeros.

Hyperliquid rejects orders worth less than 10 USDC (price times size), so keep `ORDER_SIZE` large enough for the current BTC price. Reduce-only closing orders use the open position size.

## Order results

A fulfilled `submitLimitOrder()` call does not mean the order was accepted. The bot reads `response.data.statuses[0]` and reports `filled`, `resting` or `error`. An IOC order does not rest, so a partial fill leaves the rest unfilled. For longer running bots, follow [account order updates and fills](/guides/private-streams) over WebSocket instead of polling, and see [order results](/guides/errors#order-results) for the status shapes.

## Running a bot safely

- Use a dedicated API wallet for the bot, and give it an expiry.
- Keep the API wallet key on a server you control, never in browser code or a public repository.
- Apply strict IP whitelists on your servers and infrastructure wherever supported, and grant only the minimum required permissions.
- Keep a dry run or Testnet step in your workflow whenever you change the signal or the order logic.
- Handle shutdown: the example closes its WebSocket on Ctrl+C. Stopping the bot does not cancel open orders or close positions.

See [rate limits](/guides/rate-limits) before you run several bots or markets from one address, and [production usage](/guides/production) for timeouts and recovery.

## Frequently asked questions

### How do I build a Hyperliquid trading bot in TypeScript?

Install `@siebly/hyperliquid-api`, load recent candles with `RestClient.getCandles()`, subscribe to the candle stream with `WebsocketClient`, calculate your signal when a candle closes, and send orders with `RestClient.submitLimitOrder()` signed by an approved API wallet. Start in dry run mode, then on Testnet.

### Can I test a Hyperliquid trading bot without real funds?

Yes. The example runs as a dry run by default and only prints the orders it would send. Set `HYPERLIQUID_BOT_LIVE=true` to place orders on Testnet, which uses separate test funds and a separate Testnet API wallet.

### Does a Hyperliquid trading bot need an API key?

Reading candles and streaming updates needs no credentials. Placing or cancelling orders needs an API wallet (agent wallet) approved by your main account, passed as `privateKey` together with the main `accountAddress`. See [API wallet setup](/guides/api-key).

## Where to go next

- [Hyperliquid API SDK quickstart](/getting-started)
- [Place and cancel Hyperliquid orders](/guides/orders)
- [Generate and rotate Hyperliquid API wallets](/guides/api-key#rotate-api-wallet)
- [WebSocket streams](/guides/websockets)
- [Is there a Hyperliquid TypeScript SDK?](/faq/is-there-a-hyperliquid-typescript-sdk)
- [How do I use the Hyperliquid API in Node.js?](/faq/how-do-i-use-the-hyperliquid-api-in-nodejs)
- [Use the Siebly SDKs from an MCP server or AI agent](/guides/mcp-server)
- [TradingView webhook alerts to crypto exchange orders](/guides/tradingview-webhook)
- [Crypto trading bot in TypeScript across 10 exchanges](https://docs.siebly.com/binance/guides/crypto-trading-bot-typescript.html)
- [Build a Hyperliquid Telegram bot](/guides/hyperliquid-telegram-bot)
- [Hyperliquid SDK overview on Siebly.com](https://siebly.com/sdk/hyperliquid/)

## More Hyperliquid and cross-exchange documentation

Browse [all cross-exchange guides by task](https://docs.siebly.com/binance/guides/crypto-exchange-api-typescript.html#cross-exchange-guides).
