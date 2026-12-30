---
title: "Coinbase market data and historical data API in TypeScript"
titleTemplate: ":title | Siebly Docs"
description: "Use the Coinbase API with the coinbase-api TypeScript and JavaScript SDK to read products and order books and download historical crypto prices and candlesticks to CSV and JSON."
faq:
  - q: "How do I get historical crypto data from the Coinbase API?"
    a: "Call getPublicProductCandles() on CBAdvancedTradeClient from coinbase-api with a product ID, Unix start and end times in seconds, and a granularity. Split long ranges into pages of up to 300 candles."
  - q: "Does the Coinbase historical data API require an API key?"
    a: "No. The public Advanced Trade candle endpoint used by getPublicProductCandles() does not require credentials. Account, order and portfolio data require authentication."
  - q: "Can I download Coinbase historical prices as CSV?"
    a: "Yes. The downloader in this guide saves candles for several products to candles.csv and candles.json, and reports missing intervals in summary.json."
  - q: "Why are some Coinbase candles missing?"
    a: "Coinbase can omit an interval when there were no trades for that product. The downloader reports these gaps and does not invent replacement candles."
---

# Market data

Advanced Trade has separate public and authenticated market-data methods. For requests without credentials, choose methods with `Public` in the name. `getProduct()`, `getProductBook()`, `getProducts()` and `getBestBidAsk()` use private routes even though they return market data.

## Product and price

<<< @/../examples/first-call.ts

Use `getPublicProducts()` to discover products. Product metadata includes price and size increments, minimum sizes and trading restrictions. Keep decimal quantities as strings and validate against the current product rules before building an order.

## Order book

<<< @/../examples/order-book.ts

The response contains `pricebook`, with bids, asks, product ID and time. This is a snapshot, not a maintained local book. Use the `level2` [WebSocket channel](/guides/websockets) for ongoing updates, following its snapshot and sequence rules.

## Candles and trades

- `getPublicProductCandles()` takes `product_id`, Unix-second `start` and `end` strings, and a supported `granularity` such as `ONE_MINUTE`.
- `getPublicMarketTrades()` takes `product_id` and `limit`, with optional time bounds.
- `getServerTime()` returns the server's ISO and epoch timestamps.

Public endpoints can return cached data. Do not treat a successful response as proof that the price is fresh enough for trading. Check timestamps and use streams for time-sensitive changes.

## Download historical Coinbase data {#historical-coinbase-data}

