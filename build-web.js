// Membangun folder www/ : HTML + CSS Tailwind (lokal) + Lucide + font, semua offline.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const www = path.join(root, 'www');
const vendor = path.join(www, 'vendor');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(vendor, 'fonts'), { recursive: true });

fs.copyFileSync(path.join(root, 'src/index.html'), path.join(www, 'index.html'));
fs.copyFileSync(path.join(root, 'node_modules/lucide/dist/umd/lucide.min.js'), path.join(vendor, 'lucide.min.js'));

const fonts = {
  'inter-400': '@fontsource/inter/files/inter-latin-400-normal.woff2',
  'inter-500': '@fontsource/inter/files/inter-latin-500-normal.woff2',
  'inter-600': '@fontsource/inter/files/inter-latin-600-normal.woff2',
  'inter-700': '@fontsource/inter/files/inter-latin-700-normal.woff2',
  'inter-800': '@fontsource/inter/files/inter-latin-800-normal.woff2',
  'jb-400': '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
  'jb-500': '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',
  'jb-600': '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-600-normal.woff2',
};
for (const [name, rel] of Object.entries(fonts)) {
  fs.copyFileSync(path.join(root, 'node_modules', rel), path.join(vendor, 'fonts', name + '.woff2'));
}

execSync(
  `npx tailwindcss -c tailwind.config.js -i src/input.css -o www/vendor/app.css --minify`,
  { cwd: root, stdio: 'inherit' }
);
console.log('www/ siap.');
