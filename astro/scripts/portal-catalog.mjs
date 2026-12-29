// Writes src/portal/catalog.gen.json (see src/portal/build-catalog.ts). Runs before dev and build.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
process.chdir(root)
const server = await createServer({
  root, configFile: false, appType: 'custom', logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  resolve: { alias: { '@': fileURLToPath(new URL('../src', import.meta.url)) } },
})
try {
  const { buildPortalCatalog } = await server.ssrLoadModule('/src/portal/build-catalog.ts')
  const out = await buildPortalCatalog()
  writeFileSync(new URL('../src/portal/catalog.gen.json', import.meta.url), JSON.stringify(out))
  console.log(`portal-catalog: ${out.products.length} products, ${out.products.reduce((n, p) => n + p.files.length, 0)} files`)
} finally {
  await server.close()
}
