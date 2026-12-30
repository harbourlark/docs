---
title: "Gate.io Market Data API: Download Historical Data in TypeScript"
titleTemplate: ":title | Siebly Docs"
description: "Read Gate.io Spot and Futures market data in Node.js and TypeScript, and download historical candles, mark prices and funding rates to CSV and JSON with gateio-api."
faq:
  - q: "How do I download Gate.io historical data in Node.js?"
    a: "Use the RestClient from gateio-api. Call getSpotCandles() for Spot candles or getFuturesCandles() for Futures candles, and split long time ranges into pages of up to 1,000 candles."
  - q: "Does downloading Gate.io historical candles require an API key?"
    a: "No. The Gate.io candle, mark price, index price and funding rate history used in this guide is public market data."
  - q: "How far back can I download Gate.io candles?"
    a: "The Gate.io candlestick endpoints return the most recent 10,000 candles for the selected interval. Use a larger interval, such as one hour or one day, to download a longer period."
  - q: "Can I export Gate.io data to a spreadsheet?"
    a: "Yes. The downloader writes candles.csv, funding.csv and optional mark and index price data to CSV files, which you can open in a spreadsheet or load into a database."
---

# Public market data

Use `RestClient` without credentials for public data. Spot pair names use underscores, such as `BTC_USDT`. Select products explicitly: perpetual-futures methods also require a settlement currency, and their quantities represent contracts rather than Spot units.

## Read pair rules and market data

Install `gateio-api` and save this as `market-data.ts`:

<<< @/../examples/market-data.ts

Run it on Node.js 24, or compile it with your TypeScript project:

```sh
node market-data.ts
```

The example prints pair metadata, a ten-level order-book snapshot and five one-minute candles. Methods return the API response body directly: some return objects, others arrays. Do not add a `.data` access to these REST results.

## Check pair rules

Read `precision`, `amount_precision`, `min_base_amount`, `min_quote_amount` and `trade_status` from `getSpotCurrencyPair()` before submitting an order. Respect the other applicable limits returned for the pair.

Spot limit-order amounts are in the base currency. For Spot market orders, buy amounts are in quote currency and sell amounts are in base currency. Keep decimal amounts as strings when sending requests and use decimal-safe calculations when applying precision rules.

## Candles

`getSpotCandles()` returns tuples containing timestamp, quote volume, close, high, low, open, base volume and the window-closed flag. Use the [SpotCandle type](/api/type-aliases/SpotCandle) for the field order rather than assuming it matches another exchange. A candle still in progress can change.

## Download Gate.io historical data to CSV and JSON {#gateio-historical-data}

Download OHLCV candles for up to ten Gate.io markets in one run. The program combines Spot pairs, USDT-settled perpetual futures and BTC-settled perpetual futures, and also downloads funding rate history for Futures. It uses public endpoints, so no API key is required.