The [`coinbase-api`](https://www.npmjs.com/package/coinbase-api) SDK from [Siebly](https://siebly.io) reads historical OHLCV candles from Coinbase Advanced Trade. The following downloader retrieves several products, splits long date ranges into pages, retries temporary failures and saves progress so that an interrupted download can resume. It uses public endpoints and needs no API key.

Install the SDK in a Node.js 24 project using ES modules:

```sh
npm install coinbase-api
npm pkg set type=module
```

Save the program as `coinbase-historical-candles.ts`:

<<< @/../examples/coinbase-historical-candles.ts

```sh
# Last seven days of hourly candles for three products
node coinbase-historical-candles.ts --products BTC-USD,ETH-USD,SOL-USD --interval 1h --days 7

# A fixed UTC range, from 28 December up to but excluding 30 December
node coinbase-historical-candles.ts --products BTC-USD,ETH-USD --interval 5m --from 2026-12-28 --to 2026-12-30 --out btc-eth

# Resume the same download after an interruption
node coinbase-historical-candles.ts --products BTC-USD,ETH-USD --interval 5m --from 2026-12-28 --to 2026-12-30 --out btc-eth --resume
```

Use a date (`2026-12-28`) or a UTC timestamp (`2026-12-28T12:00:00Z`) for `--from` and `--to`. The program narrows the range to whole intervals and downloads only candles that had closed according to Coinbase server time. It supports up to 10 products and 200,000 candles per run.

### Coinbase candle intervals

| `--interval` | API granularity |
| --- | --- |
| `1m`, `5m`, `15m`, `30m` | `ONE_MINUTE`, `FIVE_MINUTE`, `FIFTEEN_MINUTE`, `THIRTY_MINUTE` |
| `1h`, `2h`, `4h`, `6h` | `ONE_HOUR`, `TWO_HOUR`, `FOUR_HOUR`, `SIX_HOUR` |
| `1d` | `ONE_DAY` |

### Pagination and saved progress

Coinbase expects `start` and `end` as Unix timestamps in seconds, not milliseconds. Each request covers at most 300 candles and ends at the start of the last candle in that window. Coinbase normally returns the newest candle first; the program sorts candles from oldest to newest and removes duplicates by timestamp.

Each completed page is saved in the output directory's `.cache` folder. To resume, repeat the command with the same products, interval, fixed range and output directory, and add `--resume`. Running without `--resume` clears that folder and starts again. Do not run two downloads into the same output directory at the same time.

The downloader retries HTTP 429 responses, server errors and common network errors up to four times, with exponential backoff and jitter. Other errors, such as an invalid product ID, stop the program. See [Coinbase SDK errors](/guides/errors).

### CSV and JSON output

| File | Contents |
| --- | --- |
| `candles.csv` | One row per product and candle, with ISO 8601 UTC time, open, high, low, close and volume |
| `candles.json` | The requested range and the same candles as JSON, preserving Coinbase decimal strings |
| `summary.json` | Candle counts, missing intervals, first open, last close, high, low and total volume for each product |

The final three files are written after every product has downloaded successfully. If the program stops earlier, saved pages remain available for resuming. For Spot products, prices are in the quote currency and volume is in the base currency: for `BTC-USD`, volume is the amount of BTC.

### Read the CSV file

For a spreadsheet, open `candles.csv` directly. In Node.js, use `candles.json` to retain the original decimal strings:

```js
import { readFile } from 'node:fs/promises';

const data = JSON.parse(await readFile('btc-eth/candles.json', 'utf8'));
const bitcoin = data.candles.filter(
  (candle) => candle.product_id === 'BTC-USD',
);
console.log(bitcoin.slice(0, 5));
```

For ongoing price updates after downloading history, use [Coinbase WebSocket streams](/guides/websockets).

## Frequently asked questions

### How do I get historical crypto data from the Coinbase API?

Call getPublicProductCandles() on CBAdvancedTradeClient from coinbase-api with a product ID, Unix start and end times in seconds, and a granularity. Split long ranges into pages of up to 300 candles.

### Does the Coinbase historical data API require an API key?

No. The public Advanced Trade candle endpoint used by getPublicProductCandles() does not require credentials. Account, order and portfolio data require authentication.

### Can I download Coinbase historical prices as CSV?

Yes. The downloader in this guide saves candles for several products to candles.csv and candles.json, and reports missing intervals in summary.json.

### Why are some Coinbase candles missing?

Coinbase can omit an interval when there were no trades for that product. The downloader reports these gaps and does not invent replacement candles.

[Advanced Trade client reference](/api/classes/CBAdvancedTradeClient) · [Other API families](/products)

## Coinbase and other exchanges: market data guides

- [List crypto trading pairs and map symbols](https://docs.siebly.com/hyperliquid/guides/crypto-trading-pairs-api.html)
- [Get Bitcoin and crypto prices](https://docs.siebly.com/hyperliquid/guides/crypto-price-api.html)
- [Read crypto order books and market depth](https://docs.siebly.com/hyperliquid/guides/crypto-order-book-api.html)
- [Read and record crypto trades](https://docs.siebly.com/hyperliquid/guides/crypto-trades-api.html)
- [Build live crypto candlestick charts](https://docs.siebly.com/hyperliquid/guides/crypto-ohlcv-api.html)
- [Download historical crypto data](https://docs.siebly.com/hyperliquid/guides/historical-crypto-data-api.html)
- [Read crypto futures and open interest](https://docs.siebly.com/hyperliquid/guides/crypto-futures-api.html)
- [Compare crypto funding rates](https://docs.siebly.com/hyperliquid/guides/crypto-funding-rate-api.html)
