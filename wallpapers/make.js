// iPhone 13 kelime duvar kağıdı üretici (1170x2532 PNG)
// Kelimeler words.js içinde. Çalıştır: npm install && node make.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const words = require('./words.js');

const ICONS = path.join(__dirname, 'node_modules/lucide-static/icons');
// [koyu, açık, vurgu]
const palettes = [
  ['#0f3d2e', '#1f7a55', '#ffd76a'], ['#3b2063', '#7a4bc2', '#ffc2e2'],
  ['#0b3a66', '#2f86c9', '#bfe6ff'], ['#5a2a12', '#c2632a', '#ffe2b8'],
  ['#1d4a1a', '#5fa83a', '#e8ffb0'], ['#4a0f2a', '#b3366b', '#ffd1e0'],
  ['#102a43', '#3e6a8a', '#ffb86b'], ['#1f1f3a', '#4b4b9e', '#a6f0ff'],
  ['#3d2b00', '#9a7417', '#fff2b0'], ['#063b3b', '#178a85', '#b8fff2'],
];

const icon = (name, color) => fs.readFileSync(path.join(ICONS, name + '.svg'), 'utf8')
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/stroke="currentColor"/, `stroke="${color}"`)
  .replace(/stroke-width="2"/, 'stroke-width="1.6"')
  .replace(/\bwidth="24"/, 'width="170"')
  .replace(/\bheight="24"/, 'height="170"');

const html = ([en, ipa, okunus, tr, ex, exTr, ic], [d, l, a]) => {
  const size = en.length >= 9 ? 50 : en.length >= 7 ? 56 : 64;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:390px;height:844px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
 background:radial-gradient(120% 70% at 50% 85%, ${l} 0%, ${d} 70%)}
.ill{position:absolute;left:0;right:0;top:285px;display:flex;justify-content:center}
.card{position:absolute;left:24px;right:24px;top:490px;text-align:center}
.en{font-size:${size}px;font-weight:800;letter-spacing:-1.5px;line-height:1}
.ipa{margin-top:10px;font-size:16px;opacity:.8}
.ipa b{color:${a};font-weight:700}
.tr{margin-top:14px;font-size:26px;font-weight:600;color:${a}}
.ex{margin-top:22px;padding:12px 16px;border-radius:16px;background:rgba(0,0,0,.22);font-size:17px;line-height:1.45}
.ex i{display:block;opacity:.75;font-size:15px}
</style></head><body>
<div class="ill">${icon(ic, a)}</div>
<div class="card">
 <div class="en">${en}</div>
 <div class="ipa">${ipa} · okunuş: <b>${okunus}</b></div>
 <div class="tr">${tr}</div>
 <div class="ex">${ex}<i>${exTr}</i></div>
</div></body></html>`;
};

(async () => {
  // iPhone 'Fotoğraf Karıştırma' en fazla 50 görsel alır: kelimeleri eşit paketlere böl.
  const out = path.join(__dirname, 'output');
  fs.rmSync(out, { recursive: true, force: true });
  const packSize = Math.ceil(words.length / Math.ceil(words.length / 50));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
  for (const [i, w] of words.entries()) {
    const pack = `paket-${Math.floor(i / packSize) + 1}`;
    fs.mkdirSync(path.join(out, pack), { recursive: true });
    await p.setContent(html(w, palettes[i % palettes.length]));
    await p.screenshot({ path: path.join(out, pack, `${String(i + 1).padStart(3, '0')}_${w[0]}.jpg`), type: 'jpeg', quality: 92 });
  }
  await b.close();
  console.log(words.length + ' duvar kağıdı üretildi →', out);
})();
