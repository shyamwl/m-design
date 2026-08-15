// Build mercury-ds: bundle src -> dist/index.js (ESM, React external),
// emit the .d.ts tree with tsc, and stage the stylesheets + fonts the
// design-sync converter consumes (cssEntry / tokensGlob / extraFonts).
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '../..');
const dist = resolve(here, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

// 1. JS bundle — React stays external; the design-sync bundle supplies it from _vendor/.
await build({
  entryPoints: [resolve(here, 'src/index.ts')],
  outfile: resolve(dist, 'index.js'),
  bundle: true,
  format: 'esm',
  target: ['es2020'],
  jsx: 'automatic',
  platform: 'browser',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  logLevel: 'info',
});

// 2. Type declarations — ts-morph reads these to extract <Name>Props.
execFileSync(
  process.execPath,
  [resolve(here, 'node_modules/typescript/lib/tsc.js'), '-p', resolve(here, 'tsconfig.json')],
  { stdio: 'inherit', cwd: here },
);

// 3. Component stylesheet (cfg.cssEntry). Concatenated in cascade order.
const sheets = ['src/styles/base.css', 'src/styles/components.css'];
writeFileSync(
  resolve(dist, 'mercury.css'),
  sheets.map((s) => readFileSync(resolve(here, s), 'utf8')).join('\n'),
);

// 4. Tokens (cfg.tokensGlob) — copied from the repo-root source of truth so the
//    package never carries a drifting second copy.
cpSync(resolve(repoRoot, 'tokens.css'), resolve(dist, 'tokens.css'));
cpSync(resolve(repoRoot, 'tokens.json'), resolve(dist, 'tokens.json'));

// 5. Fonts (cfg.extraFonts) — @font-face css beside the woff2 files it references.
mkdirSync(resolve(dist, 'fonts'), { recursive: true });
cpSync(resolve(here, 'assets/fonts'), resolve(dist, 'fonts'), { recursive: true });
cpSync(resolve(here, 'src/styles/fonts.css'), resolve(dist, 'fonts.css'));

console.log('mercury-ds: dist ready');
