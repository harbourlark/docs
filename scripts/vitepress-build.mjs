// Run one VitePress phase per process so the operating system reclaims its memory.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { register } from 'node:module';
import path from 'node:path';

const docs = process.argv[2];
const stage = process.env.DOCS_VITEPRESS_STAGE;
const state = process.env.DOCS_VITEPRESS_STATE;
if (!docs || !state || !['client', 'server', 'render'].includes(stage)) {
  throw new Error('Start this worker through scripts/build.mjs.');
}
const save = (name, value) => writeFileSync(path.join(state, name), JSON.stringify(value));
const load = (name) => JSON.parse(readFileSync(path.join(state, name), 'utf8'));

globalThis.sieblyDocsBuild = {
  stage,
  saveClient(result, hashes) {
    if (!result || !Array.isArray(result.output)) throw new Error('Unexpected VitePress client build output.');
    // HTML rendering needs only this metadata, not the generated JavaScript or CSS.
    const output = result.output.map((item) =>
      item.type === 'asset'
        ? { type: item.type, fileName: item.fileName }
        : {
            type: item.type,
            fileName: item.fileName,
            name: item.name,
            isEntry: item.isEntry,
            facadeModuleId: item.facadeModuleId,
            imports: item.imports,
            dynamicImports: item.dynamicImports,
            moduleIds:
              item.name === 'theme'
                ? item.moduleIds.filter((id) => id.includes('client/theme-default')).slice(0, 1)
                : [],
          },
    );
    save('client.json', { clientResult: { output }, hashes });
  },
  readClientHashes() {
    return load('client.json').hashes;
  },
  saveRenderHashes(hashes) {
    save('hashes.json', hashes);
  },
  restore() {
    return {
      clientResult: load('client.json').clientResult,
      serverResult: null,
      pageToHashMap: Object.assign(Object.create(null), load('hashes.json')),
    };
  },
};

register('./vitepress-loader.mjs', import.meta.url);
const { build } = await import('vitepress');
if (!existsSync(path.join(state, 'patched-' + stage))) {
  throw new Error('Could not prepare the separate VitePress build stages.');
}
await build(path.resolve(docs));
console.log(`VitePress ${stage}: peak memory ${Math.round(process.resourceUsage().maxRSS / 1024)} MB`);
