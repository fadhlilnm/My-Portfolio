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
  en: { title: document.title, x: 'Income', y: 'Storage need', ready: 'Ungrouped', step: n => `Pass ${n}`, done: n => `Settled after ${n} passes`,
        train: 'Training 98.4%', val: 'Validation 93.1%', epoch: 'Epoch', copied: 'Copied', failed: 'Copy failed, select the address' },
  id: { title: 'Fadhlil Naufal Mahardian, Product Development', x: 'Pendapatan', y: 'Kebutuhan penyimpanan', ready: 'Belum dikelompokkan', step: n => `Putaran ${n}`, done: n => `Stabil setelah ${n} putaran`,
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
  requestAnimationFrame(measure);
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
    el('line', { x1: 66, x2: 516, y1: y(v), y2: y(v), stroke: '#6d2a3b' }, svg);
    el('text', { x: 56, y: y(v) + 5, 'text-anchor': 'end' }, svg, `${v * 100}%`);
  });
  [0, 4, 9].forEach(i => el('text', { x: x(i), y: 340, 'text-anchor': i ? 'middle' : 'start' }, svg, i ? i + 1 : `${UI[lang].epoch} 1`));
  [[VAL, '#ff9cc4', UI[lang].val, 48], [TRAIN, '#ffb700', UI[lang].train, -30]].forEach(([d, c, label, dy]) => {
    el('polyline', { points: d.map((v, i) => `${x(i)},${y(v)}`).join(' '), fill: 'none', stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    el('circle', { cx: x(9), cy: y(d[9]), r: 9, fill: c }, svg);
    el('text', { x: 526, y: y(d[9]) + dy, 'text-anchor': 'end', class: 'key', style: `fill:${c}` }, svg, label);
  });
}

/* ---- K-Means on synthetic respondents ---- */
const plot = $('#km-plot'), COLORS = ['#ffb700', '#ff5226', '#ffffff', '#8d9bff'], IDLE = '#9c5a6d';
let seed = 11;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const bell = () => (rnd() + rnd() + rnd() + rnd() - 2) / 2;
const points = [[.2, .24], [.36, .74], [.7, .34], [.82, .8]].flatMap(([cx, cy]) =>
  Array.from({ length: 55 }, () => [cx + bell() * .32, cy + bell() * .32].map(v => Math.min(.98, Math.max(.02, v)))));
const px = v => 34 + v * 516, py = v => 362 - v * 352;
let k = 4, marks = [], timer = 0, started = false, status = ['ready'];

el('path', { d: 'M34 8V364H552', fill: 'none', stroke: '#9c5a6d', 'stroke-width': 2 }, plot);
const axisX = el('text', { x: 552, y: 388, 'text-anchor': 'end' }, plot);
const axisY = el('text', { x: 0, y: 0, transform: 'translate(20 10) rotate(-90)', 'text-anchor': 'end' }, plot);
const dots = points.map(([a, b]) => el('circle', { cx: px(a), cy: py(b), r: 6, fill: IDLE, class: 'p', 'fill-opacity': .92 }, plot));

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
    el('circle', { r: 15, fill: '#33060f', stroke: COLORS[i], 'stroke-width': 7 }, g);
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
  }, { threshold: .5 });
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

/* ---- hero name: letters widen under the pointer, the word always spans the page ---- */
const word = $('.name'), letters = $$('.name span');
const REST = 108;
let widths = letters.map(() => (calm.matches ? REST : 50)), goal = letters.map(() => REST), busy = false;
function fitName() {
  letters.forEach((l, i) => { l.style.fontVariationSettings = `"wdth" ${widths[i].toFixed(1)}`; });
  word.style.transform = '';
  const box = word.clientWidth, sum = letters.reduce((a, l) => a + l.offsetWidth, 0);
  if (sum) word.style.transform = `scaleX(${box / sum})`;
}
function glide() {
  let moving = false;
  widths = widths.map((w, i) => { const d = goal[i] - w; if (Math.abs(d) > .3) moving = true; return w + d * .12; });
  fitName();
  if (moving) requestAnimationFrame(glide); else busy = false;
}
const wake = () => { if (!busy) { busy = true; requestAnimationFrame(glide); } };

