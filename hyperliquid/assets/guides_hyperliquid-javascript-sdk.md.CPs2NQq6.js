import{_ as n,o as a,c as e,a3 as p}from"./chunks/framework.DzEuWswr.js";const k=JSON.parse(`{"title":"Hyperliquid JavaScript SDK: build a live market dashboard without TypeScript","titleTemplate":":title | Siebly Docs","description":"Use @siebly/hyperliquid-api as a Hyperliquid JavaScript SDK in Node.js without a build step. Export perpetual, Spot and HIP-3 markets, read account and order history, and serve a live browser dashboard.","frontmatter":{"title":"Hyperliquid JavaScript SDK: build a live market dashboard without TypeScript","titleTemplate":":title | Siebly Docs","description":"Use @siebly/hyperliquid-api as a Hyperliquid JavaScript SDK in Node.js without a build step. Export perpetual, Spot and HIP-3 markets, read account and order history, and serve a live browser dashboard.","faq":[{"q":"Can I use the Hyperliquid JavaScript SDK without TypeScript?","a":"Yes. Install @siebly/hyperliquid-api and save your program as an .mjs file or, for CommonJS, a .cjs file. Run it directly with Node.js."},{"q":"Do these Hyperliquid JavaScript examples need a wallet?","a":"No. Market data is public. The account report needs only a public account address. An approved API wallet is required for placing or cancelling orders."},{"q":"Can the Hyperliquid JavaScript SDK run in a browser?","a":"Yes. Public REST requests and public WebSocket subscriptions work in browser apps bundled with Vite or React. Keep signing keys on a server."},{"q":"How do I switch these JavaScript examples to Hyperliquid Testnet?","a":"Set HYPERLIQUID_TESTNET=true before running the market export, account report or dashboard. Use a Testnet account address for Testnet account queries."},{"q":"How do I stream Hyperliquid prices in plain JavaScript?","a":"Import WebsocketClient from @siebly/hyperliquid-api, add a message listener and call subscribe({ type: 'allMids' }). In CommonJS, load the client with require('@siebly/hyperliquid-api'). Call closeAll() before exiting a long-running process. See the Hyperliquid WebSocket guide."},{"q":"Can I use the Hyperliquid JavaScript SDK in React or Next.js?","a":"Yes. Use React or Vite for public browser data. In Next.js, keep any API wallet operations in server-side code. Browser requests still depend on Hyperliquid CORS policy; the dashboard server on this page avoids that dependency by sending its own data to the browser."},{"q":"How do I place Hyperliquid orders from JavaScript?","a":"Create a RestClient with the approved API wallet privateKey and the main accountAddress, then call submitLimitOrder() with the coin, side, price and size. Prices and sizes are decimal strings. Follow the JavaScript Testnet order example first. Use a dedicated API wallet with minimum permissions and strict IP whitelists on your server infrastructure wherever supported."}]},"headers":[],"relativePath":"guides/hyperliquid-javascript-sdk.md","filePath":"guides/hyperliquid-javascript-sdk.md"}`),i={name:"guides/hyperliquid-javascript-sdk.md"};function t(l,s,r,o,c,d){return a(),e("div",null,[...s[0]||(s[0]=[p(`<h1 id="hyperliquid-javascript-sdk" tabindex="-1">Hyperliquid JavaScript SDK <a class="header-anchor" href="#hyperliquid-javascript-sdk" aria-label="Permalink to &quot;Hyperliquid JavaScript SDK&quot;">​</a></h1><p><a href="https://www.npmjs.com/package/@siebly/hyperliquid-api" target="_blank" rel="noreferrer"><code>@siebly/hyperliquid-api</code></a> is an open-source Hyperliquid JavaScript SDK. The three programs below run directly in Node.js, without a TypeScript compiler or bundler: export every listed market to CSV or JSON, save an account report, and serve a browser dashboard with live prices, order books and trades.</p><p>None of these programs needs a private key. For signed orders, see the <a href="/docs/hyperliquid/guides/hyperliquid-api-nodejs.html#place-order">Hyperliquid API guide</a> or the <a href="/docs/hyperliquid/guides/orders.html">order management guide</a>.</p><h2 id="install" tabindex="-1">Install the Hyperliquid JavaScript SDK <a class="header-anchor" href="#install" aria-label="Permalink to &quot;Install the Hyperliquid JavaScript SDK {#install}&quot;">​</a></h2><p>Use Node.js 24.</p><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">mkdir</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> hyperliquid-javascript</span></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">cd</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> hyperliquid-javascript</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> init</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> -y</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> pkg</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> set</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> type=module</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> @siebly/hyperliquid-api</span></span></code></pre></div><h2 id="markets" tabindex="-1">Export Hyperliquid perpetuals, Spot and HIP-3 markets <a class="header-anchor" href="#markets" aria-label="Permalink to &quot;Export Hyperliquid perpetuals, Spot and HIP-3 markets {#markets}&quot;">​</a></h2><p>Save this as <code>markets.mjs</code>.</p><div class="language-mjs vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">mjs</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// @ts-check</span></span>
<span class="line"><span>import { writeFile } from &#39;node:fs/promises&#39;;</span></span>
<span class="line"><span>import { HyperliquidApiError, RestClient } from &#39;@siebly/hyperliquid-api&#39;;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const testnet = process.env.HYPERLIQUID_TESTNET === &#39;true&#39;;</span></span>
<span class="line"><span>const client = new RestClient({ testnet }, { timeout: 10_000 });</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/**</span></span>
<span class="line"><span> * @typedef {object} Market</span></span>
<span class="line"><span> * @property {string} name</span></span>
<span class="line"><span> * @property {string} coin</span></span>
<span class="line"><span> * @property {string} type</span></span>
<span class="line"><span> * @property {string} dex</span></span>
<span class="line"><span> * @property {string | null} markPrice</span></span>
<span class="line"><span> * @property {string | null} change24hPercent</span></span>
<span class="line"><span> * @property {string} volume24h</span></span>
<span class="line"><span> * @property {string | null} openInterest</span></span>
<span class="line"><span> * @property {string | null} hourlyFunding</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/** @type {Market[]} */</span></span>
<span class="line"><span>const markets = [];</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/**</span></span>
<span class="line"><span> * @param {string} price</span></span>
<span class="line"><span> * @param {string} previous</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span>function change(price, previous) {</span></span>
<span class="line"><span>  const before = Number(previous);</span></span>
<span class="line"><span>  if (!before) return null;</span></span>
<span class="line"><span>  return (((Number(price) - before) / before) * 100).toFixed(2);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>async function loadMarkets() {</span></span>
<span class="line"><span>  const dexList = await client.getPerpDexs();</span></span>
<span class="line"><span>  let dexs = [&#39;&#39;, ...dexList.flatMap((dex) =&gt; (dex ? [dex.name] : []))];</span></span>
<span class="line"><span>  const selectedDex = process.env.HYPERLIQUID_DEX;</span></span>
<span class="line"><span>  if (selectedDex) {</span></span>
<span class="line"><span>    const dex = selectedDex === &#39;main&#39; ? &#39;&#39; : selectedDex;</span></span>
<span class="line"><span>    if (!dexs.includes(dex))</span></span>
<span class="line"><span>      throw new Error(&#39;Unknown perpetual DEX: &#39; + selectedDex);</span></span>
<span class="line"><span>    dexs = [dex];</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  // Sequential requests keep the number of concurrent API calls low.</span></span>
<span class="line"><span>  for (const dex of dexs) {</span></span>
<span class="line"><span>    const [meta, contexts] = await client.getPerpAssetContexts({ dex });</span></span>
<span class="line"><span>    meta.universe.forEach((asset, i) =&gt; {</span></span>
<span class="line"><span>      const ctx = contexts[i];</span></span>
<span class="line"><span>      if (!ctx || asset.isDelisted) return;</span></span>
<span class="line"><span>      markets.push({</span></span>
<span class="line"><span>        name: asset.name,</span></span>
<span class="line"><span>        coin: asset.name,</span></span>
<span class="line"><span>        type: dex ? &#39;HIP-3&#39; : &#39;perpetual&#39;,</span></span>
<span class="line"><span>        dex: dex || &#39;main&#39;,</span></span>
<span class="line"><span>        markPrice: ctx.markPx,</span></span>
<span class="line"><span>        change24hPercent: change(ctx.markPx, ctx.prevDayPx),</span></span>
<span class="line"><span>        volume24h: ctx.dayNtlVlm,</span></span>
<span class="line"><span>        openInterest: ctx.openInterest,</span></span>
<span class="line"><span>        hourlyFunding: ctx.funding,</span></span>
<span class="line"><span>      });</span></span>
<span class="line"><span>    });</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  if (selectedDex) return;</span></span>
<span class="line"><span>  const [spot, spotContexts] = await client.getSpotAssetContexts();</span></span>
<span class="line"><span>  const tokens = new Map(spot.tokens.map((token) =&gt; [token.index, token.name]));</span></span>
<span class="line"><span>  const pairs = new Map(spot.universe.map((pair) =&gt; [pair.name, pair]));</span></span>
<span class="line"><span>  for (const ctx of spotContexts) {</span></span>
<span class="line"><span>    const pair = pairs.get(ctx.coin);</span></span>
<span class="line"><span>    if (!pair) continue;</span></span>
<span class="line"><span>    const [base, quote] = pair.tokens;</span></span>
<span class="line"><span>    markets.push({</span></span>
<span class="line"><span>      name: (tokens.get(base) ?? base) + &#39;/&#39; + (tokens.get(quote) ?? quote),</span></span>
<span class="line"><span>      coin: ctx.coin,</span></span>
<span class="line"><span>      type: &#39;Spot&#39;,</span></span>
<span class="line"><span>      dex: &#39;Spot&#39;,</span></span>
<span class="line"><span>      markPrice: ctx.markPx,</span></span>
<span class="line"><span>      change24hPercent: change(ctx.markPx, ctx.prevDayPx),</span></span>
<span class="line"><span>      volume24h: ctx.dayNtlVlm,</span></span>
<span class="line"><span>      openInterest: null,</span></span>
<span class="line"><span>      hourlyFunding: null,</span></span>
<span class="line"><span>    });</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/** @param {unknown} value */</span></span>
<span class="line"><span>function csvCell(value) {</span></span>
<span class="line"><span>  let text = value == null ? &#39;&#39; : String(value);</span></span>
<span class="line"><span>  // Prevent spreadsheet applications from treating text as a formula.</span></span>
<span class="line"><span>  if (/^(=|[+@\\t\\r]|-(?![\\d.]))/.test(text) &amp;&amp; !/^@\\d+$/.test(text))</span></span>
<span class="line"><span>    text = &quot;&#39;&quot; + text;</span></span>
<span class="line"><span>  return &#39;&quot;&#39; + text.replaceAll(&#39;&quot;&#39;, &#39;&quot;&quot;&#39;) + &#39;&quot;&#39;;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>async function main() {</span></span>
<span class="line"><span>  const search = (process.argv[2] ?? &#39;&#39;).toUpperCase();</span></span>
<span class="line"><span>  const output = process.argv[3];</span></span>
<span class="line"><span>  if (output &amp;&amp; !/\\.(json|csv)$/i.test(output)) {</span></span>
<span class="line"><span>    throw new Error(&#39;Use a .json or .csv output file.&#39;);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  await loadMarkets();</span></span>
<span class="line"><span>  const selected = markets</span></span>
<span class="line"><span>    .filter(</span></span>
<span class="line"><span>      (market) =&gt;</span></span>
<span class="line"><span>        market.name.toUpperCase().includes(search) ||</span></span>
<span class="line"><span>        market.coin.toUpperCase().includes(search),</span></span>
<span class="line"><span>    )</span></span>
<span class="line"><span>    .sort((a, b) =&gt; Number(b.volume24h) - Number(a.volume24h));</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  console.log(</span></span>
<span class="line"><span>    (testnet ? &#39;Testnet&#39; : &#39;Mainnet&#39;) +</span></span>
<span class="line"><span>      &#39;: &#39; +</span></span>
<span class="line"><span>      selected.length +</span></span>
<span class="line"><span>      (selected.length === 1 ? &#39; market selected&#39; : &#39; markets selected&#39;),</span></span>
<span class="line"><span>  );</span></span>
<span class="line"><span>  console.table(</span></span>
<span class="line"><span>    selected.slice(0, 10).map((market) =&gt; ({</span></span>
<span class="line"><span>      market: market.name,</span></span>
<span class="line"><span>      type: market.type,</span></span>
<span class="line"><span>      coin: market.coin,</span></span>
<span class="line"><span>      mark: market.markPrice,</span></span>
<span class="line"><span>      &#39;24h %&#39;: market.change24hPercent,</span></span>
<span class="line"><span>    })),</span></span>
<span class="line"><span>  );</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  if (!output) return;</span></span>
<span class="line"><span>  if (output.toLowerCase().endsWith(&#39;.json&#39;)) {</span></span>
<span class="line"><span>    await writeFile(output, JSON.stringify(selected, null, 2) + &#39;\\n&#39;);</span></span>
<span class="line"><span>  } else {</span></span>
<span class="line"><span>    /** @type {(keyof Market)[]} */</span></span>
<span class="line"><span>    const columns = [</span></span>
<span class="line"><span>      &#39;name&#39;,</span></span>
<span class="line"><span>      &#39;coin&#39;,</span></span>
<span class="line"><span>      &#39;type&#39;,</span></span>
<span class="line"><span>      &#39;dex&#39;,</span></span>
<span class="line"><span>      &#39;markPrice&#39;,</span></span>
<span class="line"><span>      &#39;change24hPercent&#39;,</span></span>
<span class="line"><span>      &#39;volume24h&#39;,</span></span>
<span class="line"><span>      &#39;openInterest&#39;,</span></span>
<span class="line"><span>      &#39;hourlyFunding&#39;,</span></span>
<span class="line"><span>    ];</span></span>
<span class="line"><span>    const lines = [</span></span>
<span class="line"><span>      columns.join(&#39;,&#39;),</span></span>
<span class="line"><span>      ...selected.map((market) =&gt;</span></span>
<span class="line"><span>        columns.map((column) =&gt; csvCell(market[column])).join(&#39;,&#39;),</span></span>
<span class="line"><span>      ),</span></span>
<span class="line"><span>    ];</span></span>
<span class="line"><span>    await writeFile(output, lines.join(&#39;\\n&#39;) + &#39;\\n&#39;);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  console.log(&#39;Saved &#39; + output);</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>main().catch((error) =&gt; {</span></span>
<span class="line"><span>  if (error instanceof HyperliquidApiError) {</span></span>
<span class="line"><span>    console.error(</span></span>
<span class="line"><span>      &#39;Hyperliquid request failed:&#39;,</span></span>
<span class="line"><span>      error.message,</span></span>
<span class="line"><span>      &#39;HTTP status:&#39;,</span></span>
<span class="line"><span>      error.status ?? &#39;none&#39;,</span></span>
<span class="line"><span>    );</span></span>
<span class="line"><span>  } else {</span></span>
<span class="line"><span>    console.error(error instanceof Error ? error.message : String(error));</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  process.exitCode = 1;</span></span>
<span class="line"><span>});</span></span></code></pre></div><p>Run the program with an optional search term and output filename:</p><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> markets.mjs</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> markets.mjs</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> HYPE</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> hype.csv</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> markets.mjs</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &quot;&quot;</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> markets.json</span></span></code></pre></div><p>The program leaves out delisted perpetuals and sorts the remaining markets by 24-hour volume. It prints the first 10 rows and saves every matching row. For Spot markets, <code>name</code> is the readable pair, such as <code>HYPE/USDC</code>, and <code>coin</code> is the identifier returned by Hyperliquid, such as <code>@107</code>. HIP-3 names include their DEX prefix, such as <code>xyz:XYZ100</code>.</p><p>Keep the exported file or cache the result if several parts of your application need the same list. See <a href="/docs/hyperliquid/guides/rate-limits.html">rate limits</a>.</p><h2 id="account" tabindex="-1">Read a Hyperliquid account and its order history <a class="header-anchor" href="#account" aria-label="Permalink to &quot;Read a Hyperliquid account and its order history {#account}&quot;">​</a></h2><p>Hyperliquid account data can be read with a public address. Save the following as <code>account.mjs</code>.</p><div class="language-mjs vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">mjs</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// @ts-check</span></span>
<span class="line"><span>import { writeFile } from &#39;node:fs/promises&#39;;</span></span>
<span class="line"><span>import { RestClient } from &#39;@siebly/hyperliquid-api&#39;;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>async function main() {</span></span>
<span class="line"><span>  const input = process.argv[2] ?? process.env.HYPERLIQUID_ACCOUNT_ADDRESS;</span></span>
<span class="line"><span>  if (!input || !/^0x[0-9a-fA-F]{40}$/.test(input)) {</span></span>
<span class="line"><span>    throw new Error(</span></span>
<span class="line"><span>      &#39;Pass a public account address: 0x followed by 40 hex digits.&#39;,</span></span>
<span class="line"><span>    );</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  const testnet = process.env.HYPERLIQUID_TESTNET === &#39;true&#39;;</span></span>
<span class="line"><span>  const client = new RestClient({ testnet }, { timeout: 10_000 });</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const role = await client.getUserRole({ user: input });</span></span>
<span class="line"><span>  if (role.role === &#39;missing&#39;) {</span></span>
<span class="line"><span>    throw new Error(&#39;No Hyperliquid account was found at this address.&#39;);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  // An API wallet does not hold the balance. Read its master account instead.</span></span>
<span class="line"><span>  const user = role.role === &#39;agent&#39; ? role.data.user : input;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const balances = await client.getBalances({ user });</span></span>
<span class="line"><span>  const history = await client.getOrderHistory({ user });</span></span>
<span class="line"><span>  const fills = await client.getUserFills({ user, aggregateByTime: true });</span></span>
<span class="line"><span>  const openOrders = await client.getFrontendOpenOrders({ user });</span></span>
<span class="line"><span>  const funding = await client.getUserFundingHistory({</span></span>
<span class="line"><span>    user,</span></span>
<span class="line"><span>    startTime: Date.now() - 24 * 60 * 60 * 1000,</span></span>
<span class="line"><span>  });</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const latestOrders = new Map();</span></span>
<span class="line"><span>  for (const row of [...history].sort(</span></span>
<span class="line"><span>    (a, b) =&gt; b.statusTimestamp - a.statusTimestamp,</span></span>
<span class="line"><span>  )) {</span></span>
<span class="line"><span>    if (!latestOrders.has(row.order.oid)) {</span></span>
<span class="line"><span>      latestOrders.set(row.order.oid, {</span></span>
<span class="line"><span>        orderId: row.order.oid,</span></span>
<span class="line"><span>        coin: row.order.coin,</span></span>
<span class="line"><span>        side: row.order.side === &#39;B&#39; ? &#39;buy&#39; : &#39;sell&#39;,</span></span>
<span class="line"><span>        type: row.order.orderType,</span></span>
<span class="line"><span>        price: row.order.limitPx,</span></span>
<span class="line"><span>        remainingSize: row.order.sz,</span></span>
<span class="line"><span>        status: row.status,</span></span>
<span class="line"><span>        updatedAt: new Date(row.statusTimestamp).toISOString(),</span></span>
<span class="line"><span>      });</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const report = {</span></span>
<span class="line"><span>    network: testnet ? &#39;Testnet&#39; : &#39;Mainnet&#39;,</span></span>
<span class="line"><span>    user,</span></span>
<span class="line"><span>    role: role.role,</span></span>
<span class="line"><span>    generatedAt: new Date().toISOString(),</span></span>
<span class="line"><span>    accountValue: balances.perp.marginSummary.accountValue,</span></span>
<span class="line"><span>    positions: balances.perp.assetPositions.map(({ position }) =&gt; ({</span></span>
<span class="line"><span>      coin: position.coin,</span></span>
<span class="line"><span>      size: position.szi,</span></span>
<span class="line"><span>      entryPrice: position.entryPx,</span></span>
<span class="line"><span>      unrealisedPnl: position.unrealizedPnl,</span></span>
<span class="line"><span>      liquidationPrice: position.liquidationPx,</span></span>
<span class="line"><span>    })),</span></span>
<span class="line"><span>    spotBalances: balances.spot.balances</span></span>
<span class="line"><span>      .filter((balance) =&gt; Number(balance.total) !== 0)</span></span>
<span class="line"><span>      .map(({ coin, total, hold }) =&gt; ({ coin, total, hold })),</span></span>
<span class="line"><span>    openOrders: openOrders.map((order) =&gt; ({</span></span>
<span class="line"><span>      orderId: order.oid,</span></span>
<span class="line"><span>      coin: order.coin,</span></span>
<span class="line"><span>      side: order.side === &#39;B&#39; ? &#39;buy&#39; : &#39;sell&#39;,</span></span>
<span class="line"><span>      type: order.orderType,</span></span>
<span class="line"><span>      price: order.limitPx,</span></span>
<span class="line"><span>      remainingSize: order.sz,</span></span>
<span class="line"><span>      triggerCondition: order.isTrigger ? order.triggerCondition : null,</span></span>
<span class="line"><span>    })),</span></span>
<span class="line"><span>    recentOrders: [...latestOrders.values()].slice(0, 20),</span></span>
<span class="line"><span>    recentFills: fills.slice(0, 20).map((fill) =&gt; ({</span></span>
<span class="line"><span>      time: new Date(fill.time).toISOString(),</span></span>
<span class="line"><span>      coin: fill.coin,</span></span>
<span class="line"><span>      action: fill.dir,</span></span>
<span class="line"><span>      price: fill.px,</span></span>
<span class="line"><span>      size: fill.sz,</span></span>
<span class="line"><span>      closedPnl: fill.closedPnl,</span></span>
<span class="line"><span>    })),</span></span>
<span class="line"><span>    fundingLast24h: funding.map((entry) =&gt; ({</span></span>
<span class="line"><span>      time: new Date(entry.time).toISOString(),</span></span>
<span class="line"><span>      ...entry.delta,</span></span>
<span class="line"><span>    })),</span></span>
<span class="line"><span>  };</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  const json = JSON.stringify(report, null, 2) + &#39;\\n&#39;;</span></span>
<span class="line"><span>  const output = process.argv[3];</span></span>
<span class="line"><span>  if (output) {</span></span>
<span class="line"><span>    await writeFile(output, json, { mode: 0o600 });</span></span>
<span class="line"><span>    console.log(&#39;Saved &#39; + output);</span></span>
<span class="line"><span>  } else {</span></span>
<span class="line"><span>    process.stdout.write(json);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>main().catch((error) =&gt; {</span></span>
<span class="line"><span>  console.error(error instanceof Error ? error.message : String(error));</span></span>
<span class="line"><span>  process.exitCode = 1;</span></span>
<span class="line"><span>});</span></span></code></pre></div><p>Replace the address below with your own Mainnet account or subaccount address:</p><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> account.mjs</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 0x1111111111111111111111111111111111111111</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> account.mjs</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 0x1111111111111111111111111111111111111111</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> account.json</span></span></code></pre></div><p>If the address belongs to an approved API wallet, <code>getUserRole()</code> returns the master account, and the program reads that account. An order can appear in <code>getOrderHistory()</code> several times as its status changes; the report keeps the latest status for each order ID.</p><p>The report reads positions from the main perpetual DEX and open orders from that DEX and Spot markets. To query HIP-3 positions separately, pass <code>dex</code> to <code>getPerpAccountSummary()</code>, as shown in <a href="/docs/hyperliquid/guides/market-data.html#hip-3">HIP-3 perp DEXs</a>. For longer funding or fill histories, see the <a href="/docs/hyperliquid/guides/crypto-portfolio-api.html#hyperliquid-history">crypto portfolio API guide</a>. Account reports contain wallet addresses, so do not publish the saved files.</p><h2 id="dashboard" tabindex="-1">Serve a live Hyperliquid dashboard <a class="header-anchor" href="#dashboard" aria-label="Permalink to &quot;Serve a live Hyperliquid dashboard {#dashboard}&quot;">​</a></h2><p>Save this as <code>dashboard.mjs</code>. The Node.js server opens one set of Hyperliquid WebSocket subscriptions and forwards the latest data to every connected browser using server-sent events.</p><div class="language-mjs vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">mjs</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span>// @ts-check</span></span>
<span class="line"><span>import { createServer } from &#39;node:http&#39;;</span></span>
<span class="line"><span>import {</span></span>
<span class="line"><span>  DefaultLogger,</span></span>
<span class="line"><span>  RestClient,</span></span>
<span class="line"><span>  WebsocketClient,</span></span>
<span class="line"><span>} from &#39;@siebly/hyperliquid-api&#39;;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const testnet = process.env.HYPERLIQUID_TESTNET === &#39;true&#39;;</span></span>
<span class="line"><span>const port = Number(process.env.PORT ?? 3000);</span></span>
<span class="line"><span>const rest = new RestClient({ testnet }, { timeout: 10_000 });</span></span>
<span class="line"><span>const ws = new WebsocketClient({ testnet }, { ...DefaultLogger, info() {} });</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/**</span></span>
<span class="line"><span> * @typedef {import(&#39;@siebly/hyperliquid-api&#39;).Trade} Trade</span></span>
<span class="line"><span> * @typedef {import(&#39;@siebly/hyperliquid-api&#39;).OrderBookLevel} OrderBookLevel</span></span>
<span class="line"><span> * @typedef {object} LiveMarket</span></span>
<span class="line"><span> * @property {string} name</span></span>
<span class="line"><span> * @property {string} coin</span></span>
<span class="line"><span> * @property {string | null} markPrice</span></span>
<span class="line"><span> * @property {string | null} midPrice</span></span>
<span class="line"><span> * @property {OrderBookLevel[]} bids</span></span>
<span class="line"><span> * @property {OrderBookLevel[]} asks</span></span>
<span class="line"><span> * @property {Trade[]} trades</span></span>
<span class="line"><span> * @property {string | null} updatedAt</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/** @type {Map&lt;string, LiveMarket&gt;} */</span></span>
<span class="line"><span>const markets = new Map();</span></span>
<span class="line"><span>/** @type {Set&lt;import(&#39;node:http&#39;).ServerResponse&gt;} */</span></span>
<span class="line"><span>const browsers = new Set();</span></span>
<span class="line"><span>let connection = &#39;connecting&#39;;</span></span>
<span class="line"><span>let stopped = false;</span></span>
<span class="line"><span></span></span>
<span class="line"><span>function snapshot() {</span></span>
<span class="line"><span>  return {</span></span>
<span class="line"><span>    network: testnet ? &#39;Testnet&#39; : &#39;Mainnet&#39;,</span></span>
<span class="line"><span>    connection,</span></span>
<span class="line"><span>    markets: [...markets.values()],</span></span>
<span class="line"><span>  };</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/**</span></span>
<span class="line"><span> * @param {number} code</span></span>
<span class="line"><span> * @param {string} message</span></span>
<span class="line"><span> * @param {import(&#39;node:http&#39;).ServerResponse} res</span></span>
<span class="line"><span> */</span></span>
<span class="line"><span>function sendError(code, message, res) {</span></span>
<span class="line"><span>  res.writeHead(code, { &#39;Content-Type&#39;: &#39;application/json&#39; });</span></span>
<span class="line"><span>  res.end(JSON.stringify({ error: message }));</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>/** @param {string} coin */</span></span>
<span class="line"><span>function update(coin) {</span></span>
<span class="line"><span>  const market = markets.get(coin);</span></span>
<span class="line"><span>  if (market) market.updatedAt = new Date().toISOString();</span></span>
<span class="line"><span>  return market;</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>ws.on(&#39;open&#39;, () =&gt; {</span></span>
<span class="line"><span>  connection = &#39;connected&#39;;</span></span>
<span class="line"><span>});</span></span>
<span class="line"><span>ws.on(&#39;reconnecting&#39;, () =&gt; {</span></span>
<span class="line"><span>  connection = &#39;reconnecting&#39;;</span></span>
<span class="line"><span>});</span></span>
<span class="line"><span>ws.on(&#39;reconnected&#39;, () =&gt; {</span></span>
<span class="line"><span>  connection = &#39;connected&#39;;</span></span>
<span class="line"><span>  // Do not display depth from before the disconnection.</span></span>
<span class="line"><span>  for (const market of markets.values()) {</span></span>
<span class="line"><span>    market.bids = [];</span></span>
<span class="line"><span>    market.asks = [];</span></span>
<span class="line"><span>    market.updatedAt = null;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>});</span></span>
<span class="line"><span>ws.on(&#39;close&#39;, () =&gt; {</span></span>
<span class="line"><span>  connection = stopped ? &#39;closed&#39; : &#39;disconnected&#39;;</span></span>
<span class="line"><span>});</span></span>
<span class="line"><span>ws.on(&#39;exception&#39;, (event) =&gt; {</span></span>
<span class="line"><span>  console.error(&#39;WebSocket error on&#39;, event.wsKey, event.channel ?? &#39;&#39;);</span></span>
<span class="line"><span>});</span></span>
<span class="line"><span></span></span>
<span class="line"><span>ws.on(&#39;message&#39;, (event) =&gt; {</span></span>
<span class="line"><span>  if (</span></span>
<span class="line"><span>    event.channel === &#39;activeAssetCtx&#39; ||</span></span>
<span class="line"><span>    event.channel === &#39;activeSpotAssetCtx&#39;</span></span>
<span class="line"><span>  ) {</span></span>
<span class="line"><span>    const market = update(event.data.coin);</span></span>
<span class="line"><span>    if (market) {</span></span>
<span class="line"><span>      market.markPrice = event.data.ctx.markPx ?? market.markPrice;</span></span>
<span class="line"><span>      if (event.data.ctx.midPx !== undefined) {</span></span>
<span class="line"><span>        market.midPrice = event.data.ctx.midPx;</span></span>
<span class="line"><span>      }</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  } else if (event.channel === &#39;l2Book&#39;) {</span></span>
<span class="line"><span>    const market = update(event.data.coin);</span></span>
<span class="line"><span>    if (market) {</span></span>
<span class="line"><span>      market.bids = event.data.levels[0].slice(0, 10);</span></span>
<span class="line"><span>      market.asks = event.data.levels[1].slice(0, 10);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  } else if (event.channel === &#39;trades&#39;) {</span></span>
<span class="line"><span>    for (const trade of event.data) {</span></span>
<span class="line"><span>      const market = update(trade.coin);</span></span>
<span class="line"><span>      if (!market) continue;</span></span>
<span class="line"><span>      if (</span></span>
<span class="line"><span>        !market.trades.some((t) =&gt; t.tid === trade.tid &amp;&amp; t.time === trade.time)</span></span>
<span class="line"><span>      ) {</span></span>
<span class="line"><span>        market.trades.push(trade);</span></span>
<span class="line"><span>      }</span></span>
<span class="line"><span>      market.trades.sort((a, b) =&gt; b.time - a.time);</span></span>
<span class="line"><span>      market.trades = market.trades.slice(0, 20);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>});</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const browserScript = [</span></span>
<span class="line"><span>  &quot;const select = document.querySelector(&#39;#market&#39;);&quot;,</span></span>
<span class="line"><span>  &#39;let current = null;&#39;,</span></span>
<span class="line"><span>  &#39;function row(tbody, values) {&#39;,</span></span>
<span class="line"><span>  &quot;  const tr = document.createElement(&#39;tr&#39;);&quot;,</span></span>
<span class="line"><span>  &#39;  for (const value of values) {&#39;,</span></span>
<span class="line"><span>  &quot;    const td = document.createElement(&#39;td&#39;);&quot;,</span></span>
<span class="line"><span>  &quot;    td.textContent = value ?? &#39;Unavailable&#39;;&quot;,</span></span>
<span class="line"><span>  &#39;    tr.append(td);&#39;,</span></span>
<span class="line"><span>  &#39;  }&#39;,</span></span>
<span class="line"><span>  &#39;  tbody.append(tr);&#39;,</span></span>
<span class="line"><span>  &#39;}&#39;,</span></span>
<span class="line"><span>  &#39;function render() {&#39;,</span></span>
<span class="line"><span>  &#39;  if (!current) return;&#39;,</span></span>
<span class="line"><span>  &#39;  if (!select.options.length) {&#39;,</span></span>
<span class="line"><span>  &#39;    for (const market of current.markets) {&#39;,</span></span>
<span class="line"><span>  &#39;      select.add(new Option(market.name, market.coin));&#39;,</span></span>
<span class="line"><span>  &#39;    }&#39;,</span></span>
<span class="line"><span>  &#39;  }&#39;,</span></span>
<span class="line"><span>  &#39;  const market = current.markets.find((m) =&gt; m.coin === select.value);&#39;,</span></span>
<span class="line"><span>  &quot;  document.querySelector(&#39;#status&#39;).textContent =&quot;,</span></span>
<span class="line"><span>  &quot;    current.network + &#39;: &#39; + current.connection;&quot;,</span></span>
<span class="line"><span>  &#39;  if (!market) return;&#39;,</span></span>
<span class="line"><span>  &quot;  document.querySelector(&#39;#price&#39;).textContent =&quot;,</span></span>
<span class="line"><span>  &quot;    &#39;Mark price: &#39; + (market.markPrice ?? &#39;Unavailable&#39;) +&quot;,</span></span>
<span class="line"><span>  &quot;    &#39; | Mid price: &#39; + (market.midPrice ?? &#39;Unavailable&#39;);&quot;,</span></span>
<span class="line"><span>  &quot;  const bids = document.querySelector(&#39;#bids&#39;);&quot;,</span></span>
<span class="line"><span>  &quot;  const asks = document.querySelector(&#39;#asks&#39;);&quot;,</span></span>
<span class="line"><span>  &quot;  const trades = document.querySelector(&#39;#trades&#39;);&quot;,</span></span>
<span class="line"><span>  &#39;  bids.replaceChildren(); asks.replaceChildren(); trades.replaceChildren();&#39;,</span></span>
<span class="line"><span>  &#39;  for (const level of market.bids) row(bids, [level.px, level.sz]);&#39;,</span></span>
<span class="line"><span>  &#39;  for (const level of market.asks) row(asks, [level.px, level.sz]);&#39;,</span></span>
<span class="line"><span>  &#39;  for (const trade of market.trades) {&#39;,</span></span>
<span class="line"><span>  &#39;    row(trades, [new Date(trade.time).toLocaleTimeString(),&#39;,</span></span>
<span class="line"><span>  &quot;      trade.side === &#39;B&#39; ? &#39;Buy&#39; : &#39;Sell&#39;, trade.px, trade.sz]);&quot;,</span></span>
<span class="line"><span>  &#39;  }&#39;,</span></span>
<span class="line"><span>  &#39;}&#39;,</span></span>
<span class="line"><span>  &quot;select.addEventListener(&#39;change&#39;, render);&quot;,</span></span>
<span class="line"><span>  &quot;const events = new EventSource(&#39;/events&#39;);&quot;,</span></span>
<span class="line"><span>  &#39;events.onmessage = (event) =&gt; { current = JSON.parse(event.data); render(); };&#39;,</span></span>
<span class="line"><span>  &#39;events.onerror = () =&gt; {&#39;,</span></span>
<span class="line"><span>  &quot;  document.querySelector(&#39;#status&#39;).textContent = &#39;Waiting for the local server...&#39;;&quot;,</span></span>
<span class="line"><span>  &#39;};&#39;,</span></span>
<span class="line"><span>].join(&#39;\\n&#39;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const html = [</span></span>
<span class="line"><span>  &#39;&lt;!doctype html&gt;&lt;html lang=&quot;en-GB&quot;&gt;&lt;head&gt;&lt;meta charset=&quot;utf-8&quot;&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;meta name=&quot;viewport&quot; content=&quot;width=device-width,initial-scale=1&quot;&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;title&gt;Hyperliquid live market data&lt;/title&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;style&gt;body{font-family:system-ui;margin:2rem}main{display:flex;gap:2rem;flex-wrap:wrap}&#39;,</span></span>
<span class="line"><span>  &#39;td,th{padding:.3rem .6rem;text-align:right;border-bottom:1px solid #ddd}&lt;/style&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;/head&gt;&lt;body&gt;&lt;h1&gt;Hyperliquid live market data&lt;/h1&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;p id=&quot;status&quot;&gt;Connecting&lt;/p&gt;&lt;label&gt;Market &lt;select id=&quot;market&quot;&gt;&lt;/select&gt;&lt;/label&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;p id=&quot;price&quot;&gt;&lt;/p&gt;&lt;main&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;section&gt;&lt;h2&gt;Bids&lt;/h2&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;Price&lt;/th&gt;&lt;th&gt;Size&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody id=&quot;bids&quot;&gt;&lt;/tbody&gt;&lt;/table&gt;&lt;/section&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;section&gt;&lt;h2&gt;Asks&lt;/h2&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;Price&lt;/th&gt;&lt;th&gt;Size&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody id=&quot;asks&quot;&gt;&lt;/tbody&gt;&lt;/table&gt;&lt;/section&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;section&gt;&lt;h2&gt;Recent trades&lt;/h2&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;Time&lt;/th&gt;&lt;th&gt;Side&lt;/th&gt;&lt;th&gt;Price&lt;/th&gt;&lt;th&gt;Size&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody id=&quot;trades&quot;&gt;&lt;/tbody&gt;&lt;/table&gt;&lt;/section&gt;&#39;,</span></span>
<span class="line"><span>  &#39;&lt;/main&gt;&lt;script src=&quot;/app.js&quot;&gt;&lt;/script&gt;&lt;/body&gt;&lt;/html&gt;&#39;,</span></span>
<span class="line"><span>].join(&#39;&#39;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>const server = createServer((req, res) =&gt; {</span></span>
<span class="line"><span>  if (req.method !== &#39;GET&#39;) {</span></span>
<span class="line"><span>    sendError(405, &#39;Use GET.&#39;, res);</span></span>
<span class="line"><span>    return;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  const url = new URL(req.url ?? &#39;/&#39;, &#39;http://localhost&#39;);</span></span>
<span class="line"><span>  res.setHeader(&#39;Cache-Control&#39;, &#39;no-store&#39;);</span></span>
<span class="line"><span>  res.setHeader(&#39;X-Content-Type-Options&#39;, &#39;nosniff&#39;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  if (url.pathname === &#39;/&#39;) {</span></span>
<span class="line"><span>    res.writeHead(200, { &#39;Content-Type&#39;: &#39;text/html; charset=utf-8&#39; });</span></span>
<span class="line"><span>    res.end(html);</span></span>
<span class="line"><span>  } else if (url.pathname === &#39;/app.js&#39;) {</span></span>
<span class="line"><span>    res.writeHead(200, { &#39;Content-Type&#39;: &#39;text/javascript; charset=utf-8&#39; });</span></span>
<span class="line"><span>    res.end(browserScript);</span></span>
<span class="line"><span>  } else if (url.pathname === &#39;/api/markets&#39;) {</span></span>
<span class="line"><span>    res.writeHead(200, { &#39;Content-Type&#39;: &#39;application/json&#39; });</span></span>
<span class="line"><span>    res.end(JSON.stringify(snapshot()));</span></span>
<span class="line"><span>  } else if (url.pathname === &#39;/events&#39;) {</span></span>
<span class="line"><span>    res.writeHead(200, {</span></span>
<span class="line"><span>      &#39;Content-Type&#39;: &#39;text/event-stream&#39;,</span></span>
<span class="line"><span>      Connection: &#39;keep-alive&#39;,</span></span>
<span class="line"><span>    });</span></span>
<span class="line"><span>    res.write(&#39;data: &#39; + JSON.stringify(snapshot()) + &#39;\\n\\n&#39;);</span></span>
<span class="line"><span>    browsers.add(res);</span></span>
<span class="line"><span>    req.on(&#39;close&#39;, () =&gt; browsers.delete(res));</span></span>
<span class="line"><span>  } else {</span></span>
<span class="line"><span>    sendError(404, &#39;Not found.&#39;, res);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>});</span></span>
<span class="line"><span></span></span>
<span class="line"><span>// Send at most two updates per second, regardless of the WebSocket message rate.</span></span>
<span class="line"><span>const broadcast = setInterval(() =&gt; {</span></span>
<span class="line"><span>  if (!browsers.size) return;</span></span>
<span class="line"><span>  const message = &#39;data: &#39; + JSON.stringify(snapshot()) + &#39;\\n\\n&#39;;</span></span>
<span class="line"><span>  for (const browser of browsers) {</span></span>
<span class="line"><span>    if (!browser.writableNeedDrain) browser.write(message);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>}, 500);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>function shutdown() {</span></span>
<span class="line"><span>  if (stopped) return;</span></span>
<span class="line"><span>  stopped = true;</span></span>
<span class="line"><span>  clearInterval(broadcast);</span></span>
<span class="line"><span>  ws.closeAll();</span></span>
<span class="line"><span>  for (const browser of browsers) browser.end();</span></span>
<span class="line"><span>  browsers.clear();</span></span>
<span class="line"><span>  server.close();</span></span>
<span class="line"><span>  server.closeIdleConnections();</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>process.once(&#39;SIGINT&#39;, shutdown);</span></span>
<span class="line"><span>process.once(&#39;SIGTERM&#39;, shutdown);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>async function main() {</span></span>
<span class="line"><span>  if (!Number.isInteger(port) || port &lt; 1 || port &gt; 65535) {</span></span>
<span class="line"><span>    throw new Error(&#39;PORT must be an integer between 1 and 65535.&#39;);</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  const names = process.argv.slice(2);</span></span>
<span class="line"><span>  if (!names.length) names.push(&#39;BTC&#39;, &#39;HYPE/USDC&#39;);</span></span>
<span class="line"><span>  if (names.length &gt; 10) throw new Error(&#39;Pass at most 10 markets.&#39;);</span></span>
<span class="line"><span></span></span>
<span class="line"><span>  /** @type {import(&#39;@siebly/hyperliquid-api&#39;).WebsocketSubscription[]} */</span></span>
<span class="line"><span>  const subscriptions = [];</span></span>
<span class="line"><span>  for (const name of names) {</span></span>
<span class="line"><span>    const coin = await rest.nameToCoin(name);</span></span>
<span class="line"><span>    if (markets.has(coin)) continue;</span></span>
<span class="line"><span>    /** @type {LiveMarket} */</span></span>
<span class="line"><span>    const market = {</span></span>
<span class="line"><span>      name,</span></span>
<span class="line"><span>      coin,</span></span>
<span class="line"><span>      markPrice: null,</span></span>
<span class="line"><span>      midPrice: null,</span></span>
<span class="line"><span>      bids: [],</span></span>
<span class="line"><span>      asks: [],</span></span>
<span class="line"><span>      trades: [],</span></span>
<span class="line"><span>      updatedAt: null,</span></span>
<span class="line"><span>    };</span></span>
<span class="line"><span>    const book = await rest.getOrderBook({ coin });</span></span>
<span class="line"><span>    if (book) {</span></span>
<span class="line"><span>      market.bids = book.levels[0].slice(0, 10);</span></span>
<span class="line"><span>      market.asks = book.levels[1].slice(0, 10);</span></span>
<span class="line"><span>    }</span></span>
<span class="line"><span>    market.trades = (await rest.getRecentTrades({ coin }))</span></span>
<span class="line"><span>      .sort((a, b) =&gt; b.time - a.time)</span></span>
<span class="line"><span>      .slice(0, 20);</span></span>
<span class="line"><span>    markets.set(coin, market);</span></span>
<span class="line"><span>    subscriptions.push(</span></span>
<span class="line"><span>      { type: &#39;activeAssetCtx&#39;, coin },</span></span>
<span class="line"><span>      { type: &#39;l2Book&#39;, coin },</span></span>
<span class="line"><span>      { type: &#39;trades&#39;, coin },</span></span>
<span class="line"><span>    );</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  if (stopped) return;</span></span>
<span class="line"><span>  await ws.subscribe(subscriptions);</span></span>
<span class="line"><span>  if (stopped) {</span></span>
<span class="line"><span>    ws.closeAll();</span></span>
<span class="line"><span>    return;</span></span>
<span class="line"><span>  }</span></span>
<span class="line"><span>  server.on(&#39;error&#39;, (error) =&gt; {</span></span>
<span class="line"><span>    console.error(error.message);</span></span>
<span class="line"><span>    process.exitCode = 1;</span></span>
<span class="line"><span>    shutdown();</span></span>
<span class="line"><span>  });</span></span>
<span class="line"><span>  server.listen(port, &#39;127.0.0.1&#39;, () =&gt; {</span></span>
<span class="line"><span>    console.log(&#39;Open http://127.0.0.1:&#39; + port + &#39;/&#39;);</span></span>
<span class="line"><span>  });</span></span>
<span class="line"><span>}</span></span>
<span class="line"><span></span></span>
<span class="line"><span>main().catch((error) =&gt; {</span></span>
<span class="line"><span>  console.error(error instanceof Error ? error.message : String(error));</span></span>
<span class="line"><span>  process.exitCode = 1;</span></span>
<span class="line"><span>  shutdown();</span></span>
<span class="line"><span>});</span></span></code></pre></div><p>Run it with default markets or pass your own:</p><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> dashboard.mjs</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> dashboard.mjs</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> BTC</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> HYPE/USDC</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> xyz:XYZ100</span></span></code></pre></div><p>Open <code>http://127.0.0.1:3000/</code> and choose a market from the list. The server also provides:</p><table tabindex="0"><thead><tr><th>Path</th><th>Response</th></tr></thead><tbody><tr><td><code>/api/markets</code></td><td>Current data for all subscribed markets as JSON</td></tr><tr><td><code>/events</code></td><td>A stream of the same data, sent twice per second</td></tr></tbody></table><p>The dashboard accepts up to 10 markets. It resolves readable Spot names with <code>nameToCoin()</code> before subscribing, because stream subscriptions do not resolve those aliases. Set <code>PORT</code> to use another port, and press Ctrl+C to close the browser connections and WebSockets.</p><p>Browsers receive only the public market data. The server listens on <code>127.0.0.1</code>, so other computers cannot connect to it. To build a frontend that calls Hyperliquid directly, follow the <a href="/docs/hyperliquid/environments/vite.html">Vite guide</a> or <a href="/docs/hyperliquid/environments/react.html">React guide</a>. Direct browser requests depend on Hyperliquid&#39;s CORS policy.</p><h2 id="commonjs" tabindex="-1">Use the SDK from CommonJS <a class="header-anchor" href="#commonjs" aria-label="Permalink to &quot;Use the SDK from CommonJS {#commonjs}&quot;">​</a></h2><p>Existing CommonJS projects can load the same package with <code>require()</code>. Save this as <code>order-book.cjs</code>:</p><div class="language-js vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">js</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">const</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">WebsocketAPIClient</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> require</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;@siebly/hyperliquid-api&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">);</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">async</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> function</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> main</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">() {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">  const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> client</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> new</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> WebsocketAPIClient</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  client.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">on</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;exception&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, (</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">event</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=&gt;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">error</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;WebSocket error on&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">, event.wsKey);</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  });</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">  try</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> coin</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> await</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> client.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">nameToCoin</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">&#39;HYPE/USDC&#39;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">);</span></span>
<span class="line"><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">    const</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> book</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> =</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> await</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> client.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">getOrderBook</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({ coin });</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">log</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">({</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      coin,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      bestBid: book?.levels[</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">][</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">]?.px </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">??</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> null</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">      bestAsk: book?.levels[</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">][</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">0</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">]?.px </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">??</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> null</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">,</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    });</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  } </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">finally</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">    client.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">close</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">();</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  }</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">main</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">().</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">catch</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">((</span><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">error</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">) </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=&gt;</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> {</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  console.</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">error</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(error </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">instanceof</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> Error</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;"> ?</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> error.message </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">:</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> String</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">(error));</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">  process.exitCode </span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> 1</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">;</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">});</span></span></code></pre></div><p>Run <code>node order-book.cjs</code>. This example sends an awaitable request over a WebSocket and closes the connection afterwards. See <a href="/docs/hyperliquid/guides/websocket-api.html">WebSocket API requests</a> for more.</p><h2 id="type-checking" tabindex="-1">Check JavaScript files without converting to TypeScript <a class="header-anchor" href="#type-checking" aria-label="Permalink to &quot;Check JavaScript files without converting to TypeScript {#type-checking}&quot;">​</a></h2><p>The three main programs start with <code>// @ts-check</code>. Editors that support TypeScript use the SDK&#39;s included type definitions to check these files. The <code>@typedef</code> and <code>@param</code> comments describe objects and function arguments; Node.js ignores them when running the program.</p><p>To check the files from the terminal, install TypeScript and the Node.js type definitions as development dependencies:</p><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npm</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> install</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --save-dev</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> typescript</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> @types/node</span></span>
<span class="line"><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;">npx</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> tsc</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --noEmit</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --allowJs</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --checkJs</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --strict</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --skipLibCheck</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --module</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> nodenext</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --target</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> es2022</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> --types</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> markets.mjs</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> account.mjs</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> dashboard.mjs</span></span></code></pre></div><h2 id="troubleshooting" tabindex="-1">Switch to Testnet and fix common errors <a class="header-anchor" href="#troubleshooting" aria-label="Permalink to &quot;Switch to Testnet and fix common errors {#troubleshooting}&quot;">​</a></h2><p>Set <code>HYPERLIQUID_TESTNET=true</code> to run these programs against <a href="/docs/hyperliquid/guides/testing-environments.html#testnet">Hyperliquid Testnet</a>:</p><div class="language-sh vp-adaptive-theme"><button title="Copy Code" class="copy"></button><span class="lang">sh</span><pre class="shiki shiki-themes github-light github-dark vp-code" tabindex="0"><code><span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">HYPERLIQUID_TESTNET</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">true</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> HYPERLIQUID_DEX</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">main</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> markets.mjs</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> BTC</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">HYPERLIQUID_TESTNET</span><span style="--shiki-light:#D73A49;--shiki-dark:#F97583;">=</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;">true</span><span style="--shiki-light:#6F42C1;--shiki-dark:#B392F0;"> node</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> dashboard.mjs</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> BTC</span></span></code></pre></div><p>By default, <code>markets.mjs</code> queries every perpetual DEX. Testnet lists hundreds of HIP-3 DEXs, so set <code>HYPERLIQUID_DEX=main</code> or a DEX name such as <code>HYPERLIQUID_DEX=xyz</code> to read only that DEX. The same option works on Mainnet. When it is set, the export contains only perpetual markets from that DEX.</p><table tabindex="0"><thead><tr><th>Error</th><th>Fix</th></tr></thead><tbody><tr><td><code>Cannot use import statement outside a module</code></td><td>Save the file with the <code>.mjs</code> extension or set <code>&quot;type&quot;: &quot;module&quot;</code> in <code>package.json</code>.</td></tr><tr><td><code>ERR_MODULE_NOT_FOUND</code></td><td>Install <code>@siebly/hyperliquid-api</code> in the project and run the program from that project.</td></tr><tr><td><code>EADDRINUSE</code></td><td>Stop the other server on that port or start the dashboard with <code>PORT=3001 node dashboard.mjs</code>.</td></tr><tr><td>No Hyperliquid account was found</td><td>Check the public address and make sure it belongs to the selected network.</td></tr><tr><td>HTTP 429 or a timeout</td><td>Reduce concurrent requests and avoid polling. Use the dashboard&#39;s WebSocket data for live updates.</td></tr></tbody></table><p>See <a href="/docs/hyperliquid/guides/troubleshooting.html">troubleshooting</a> for other SDK errors.</p><h2 id="other-exchanges" tabindex="-1">Add other exchanges to a JavaScript application <a class="header-anchor" href="#other-exchanges" aria-label="Permalink to &quot;Add other exchanges to a JavaScript application {#other-exchanges}&quot;">​</a></h2><p><a href="https://siebly.io/" target="_blank" rel="noreferrer">Siebly</a> publishes JavaScript and TypeScript SDKs for 10 crypto exchanges:</p><table tabindex="0"><thead><tr><th>Exchange</th><th>npm package</th><th>API guide</th></tr></thead><tbody><tr><td>Hyperliquid</td><td><code>@siebly/hyperliquid-api</code></td><td><a href="https://docs.siebly.com/hyperliquid/guides/hyperliquid-api-nodejs.html" target="_blank" rel="noreferrer">Hyperliquid API</a></td></tr><tr><td>Binance</td><td><code>binance</code></td><td><a href="https://docs.siebly.com/binance/guides/binance-api-nodejs.html" target="_blank" rel="noreferrer">Binance API</a></td></tr><tr><td>Bybit</td><td><code>bybit-api</code></td><td><a href="https://docs.siebly.com/bybit/guides/bybit-api-nodejs.html" target="_blank" rel="noreferrer">Bybit API</a></td></tr><tr><td>OKX</td><td><code>okx-api</code></td><td><a href="https://docs.siebly.com/okx/guides/okx-api-nodejs.html" target="_blank" rel="noreferrer">OKX API</a></td></tr><tr><td>Bitget</td><td><code>bitget-api</code></td><td><a href="https://docs.siebly.com/bitget/guides/bitget-api-nodejs.html" target="_blank" rel="noreferrer">Bitget API</a></td></tr><tr><td>KuCoin</td><td><code>kucoin-api</code></td><td><a href="https://docs.siebly.com/kucoin/guides/kucoin-api-nodejs.html" target="_blank" rel="noreferrer">KuCoin API</a></td></tr><tr><td>Gate.io</td><td><code>gateio-api</code></td><td><a href="https://docs.siebly.com/gateio/guides/gateio-api-nodejs.html" target="_blank" rel="noreferrer">Gate.io API</a></td></tr><tr><td>Coinbase</td><td><code>coinbase-api</code></td><td><a href="https://docs.siebly.com/coinbase/guides/coinbase-api-nodejs.html" target="_blank" rel="noreferrer">Coinbase API</a></td></tr><tr><td>Kraken</td><td><code>@siebly/kraken-api</code></td><td><a href="https://docs.siebly.com/kraken/guides/kraken-api-nodejs.html" target="_blank" rel="noreferrer">Kraken API</a></td></tr><tr><td>HTX</td><td><code>@siebly/htx-api</code></td><td><a href="https://docs.siebly.com/htx/guides/htx-api-nodejs.html" target="_blank" rel="noreferrer">HTX API</a></td></tr></tbody></table><ul><li><a href="/docs/hyperliquid/">Hyperliquid API SDK overview</a></li><li><a href="/docs/hyperliquid/reference.html">Hyperliquid API reference</a></li><li><a href="/docs/hyperliquid/guides/crypto-websocket-api.html">Stream crypto prices from 10 exchanges</a></li><li><a href="https://siebly.com/sdk/hyperliquid/" target="_blank" rel="noreferrer">Hyperliquid SDK overview on Siebly.com</a></li><li><a href="https://siebly.io/sdk/hyperliquid/javascript/tutorial" target="_blank" rel="noreferrer">Hyperliquid JavaScript tutorial on Siebly.io</a></li></ul><h2 id="frequently-asked-questions" tabindex="-1">Frequently asked questions <a class="header-anchor" href="#frequently-asked-questions" aria-label="Permalink to &quot;Frequently asked questions&quot;">​</a></h2><h3 id="can-i-use-the-hyperliquid-javascript-sdk-without-typescript" tabindex="-1">Can I use the Hyperliquid JavaScript SDK without TypeScript? <a class="header-anchor" href="#can-i-use-the-hyperliquid-javascript-sdk-without-typescript" aria-label="Permalink to &quot;Can I use the Hyperliquid JavaScript SDK without TypeScript?&quot;">​</a></h3><p>Yes. Install @siebly/hyperliquid-api and save your program as an .mjs file or, for CommonJS, a .cjs file. Run it directly with Node.js.</p><h3 id="do-these-hyperliquid-javascript-examples-need-a-wallet" tabindex="-1">Do these Hyperliquid JavaScript examples need a wallet? <a class="header-anchor" href="#do-these-hyperliquid-javascript-examples-need-a-wallet" aria-label="Permalink to &quot;Do these Hyperliquid JavaScript examples need a wallet?&quot;">​</a></h3><p>No. Market data is public. The account report needs only a public account address. An approved API wallet is required for placing or cancelling orders.</p><h3 id="can-the-hyperliquid-javascript-sdk-run-in-a-browser" tabindex="-1">Can the Hyperliquid JavaScript SDK run in a browser? <a class="header-anchor" href="#can-the-hyperliquid-javascript-sdk-run-in-a-browser" aria-label="Permalink to &quot;Can the Hyperliquid JavaScript SDK run in a browser?&quot;">​</a></h3><p>Yes. Public REST requests and public WebSocket subscriptions work in browser apps bundled with Vite or React. Keep signing keys on a server.</p><h3 id="how-do-i-switch-these-javascript-examples-to-hyperliquid-testnet" tabindex="-1">How do I switch these JavaScript examples to Hyperliquid Testnet? <a class="header-anchor" href="#how-do-i-switch-these-javascript-examples-to-hyperliquid-testnet" aria-label="Permalink to &quot;How do I switch these JavaScript examples to Hyperliquid Testnet?&quot;">​</a></h3><p>Set HYPERLIQUID_TESTNET=true before running the market export, account report or dashboard. Use a Testnet account address for Testnet account queries.</p><h3 id="how-do-i-stream-hyperliquid-prices-in-plain-javascript" tabindex="-1">How do I stream Hyperliquid prices in plain JavaScript? <a class="header-anchor" href="#how-do-i-stream-hyperliquid-prices-in-plain-javascript" aria-label="Permalink to &quot;How do I stream Hyperliquid prices in plain JavaScript?&quot;">​</a></h3><p>Import <code>WebsocketClient</code> from <code>@siebly/hyperliquid-api</code>, add a <code>message</code> listener and call <code>subscribe({ type: &#39;allMids&#39; })</code>. In CommonJS, load the client with <code>require(&#39;@siebly/hyperliquid-api&#39;)</code>. Call <code>closeAll()</code> before exiting a long-running process. See the <a href="/docs/hyperliquid/guides/websockets.html">Hyperliquid WebSocket guide</a>.</p><h3 id="can-i-use-the-hyperliquid-javascript-sdk-in-react-or-next-js" tabindex="-1">Can I use the Hyperliquid JavaScript SDK in React or Next.js? <a class="header-anchor" href="#can-i-use-the-hyperliquid-javascript-sdk-in-react-or-next-js" aria-label="Permalink to &quot;Can I use the Hyperliquid JavaScript SDK in React or Next.js?&quot;">​</a></h3><p>Yes. Use <a href="/docs/hyperliquid/environments/react.html">React</a> or <a href="/docs/hyperliquid/environments/vite.html">Vite</a> for public browser data. In <a href="/docs/hyperliquid/environments/next.html">Next.js</a>, keep any API wallet operations in server-side code. Browser requests still depend on Hyperliquid CORS policy; the dashboard server on this page avoids that dependency by sending its own data to the browser.</p><h3 id="how-do-i-place-hyperliquid-orders-from-javascript" tabindex="-1">How do I place Hyperliquid orders from JavaScript? <a class="header-anchor" href="#how-do-i-place-hyperliquid-orders-from-javascript" aria-label="Permalink to &quot;How do I place Hyperliquid orders from JavaScript?&quot;">​</a></h3><p>Create a <code>RestClient</code> with the approved API wallet <code>privateKey</code> and the main <code>accountAddress</code>, then call <code>submitLimitOrder()</code> with the coin, side, price and size. Prices and sizes are decimal strings. Follow the <a href="/docs/hyperliquid/getting-started.html#place-a-testnet-order">JavaScript Testnet order example</a> first. Use a dedicated API wallet with minimum permissions and strict IP whitelists on your server infrastructure wherever supported. See <a href="/docs/hyperliquid/guides/hyperliquid-nextjs.html">Hyperliquid API in Next.js and React</a> to build a Next.js application with server routes and live React updates.</p><p>To read Hyperliquid market data with checked TypeScript types, use the <a href="https://docs.siebly.com/hyperliquid/#hyperliquid-monitor" target="_blank" rel="noreferrer">Hyperliquid TypeScript SDK monitor</a>.</p>`,63)])])}const u=n(i,[["render",t]]);export{k as __pageData,u as default};
