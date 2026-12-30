/**
 * tsdown preset for dsh-visualize: an ESM node half with declarations plus a
 * browser half (lib/client.js) wrapped for the harness client-plugin loader.
 * All @deepseek-ai packages are type-only imports (erased at build); the node
 * half keeps schemastery unbundled because the Loader validates the plugin's
 * `Config` schema and must see its own schemastery instance; the browser half
 * keeps the platform module table external (React, Cordis, loader seeds) and
 * bundles everything else inline.
 */
import { readFileSync } from 'node:fs'
import type { UserConfig } from 'tsdown'

/**
 * Module id the browser bundle registers under.
 *
 * The host resolves a profile's client entries by the **package name** it was
 * installed as, so this must be read from package.json rather than written out:
 * a hard-coded id is correct exactly until the package is renamed, and then it
 * fails at runtime with "loaded without registering", long after the build
 * looked fine.
 */
const PLUGIN_ID: string = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
).name

/** Module specifiers the dsh web shell shares into its frozen module table. */
const PLATFORM_MODULES = [
  'react', 'react/jsx-runtime', 'react-dom', 'react-dom/client', '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-ui-slots',
  '@deepseek-ai/dsh-client-web-react',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-attachment',
  '@deepseek-ai/dsh-client-schema-form',
] as const

/** Externals resolved from the loader module table. */
const CLIENT_EXTERNALS: readonly string[] = [...PLATFORM_MODULES, '@deepseek-ai/dsh-client-runtime/client']

// Keep the renderer as script text for the sandbox. The node build imports
// the shell's resource allowlist and tree-shakes the unused renderer.
const frameSource = {
  name: 'katex-frame-source',
  load(id: string) {
    if (id.endsWith('katex.min.js?raw')) {
      return { code: readFileSync(id.slice(0, -4), 'utf8'), moduleType: 'text' as const }
    }
  },
}

export default [
  {
    plugins: [frameSource],
    entry: { index: 'src/index.ts' },
    outDir: 'lib',
    format: ['esm'],
    platform: 'node',
    target: 'es2024',
    fixedExtension: false,
    dts: true,
    clean: true,
    deps: {
      // schemastery stays unbundled because the Loader validates the plugin's
      // `Config` schema and must see its own schemastery instance; cordis is
      // type-only in this bundle.
      neverBundle: ['@deepseek-ai/schemastery', '@deepseek-ai/cordis'],
    },
  },
  {
    // Browser bundle: lib/client.js, served by the harness at /plugins/<id>/client.js.
    entry: { client: 'src/client/index.tsx' },
    outDir: 'lib',
    format: 'cjs',
    platform: 'browser',
    dts: false,
    clean: false,
    deps: { neverBundle: [...CLIENT_EXTERNALS] },
    plugins: [frameSource],
    define: {
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV ?? 'production'),
    },
    outputOptions: {
      entryFileNames: 'client.js',
      banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(PLUGIN_ID)}, factory: (require) => {`,
      footer: `return module.exports; } });`,
      intro: 'var module = { exports: {} }; var exports = module.exports;',
    },
  },
] satisfies UserConfig[]
