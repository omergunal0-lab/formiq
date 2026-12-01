// iPhone 13 duvar kağıdı üretici: 1170x2532 PNG
const { chromium } = require('playwright');
const fs = require('fs');

const words = [
  {
    en: 'invest', ipa: '/ɪnˈvest/', okunus: 'in-VEST', tr: 'yatırım yapmak',
    ex: 'I invest in gold.', exTr: 'Altına yatırım yapıyorum.',
    bg: ['#0f3d2e', '#1f7a55'], accent: '#ffd76a',
    svg: `<g fill="none" stroke="#ffd76a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
      <ellipse cx="90" cy="230" rx="55" ry="16"/><path d="M35 230v-22M145 230v-22"/><ellipse cx="90" cy="208" rx="55" ry="16"/>
      <path d="M35 208v-22M145 208v-22"/><ellipse cx="90" cy="186" rx="55" ry="16"/>
      <ellipse cx="200" cy="230" rx="55" ry="16"/><path d="M145 230v-22M255 230v-22"/><ellipse cx="200" cy="208" rx="55" ry="16"/>
      <path d="M145 208v-22M255 208v-22"/><ellipse cx="200" cy="186" rx="55" ry="16"/><path d="M145 186v-22M255 186v-22"/><ellipse cx="200" cy="164" rx="55" ry="16"/>
      <path d="M40 130 L110 80 L160 105 L260 30"/><path d="M215 30 H260 V75"/></g>`
  },
  {
    en: 'save', ipa: '/seɪv/', okunus: 'SEYV', tr: 'biriktirmek, kurtarmak',
    ex: 'I save money every month.', exTr: 'Her ay para biriktiririm.',
    bg: ['#3b2063', '#7a4bc2'], accent: '#ffc2e2',
    svg: `<g fill="none" stroke="#ffc2e2" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
      <path d="M95 60h110M105 60v35c-35 20-45 55-45 90v35c0 20 15 30 35 30h110c20 0 35-10 35-30v-35c0-35-10-70-45-90V60"/>
      <circle cx="150" cy="190" r="32"/><path d="M150 172v36M140 180h20"/>
      <circle cx="150" cy="18" r="14"/><path d="M150 36v14"/></g>`
  },
  {
    en: 'grow', ipa: '/ɡroʊ/', okunus: 'GROV', tr: 'büyümek, yetiştirmek',
    ex: 'Children grow fast.', exTr: 'Çocuklar hızlı büyür.',
    bg: ['#1d4a1a', '#5fa83a'], accent: '#e8ffb0',
    svg: `<g fill="none" stroke="#e8ffb0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
      <path d="M90 200h120l-15 60H105z"/><path d="M150 200V90"/>
      <path d="M150 140c-10-40-50-55-90-50 0 40 40 60 90 50z"/>
      <path d="M150 110c10-45 55-65 100-55-5 45-50 65-100 55z"/></g>`
  },
  {
    en: 'travel', ipa: '/ˈtrævəl/', okunus: 'TRA-vıl', tr: 'seyahat etmek',
    ex: 'We travel in summer.', exTr: 'Yazın seyahat ederiz.',
    bg: ['#0b3a66', '#2f86c9'], accent: '#bfe6ff',
    svg: `<g fill="none" stroke="#bfe6ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
      <rect x="60" y="100" width="180" height="140" rx="22"/><path d="M115 100V70c0-10 8-18 18-18h34c10 0 18 8 18 18v30"/>
      <path d="M110 100v140M190 100v140"/><circle cx="95" cy="258" r="10"/><circle cx="205" cy="258" r="10"/></g>`
  },
  {
    en: 'learn', ipa: '/lɜːrn/', okunus: 'LÖRN', tr: 'öğrenmek',
    ex: 'I learn English every day.', exTr: 'Her gün İngilizce öğreniyorum.',
    bg: ['#5a2a12', '#c2632a'], accent: '#ffe2b8',
    svg: `<g fill="none" stroke="#ffe2b8" stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
      <path d="M150 100c-30-20-70-25-110-20v150c40-5 80 0 110 20 30-20 70-25 110-20V80c-40-5-80 0-110 20z"/>
      <path d="M150 100v150M70 115c20 0 40 4 55 12M70 150c20 0 40 4 55 12M175 127c15-8 35-12 55-12M175 162c15-8 35-12 55-12"/>
      <path d="M150 20l8 22h22l-18 13 7 22-19-14-19 14 7-22-18-13h22z"/></g>`
  }
];

const page = w => `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:390px;height:844px;overflow:hidden;font-family:Inter,sans-serif;color:#fff;
 background:radial-gradient(120% 70% at 50% 85%, ${w.bg[1]} 0%, ${w.bg[0]} 70%);position:relative}
.ill{position:absolute;left:50%;top:300px;transform:translateX(-50%);width:170px;height:170px;opacity:.95}
.card{position:absolute;left:24px;right:24px;top:490px;text-align:center}
.en{font-size:64px;font-weight:800;letter-spacing:-1.5px;line-height:1}
.ipa{margin-top:10px;font-size:16px;opacity:.75}
.ipa b{color:${w.accent};font-weight:700;opacity:1}
.tr{margin-top:14px;font-size:26px;font-weight:600;color:${w.accent}}
.ex{margin-top:22px;padding:12px 16px;border-radius:16px;background:rgba(0,0,0,.22);font-size:16px;line-height:1.45}
.ex i{display:block;opacity:.7;font-size:14px}
</style></head><body>
<svg class="ill" viewBox="0 0 300 280">${w.svg}</svg>
<div class="card">
 <div class="en">${w.en}</div>
 <div class="ipa">${w.ipa} · okunuş: <b>${w.okunus}</b></div>
 <div class="tr">${w.tr}</div>
 <div class="ex">${w.ex}<i>${w.exTr}</i></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
  for (const [i, w] of words.entries()) {
    await p.setContent(page(w));
    await p.screenshot({ path: `${String(i + 1).padStart(2, '0')}_${w.en}.png` });
  }
  await b.close();
})();
