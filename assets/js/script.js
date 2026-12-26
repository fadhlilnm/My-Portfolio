'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, parent, text) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (text != null) n.textContent = text;
  if (parent) parent.append(n);
  return n;
};

/* ---- language: English lives in the HTML, Indonesian beside it in data-id ---- */
let lang = 'en';
const UI = {
  en: { title: document.title, x: 'Income →', y: 'Storage need →', ready: 'Ungrouped', step: n => `Pass ${n}`, done: n => `Settled after ${n} passes`,
        train: 'Training 98.4%', val: 'Validation 93.1%', epoch: 'Epoch', copied: 'Copied', failed: 'Copy failed, select the address' },
  id: { title: 'Fadhlil Naufal Mahardian, Product Development', x: 'Pendapatan →', y: 'Kebutuhan penyimpanan →', ready: 'Belum dikelompokkan', step: n => `Putaran ${n}`, done: n => `Stabil setelah ${n} putaran`,
        train: 'Data latih 98,4%', val: 'Validasi 93,1%', epoch: 'Epoch', copied: 'Tersalin', failed: 'Gagal menyalin, pilih alamatnya' }
};
const text = $$('[data-id]').map(n => ({ n, en: n.textContent, id: n.dataset.id }));
const attrs = [['altId', 'alt'], ['ariaId', 'aria-label']].flatMap(([d, a]) =>
  $$(d === 'altId' ? '[data-alt-id]' : '[data-aria-id]').map(n => ({ n, a, en: n.getAttribute(a), id: n.dataset[d] })));

function setLang(next, save) {
  lang = next;
  document.documentElement.lang = next;
  document.title = UI[next].title;
  text.forEach(t => { t.n.textContent = t[next]; });
  attrs.forEach(t => t.n.setAttribute(t.a, t[next]));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === next));
  drawAccuracy();
  labelPlot();
  if (save) try { localStorage.setItem('lang', next); } catch (e) { /* private mode */ }
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