/* ---- hero card: tilts toward the pointer, flips on request ---- */
const card = $('#card'), hero = $('.hero'), flipBtn = $('#flip');
let flipped = false;
function setFlip(next) {
  flipped = next;
  card.classList.add('ease');
  card.style.setProperty('--turn', next ? '180deg' : '0deg');
  $('.front').inert = next;
  $('#back').inert = !next;
  flipBtn.setAttribute('aria-pressed', next);
}
flipBtn.addEventListener('click', () => setFlip(!flipped));
card.addEventListener('transitionend', e => { if (e.target === card) card.classList.remove('ease'); });
if (!calm.matches && matchMedia('(hover:hover)').matches) {
  hero.addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    card.style.setProperty('--ry', `${x * 22}deg`);
    card.style.setProperty('--rx', `${y * -14}deg`);
    goal = letters.map((_, i) => 72 + 78 * Math.exp(-(((i + .5) / letters.length - .5 - x) ** 2) / .03));
    wake();
  });
  hero.addEventListener('pointerleave', () => {
    card.classList.add('ease');
    card.style.setProperty('--ry', '-7deg'); card.style.setProperty('--rx', '0deg');
    goal = letters.map(() => REST); wake();
  });
}
document.fonts.ready.then(() => { if (calm.matches) fitName(); else wake(); });
fitName();
if (!calm.matches) {
  card.style.setProperty('--turn', '-180deg');
  requestAnimationFrame(() => requestAnimationFrame(() => setFlip(false)));
}

/* ---- panels stick once their last line has been read ---- */
const panels = $$('.stack .panel');
function measure() {
  panels.forEach(p => p.style.setProperty('--stick', `${Math.min(0, innerHeight - p.offsetHeight)}px`));
}
addEventListener('resize', () => { measure(); fitName(); });
addEventListener('load', measure);
// a covered panel must come back into view when keyboard focus enters it
function uncover(t) {
  const p = t.closest('.stack .panel');
  if (!p || t !== document.activeElement) return;
  let r = t.getBoundingClientRect();
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  if (hit && p.contains(hit)) return;
  panels.forEach(q => { q.style.position = 'relative'; q.style.top = 'auto'; });
  r = t.getBoundingClientRect();
  // never past the point where this panel sticks, or the next one slides over it
  const y = scrollY + Math.min(r.top - innerHeight / 2, p.getBoundingClientRect().bottom - innerHeight);
  panels.forEach(q => { q.style.position = ''; q.style.top = ''; });
  scrollTo({ top: y, behavior: 'instant' });
}
document.addEventListener('focusin', e => {
  if (e.target.matches(':focus-visible')) { uncover(e.target); setTimeout(uncover, 450, e.target); }
});

/* ---- release line fills, and the menu shows where you are ---- */
if ('IntersectionObserver' in window) {
  const rail = $('.stages');
  if (!calm.matches) {
    rail.style.setProperty('--run', 0);
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { rail.style.setProperty('--run', 1); o.disconnect(); } }, { threshold: .6 }).observe(rail);
  }
}
const stops = ['work', 'code', 'experience', 'contact'].map(id => [id, document.getElementById(id)]);
let tick = false;
function here() {
  tick = false;
  const now = stops.filter(([, n]) => n.getBoundingClientRect().top < innerHeight * .5).pop();
  $$('.pill a').forEach(a => { if (now && a.hash === `#${now[0]}`) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(here); } }, { passive: true });

/* ---- start ---- */
let first = new URLSearchParams(location.search).get('lang');
try { first = first || localStorage.getItem('lang'); } catch (e) { /* private mode */ }
setLang(first === 'id' ? 'id' : 'en');
