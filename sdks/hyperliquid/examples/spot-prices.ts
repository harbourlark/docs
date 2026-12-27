import { RestClient } from '@siebly/hyperliquid-api';

async function main() {
  const client = new RestClient();

  // Spot metadata lists every Spot pair. Most pair names are identifiers
  // such as "@107", so map the token indexes to readable token names.
  const [meta, contexts] = await client.getSpotAssetContexts();
  const tokenNames = new Map(meta.tokens.map((token) => [token.index, token.name]));

  // Contexts are not in the same order as universe. Match them by coin name.
  const contextByCoin = new Map(contexts.map((context) => [context.coin, context]));

  for (const pair of meta.universe) {
    const [base, quote] = pair.tokens;
    const context = contextByCoin.get(pair.name);
    console.log(
      `${tokenNames.get(base)}/${tokenNames.get(quote)}`,
      pair.name,
      'mid:',
      context?.midPx ?? null,
    );
  }

  // Readable Spot aliases resolve to the coin name used by the API.
  const coin = await client.nameToCoin('HYPE/USDC');
  const book = await client.getOrderBook({ coin: 'HYPE/USDC' });
  console.log(coin, 'best bid:', book?.levels[0][0] ?? null);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
