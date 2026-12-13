import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distHtmlPath = path.join(rootDir, 'dist', 'index.html');
const ssrDir = path.join(rootDir, 'dist-ssr');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const PLACEHOLDER = '<!--app-html-->';

async function prerender() {
  const [template, serverModule] = await Promise.all([
    fs.readFile(distHtmlPath, 'utf-8'),
    import(pathToFileURL(ssrEntryPath).href),
  ]);

  if (!template.includes(PLACEHOLDER)) {
    throw new Error(`Missing ${PLACEHOLDER} placeholder in dist/index.html`);
  }

  const appHtml = serverModule.render();
  const renderedHtml = template.replace(PLACEHOLDER, appHtml);

  await fs.writeFile(distHtmlPath, renderedHtml, 'utf-8');
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] Injected ${appHtml.length} bytes of static HTML into dist/index.html`,
  );
}

prerender().catch((error) => {
  console.error('[prerender] Failed:', error);
  process.exit(1);
});
