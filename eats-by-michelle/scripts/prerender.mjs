// Renders the app to static HTML so crawlers and link previews see the full page.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('index.html is missing the <!--app-html--> placeholder');
fs.writeFileSync(path.join(dist, 'index.html'), template.replace('<!--app-html-->', render()));

// The old site had separate pages. Send those URLs to the matching section on the new single page.
const oldRoutes = {
  'meal-prep': '/#meal-prep',
  'event-catering': '/#catering',
  'budget-assist': '/#meal-prep',
  book: '/#contact',
  gallery: '/#food',
};
for (const [route, target] of Object.entries(oldRoutes)) {
  const dir = path.join(dist, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    `<!doctype html><html lang="en-CA"><head><meta charset="UTF-8"><title>Eats by Michelle</title>` +
      `<meta name="robots" content="noindex"><link rel="canonical" href="https://eatsbymichelle.com/">` +
      `<meta http-equiv="refresh" content="0; url=${target}"></head>` +
      `<body><a href="${target}">Continue to Eats by Michelle</a></body></html>`,
  );
}

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log('Prerendered dist/index.html and', Object.keys(oldRoutes).length, 'redirect pages.');
