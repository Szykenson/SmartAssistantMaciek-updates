// Buduje lokalny, gotowy do uruchomienia interfejs bez kompilacji w czasie startu.
const fs = require('fs');
const path = require('path');
const Babel = require('./vendor/babel.min.js');

const root = __dirname;
const htmlPath = path.join(root, 'index.html');
const sourcePath = path.join(root, 'app.jsx');
const bundlePath = path.join(root, 'app.bundle.js');

let html = fs.readFileSync(htmlPath, 'utf8');
const inlinePattern = /<script type="text\/babel">([\s\S]*?)<\/script>/;
const match = html.match(inlinePattern);

if (match) {
  fs.writeFileSync(sourcePath, match[1].trimStart(), 'utf8');
  html = html.replace(inlinePattern, '<script src="app.bundle.js"></script>');
  fs.writeFileSync(htmlPath, html, 'utf8');
}

if (!fs.existsSync(sourcePath)) {
  throw new Error('Brak app.jsx i kodu JSX w index.html.');
}

const source = fs.readFileSync(sourcePath, 'utf8');
const result = Babel.transform(source, {
  presets: [['react', { runtime: 'classic' }]],
  comments: false,
  compact: true,
  sourceType: 'script',
});

fs.writeFileSync(bundlePath, result.code, 'utf8');
console.log(`Gotowe: app.bundle.js (${result.code.length} bajtów)`);
