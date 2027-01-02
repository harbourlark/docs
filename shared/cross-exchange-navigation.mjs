export const crossExchangeGroups = [
  {
    text: 'Market data and streams',
    guides: [
      { sdk: 'hyperliquid', slug: 'crypto-trading-pairs-api', text: 'Crypto trading pairs API', link: 'List crypto trading pairs and map symbols', detail: 'find listed markets, read tick sizes and detect listings and delistings' },
      { sdk: 'hyperliquid', slug: 'dex-api', text: 'DEX API', link: 'Build a DEX API with Hyperliquid', detail: 'decentralised exchange markets, public wallets and quotes compared with nine centralised exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-price-api', text: 'Crypto price API', link: 'Get Bitcoin and crypto prices', detail: 'current prices, 24-hour changes and trading volume' },
      { sdk: 'hyperliquid', slug: 'financial-data-api', text: 'Financial data API', link: 'Build a financial data API', detail: 'crypto, stock, gold, oil and forex prices from Hyperliquid and nine other exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-dashboard', text: 'Crypto dashboard', link: 'Build a live crypto dashboard', detail: 'prices, candlestick charts, order books and live Hyperliquid trades from 10 exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-heatmap-api', text: 'Crypto heatmap API', link: 'Build a crypto market heatmap', detail: 'draw a market treemap sized by trading volume and coloured by price change' },
      { sdk: 'hyperliquid', slug: 'crypto-news-api', text: 'Crypto news API', link: 'Build a crypto news API', detail: 'exchange announcements, price and volume events and RSS feeds from 10 exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-position-size-calculator', text: 'Crypto position size calculator', link: 'Calculate crypto position size', detail: 'long and short order quantities with live prices and market rules from 10 exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-fibonacci-retracement-api', text: 'Crypto Fibonacci retracement API', link: 'Calculate crypto Fibonacci retracements', detail: 'swing highs and lows, retracement and extension levels, and charts from 10 exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-order-book-api', text: 'Crypto order book API', link: 'Read crypto order books and market depth', detail: 'bid-ask spreads, liquidity and estimated execution prices' },
      { sdk: 'hyperliquid', slug: 'crypto-trades-api', text: 'Crypto trades API', link: 'Read and record crypto trades', detail: 'recent and live public trades, VWAP and buy and sell volume' },
      { sdk: 'hyperliquid', slug: 'crypto-ohlcv-api', text: 'Crypto OHLCV API', link: 'Build live crypto candlestick charts', detail: 'OHLCV candles, resampling and chart data' },
      { sdk: 'hyperliquid', slug: 'historical-crypto-data-api', text: 'Historical crypto data API', link: 'Download historical crypto data', detail: 'candles for a date range, exported to CSV, JSON or SQLite' },
      { sdk: 'hyperliquid', slug: 'crypto-futures-api', text: 'Crypto futures API', link: 'Read crypto futures and open interest', detail: 'perpetual contract specifications, mark prices and index prices' },
      { sdk: 'hyperliquid', slug: 'crypto-funding-rate-api', text: 'Crypto funding rate API', link: 'Compare crypto funding rates', detail: 'current and historical perpetual funding rates' },
      { sdk: 'hyperliquid', slug: 'crypto-websocket-api', text: 'Crypto WebSocket API', link: 'Stream live crypto prices over WebSocket', detail: 'price updates from every exchange in one program' },
      { sdk: 'hyperliquid', slug: 'crypto-api-rate-limits', text: 'Crypto API rate limits', link: 'Handle crypto API rate limits', detail: 'request queues, caching and HTTP 429 retries across 10 exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-exchange-api', text: 'Crypto exchange API service', link: 'Build a crypto exchange API service', detail: 'cached prices and order books from 10 exchanges' },
    ],
  },
  {
    text: 'Accounts and trading',
    guides: [
      { sdk: 'hyperliquid', slug: 'crypto-portfolio-api', text: 'Crypto portfolio API', link: 'Read crypto portfolio balances', detail: 'account balances and portfolio value' },
      { sdk: 'hyperliquid', slug: 'crypto-trading-api', text: 'Crypto trading API', link: 'Place, check and cancel crypto orders', detail: 'limit, post-only and market orders with exchange-specific rounding' },
      { sdk: 'hyperliquid', slug: 'crypto-testnet-api', text: 'Crypto testnet API', link: 'Test crypto exchange APIs on testnets', detail: 'testnet and demo markets, test order cycles and order validation' },
      { sdk: 'hyperliquid', slug: 'bitcoin-api', text: 'Bitcoin API', link: 'Bitcoin API for 10 exchanges', detail: 'live and historical Bitcoin prices, satoshi conversions and live trades' },
      { sdk: 'hyperliquid', slug: 'ethereum-api', text: 'Ethereum API', link: 'Ethereum API for 10 exchanges', detail: 'ETH prices, funding, ETH/BTC ratios and wei conversions' },
      { sdk: 'hyperliquid', slug: 'solana-api', text: 'Solana API', link: 'Solana API for 10 exchanges', detail: 'SOL prices, ecosystem tokens, SOL/BTC and SOL/ETH ratios and lamports' },
      { sdk: 'hyperliquid', slug: 'xrp-api', text: 'XRP API', link: 'XRP API for 10 exchanges', detail: 'XRP prices, direct trading pairs, drop conversions and destination tags' },
      { sdk: 'hyperliquid', slug: 'cardano-api', text: 'Cardano API', link: 'Cardano API for 10 exchanges', detail: 'ADA prices, historical volatility, correlation with Bitcoin and lovelace conversions' },
      { sdk: 'hyperliquid', slug: 'hype-api', text: 'HYPE price API', link: 'HYPE price API for 10 exchanges', detail: 'HYPE prices, Spot and perpetual charts, market capitalisation and wallet valuations' },
      { sdk: 'hyperliquid', slug: 'crypto-market-cap-api', text: 'Crypto market cap API', link: 'Crypto market cap API for 10 exchanges', detail: 'Crypto market caps, Bitcoin dominance, historical market caps and fully diluted valuations' },
      { sdk: 'hyperliquid', slug: 'crypto-algorithmic-trading', text: 'Crypto algorithmic trading', link: 'Build a crypto algorithmic trading program', detail: 'backtesting, paper trading and orders with position limits' },
    ],
  },
  {
    text: 'Trading bots and AI agents',
    guides: [
      { sdk: 'hyperliquid', slug: 'trading-bot', text: 'Hyperliquid trading bot', link: 'Build a Hyperliquid trading bot', detail: 'a TypeScript bot for Hyperliquid market data and orders', hyperliquidOnly: true },
      { sdk: 'binance', slug: 'crypto-trading-bot-typescript', text: 'Crypto trading bot in TypeScript', link: 'Build a crypto trading bot for 10 exchanges', detail: 'closed candles and orders across several exchanges' },
      { sdk: 'hyperliquid', slug: 'tradingview-webhook', text: 'TradingView webhooks', link: 'Connect TradingView webhooks to crypto exchanges', detail: 'authenticated alerts converted to exchange orders' },
      { sdk: 'hyperliquid', slug: 'ai-crypto-trading-bot', text: 'AI crypto trading bot', link: 'Build an AI crypto trading bot', detail: 'language model tools with order limits' },
      { sdk: 'hyperliquid', slug: 'chatgpt-crypto-trading-bot', text: 'ChatGPT crypto trading bot', link: 'Build a ChatGPT crypto trading bot', detail: 'ChatGPT connection and OpenAI API paper trading' },
      { sdk: 'hyperliquid', slug: 'mcp-server', text: 'Crypto MCP servers and AI agents', link: 'Use crypto exchange data in an MCP server', detail: 'read-only market data tools for AI agents' },
      { sdk: 'hyperliquid', slug: 'crypto-discord-bot', text: 'Crypto Discord bot', link: 'Build a crypto Discord bot', detail: 'price slash commands, digests and alerts from 10 exchanges' },
      { sdk: 'hyperliquid', slug: 'crypto-telegram-bot', text: 'Crypto Telegram bot', link: 'Build a crypto Telegram bot', detail: 'prices, persistent watchlists, alerts and scheduled Telegram digests from 10 exchanges' },
    ],
  },
];

export const crossExchangeHub = {
  sdk: 'binance', slug: 'crypto-exchange-api-typescript',
  text: 'Crypto exchange APIs in TypeScript', link: 'Use crypto exchange APIs in TypeScript',
};
