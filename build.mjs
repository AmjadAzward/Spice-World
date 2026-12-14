import { cpSync, readFileSync, writeFileSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('assets', 'dist/assets', {
  recursive: true,
  filter: path => !/\/(login|register|report|shopa|all|form-validate)\.js$/.test(path)
});

for (const page of ['index', 'about', 'shop', 'contact']) {
  const html = readFileSync(page + '.html', 'utf8')
    .replace(/<a id="login-check"[^>]*>[\s\S]*?<\/a>/g, '')
    .replace(/<script src="assets\/js\/(all|form-validate)\.js"><\/script>/g, '')
    .replace(/<form id="fruitkha-contact">[\s\S]*?<\/form>/,
      '<a class="boxed-btn" href="mailto:spicestoworld@gmail.com">Email Spice World</a>')
    .replace(/<li data-filter=".other">Other<\/li>/, '')
    .replace('src="assets/JSfiles/shop.js"', 'data-catalog="products.json" src="assets/JSfiles/shop.js"');
  writeFileSync('dist/' + page + '.html', html);
}

const products = [
  ['Cinnamon', 'Cin'], ['Pepper', 'Pep'], ['Cloves', 'cloves'],
  ['Nutmeg', 'nutmeg'], ['Maize', 'maize'], ['Cardamom', 'Car'],
  ['Coconut Products', 'coconut', 'Coconut'], ['Betel Nut', 'beetlenut', 'Beetlenut']
].map(([name, image, category = name]) => ({name, category, image: 'assets/img/' + image + '.jpg'}));
writeFileSync('dist/products.json', JSON.stringify(products));
