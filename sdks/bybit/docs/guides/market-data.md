---
title: "Bybit market data with JavaScript"
description: "Read Bybit Spot prices and order-book snapshots with bybit-api."
---

# Public market data (REST) {#market-data}

Public prices and order books do not require API keys. These examples use BTCUSDT in the Spot market.

These REST requests return a snapshot of the market. Use [WebSocket subscriptions](/guides/websockets) for ongoing price and order-book updates instead of polling REST.

## Read a ticker

<<< @/../examples/first-call.ts

These examples enable `throwExceptions: true`, so API errors reject the request. Set `category` to select the market; `BTCUSDT` can exist in both Spot and derivatives.

## Read an order book

<<< @/../examples/order-book.ts

Each bid and ask contains a price and quantity as decimal strings. The example prints `undefined` for an empty side.

For a live order book, use [WebSocket updates](/guides/websockets) and apply Bybit's snapshot and delta rules.

## Choose the correct instrument

Query instrument information for the selected `category` and environment to get current symbols and trading filters.

[API reference](/reference) · [Exchange documentation](https://bybit-exchange.github.io/docs/v5/intro)

## Bybit and other exchanges: market data guides

- [List crypto trading pairs and map symbols](https://docs.siebly.com/hyperliquid/guides/crypto-trading-pairs-api.html)
- [Get Bitcoin and crypto prices](https://docs.siebly.com/hyperliquid/guides/crypto-price-api.html)
- [Read crypto order books and market depth](https://docs.siebly.com/hyperliquid/guides/crypto-order-book-api.html)
- [Read and record crypto trades](https://docs.siebly.com/hyperliquid/guides/crypto-trades-api.html)
- [Build live crypto candlestick charts](https://docs.siebly.com/hyperliquid/guides/crypto-ohlcv-api.html)
- [Download historical crypto data](https://docs.siebly.com/hyperliquid/guides/historical-crypto-data-api.html)
- [Read crypto futures and open interest](https://docs.siebly.com/hyperliquid/guides/crypto-futures-api.html)
- [Compare crypto funding rates](https://docs.siebly.com/hyperliquid/guides/crypto-funding-rate-api.html)