Use Node.js 24 and install the [Gate.io TypeScript SDK](https://www.npmjs.com/package/gateio-api) from [Siebly](https://siebly.io):

```sh
mkdir gateio-download
cd gateio-download
npm init -y
npm pkg set type=module
npm install gateio-api
```

Save the following program as `gateio-historical-data.ts`:

<<< @/../examples/gateio-historical-data.ts

### Choose markets and a time range

```sh
node gateio-historical-data.ts --markets spot:BTC_USDT,usdt:BTC_USDT,btc:BTC_USD --from 2026-12-28 --to 2026-12-29 --interval 1m --references --resample 15m --out december-data
```

The start is inclusive and the end is exclusive. All times are UTC. The program adjusts the range inwards to whole candle intervals and excludes the current, unfinished candle.

| Option | Default | Description |
| --- | --- | --- |
| `--markets` | `spot:BTC_USDT,usdt:BTC_USDT` | Comma-separated markets prefixed with `spot:`, `usdt:` or `btc:` |
| `--interval` | `1h` | `1m`, `5m`, `15m`, `30m`, `1h`, `4h` or `1d` |
| `--days` | `3` | Number of recent days to download |
| `--from`, `--to` | Off | Explicit UTC date range, used instead of `--days` |
| `--references` | Off | Also download Futures mark price and index price candles |
| `--resample` | Off | Aggregate downloaded candles into a larger interval |
| `--out` | `gateio-history` | Output directory |
| `--resume` | Off | Continue the download saved in the output directory |
| `--overwrite` | Off | Start a new download in an existing output directory |

### Exported files

| File | Contents |
| --- | --- |
| `candles.csv` | One row per market and candle, with open, high, low, close, volume and turnover |
| `funding.csv` | Funding rate history for each Futures contract |
| `references.csv` | Futures trade, mark and index closing prices aligned by time; contains only a header unless you use `--references` |
| `resampled-15m.csv` | Aggregated candles, named after the chosen `--resample` interval |
| `data.json` | All exported data, market metadata and a gap report for each market |

Spot volume is the amount of the base currency and Spot turnover is the amount of the quote currency. Futures volume is measured in contracts. The JSON metadata includes each contract's multiplier, which you can use when converting contract quantities.

### How pagination and data checks work

The program requests up to 1,000 candles per page, removes duplicates, sorts the results and validates the OHLC values. It retries temporary network failures, rate limits and server errors up to four times with increasing delays. Each completed page is saved immediately.

Gate.io returns only the most recent 10,000 candles for an interval. For example, one-minute candles cover less than a week. Choose a larger interval for a longer history. If `--from` is too old, the program stops before downloading and explains which options to change.

Funding history is requested in windows of up to 30 days. Gate.io retains funding history for 180 days; the program limits its funding requests to the last 179 days and records the available starting time in `fundingAvailableFrom`. Candles are still downloaded for the older part of the range.

Missing candles are reported as gaps and are not filled with invented prices. `fundingSum` is the arithmetic sum of the recorded funding rates in the requested range.

### Resume an interrupted download

```sh
node gateio-historical-data.ts --out december-data --resume --resample 1h
```

The output directory stores the original settings and downloaded pages in its `.cache` subdirectory. Resuming downloads only the missing pages and uses the same time range, even if the original command used `--days`. You can choose a different `--resample` interval when resuming to create another aggregated file. Keep the cache until you no longer need to resume.

The program refuses to overwrite an existing download unless you pass `--overwrite`, which discards the saved pages and replaces the exported files when the new download finishes.

### Aggregate candles into larger intervals

Resampled candles are aligned to UTC boundaries. Each one takes the first open, the highest high, the lowest low and the last close, and adds together volume and turnover. The `complete` column is `false` if the group is missing candles, for example because the requested range starts or ends partway through that interval.

### After downloading

Use [WebSocket streams](/guides/websockets) to receive live market data after downloading history. To read private account data, see [Authentication](/guides/authentication). Store API credentials on your server, restrict each key with a strict IP whitelist and grant only the minimum permissions required.

## Order books {#order-books}

`getSpotOrderBook()` returns bids and asks as `[price, amount]` pairs. Set `with_id: true` to request the snapshot ID. A REST snapshot does not maintain a live book.

For incremental books, buffer `spot.order_book_update` events while fetching a snapshot, then apply updates using the IDs and sequencing rules in the [Spot WebSocket documentation](https://www.gate.com/docs/developers/apiv4/ws/en/#how-to-maintain-local-order-book). Rebuild after a gap before using the book for decisions.

[Streaming](/guides/websockets) · [getSpotTicker reference](/api/classes/RestClient#getspotticker) · [getSpotCurrencyPair reference](/api/classes/RestClient#getspotcurrencypair)

## Gate.io and other exchanges: market data guides

- [List crypto trading pairs and map symbols](https://docs.siebly.com/hyperliquid/guides/crypto-trading-pairs-api.html)
- [Get Bitcoin and crypto prices](https://docs.siebly.com/hyperliquid/guides/crypto-price-api.html)
- [Read crypto order books and market depth](https://docs.siebly.com/hyperliquid/guides/crypto-order-book-api.html)
- [Read and record crypto trades](https://docs.siebly.com/hyperliquid/guides/crypto-trades-api.html)
- [Build live crypto candlestick charts](https://docs.siebly.com/hyperliquid/guides/crypto-ohlcv-api.html)
- [Download historical crypto data](https://docs.siebly.com/hyperliquid/guides/historical-crypto-data-api.html)
- [Read crypto futures and open interest](https://docs.siebly.com/hyperliquid/guides/crypto-futures-api.html)
- [Compare crypto funding rates](https://docs.siebly.com/hyperliquid/guides/crypto-funding-rate-api.html)

## Frequently asked questions

### How do I download Gate.io historical data in Node.js?

Use the RestClient from gateio-api. Call getSpotCandles() for Spot candles or getFuturesCandles() for Futures candles, and split long time ranges into pages of up to 1,000 candles.

### Does downloading Gate.io historical candles require an API key?

No. The Gate.io candle, mark price, index price and funding rate history used in this guide is public market data.

### How far back can I download Gate.io candles?

The Gate.io candlestick endpoints return the most recent 10,000 candles for the selected interval. Use a larger interval, such as one hour or one day, to download a longer period.

### Can I export Gate.io data to a spreadsheet?

Yes. The downloader writes candles.csv, funding.csv and optional mark and index price data to CSV files, which you can open in a spreadsheet or load into a database.