/* ---- accuracy chart: values from ta.py in Sentiment-Analysis-BERT-BiLSTM ---- */
const TRAIN = [.7651, .8831, .9120, .9374, .9540, .9593, .9715, .9766, .9790, .9841];
const VAL = [.8595, .8820, .8985, .9130, .9140, .9275, .9270, .9255, .9170, .9305];
function drawAccuracy() {
  const svg = $('#acc');
  svg.replaceChildren();
  const x = i => 66 + i * 50, y = v => 304 - (v - .75) / .25 * 250;
  [.8, .9, 1].forEach(v => {
    el('line', { x1: 66, x2: 516, y1: y(v), y2: y(v), stroke: '#cbd1da' }, svg);
    el('text', { x: 56, y: y(v) + 5, 'text-anchor': 'end' }, svg, `${v * 100}%`);
  });
  [0, 4, 9].forEach(i => el('text', { x: x(i), y: 340, 'text-anchor': i ? 'middle' : 'start' }, svg, i ? i + 1 : `${UI[lang].epoch} 1`));
  [[VAL, '#2c6a94', UI[lang].val, 48], [TRAIN, '#7c1f2b', UI[lang].train, -30]].forEach(([d, c, label, dy]) => {
    el('polyline', { points: d.map((v, i) => `${x(i)},${y(v)}`).join(' '), fill: 'none', stroke: c, 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
    el('circle', { cx: x(9), cy: y(d[9]), r: 6, fill: c }, svg);
    el('text', { x: 526, y: y(d[9]) + dy, 'text-anchor': 'end', class: 'key', style: `fill:${c}` }, svg, label);
  });
}

/* ---- K-Means on synthetic respondents ---- */
const plot = $('#km-plot'), COLORS = ['#7c1f2b', '#2c6a94', '#c07f12', '#3b7a5c'], IDLE = '#9aa2af';
let seed = 11;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const bell = () => (rnd() + rnd() + rnd() + rnd() - 2) / 2;
const points = [[.2, .24], [.36, .74], [.7, .34], [.82, .8]].flatMap(([cx, cy]) =>
  Array.from({ length: 55 }, () => [cx + bell() * .32, cy + bell() * .32].map(v => Math.min(.98, Math.max(.02, v)))));
const px = v => 34 + v * 516, py = v => 362 - v * 352;
let k = 4, marks = [], timer = 0, started = false, status = ['ready'];

el('path', { d: 'M34 8V364H552', fill: 'none', stroke: '#8a92a0' }, plot);
const axisX = el('text', { x: 552, y: 388, 'text-anchor': 'end' }, plot);
const axisY = el('text', { x: 0, y: 0, transform: 'translate(20 10) rotate(-90)', 'text-anchor': 'end' }, plot);
const dots = points.map(([a, b]) => el('circle', { cx: px(a), cy: py(b), r: 5, fill: IDLE, class: 'p', 'fill-opacity': .8 }, plot));

function say(key, n) {
  status = [key, n];
  const m = UI[lang][key];
  $('#km-status').textContent = typeof m === 'function' ? m(n) : m;
}
function labelPlot() { axisX.textContent = UI[lang].x; axisY.textContent = UI[lang].y; say(...status); }
function reset() {
  clearTimeout(timer);
  marks.forEach(m => m.remove());
  marks = [];
  dots.forEach(d => d.setAttribute('fill', IDLE));
  say('ready');
}
function run() {
  reset();
  started = true;
  const dist = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
  // k-means++ style start: each new centre is the point farthest from the others
  const centres = [points[Math.floor(Math.random() * points.length)]];
  while (centres.length < k) {
    centres.push(points.reduce((best, p) => {
      const d = Math.min(...centres.map(c => dist(p, c)));
      return d > best[1] ? [p, d] : best;
    }, [points[0], -1])[0]);
  }
  marks = centres.map((c, i) => {
    const g = el('g', { class: 'c' }, plot);
    el('circle', { r: 12, fill: '#fff', stroke: COLORS[i], 'stroke-width': 5 }, g);
    return g;
  });
  const place = () => marks.forEach((m, i) => { m.style.transform = `translate(${px(centres[i][0])}px,${py(centres[i][1])}px)`; });
  place();
  let last = [], pass = 0;
  const step = () => {
    const own = points.map(p => centres.reduce((b, c, i) => dist(p, c) < dist(p, centres[b]) ? i : b, 0));
    const settled = own.every((o, i) => o === last[i]);
    if (settled) return say('done', pass);
    pass += 1;
    last = own;
    dots.forEach((d, i) => d.setAttribute('fill', COLORS[own[i]]));
    centres.forEach((c, i) => {
      const mine = points.filter((_, j) => own[j] === i);
      if (mine.length) centres[i] = [0, 1].map(a => mine.reduce((s, p) => s + p[a], 0) / mine.length);
    });
    place();
    if (calm.matches) return step();
    say('step', pass);
    timer = setTimeout(step, 750);
  };
  if (calm.matches) step(); else timer = setTimeout(step, 450);
}
$('#km-run').addEventListener('click', run);
$$('[data-k]').forEach(b => b.addEventListener('click', () => {
  k = +b.dataset.k;
  $$('[data-k]').forEach(o => o.setAttribute('aria-pressed', o === b));
  run();
}));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(e => {
    if (e[0].isIntersecting) { io.disconnect(); if (!started) run(); }
  }, { threshold: .6 });
  io.observe(plot);
}

/* ---- copy email ---- */
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  let ok = true;
  try { await navigator.clipboard.writeText('fadhlilnaufal19@gmail.com'); } catch (err) { ok = false; }
  b.textContent = UI[lang][ok ? 'copied' : 'failed'];
  setTimeout(() => { b.textContent = lang === 'id' ? b.dataset.id : 'Copy address'; }, 2200);
});

/* ---- start ---- */
let first = new URLSearchParams(location.search).get('lang');
try { first = first || localStorage.getItem('lang'); } catch (e) { /* private mode */ }
setLang(first === 'id' ? 'id' : 'en');
