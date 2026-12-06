const R = document.documentElement.style;
const $ = i => document.getElementById(i);
const hs = c => {
  c = c.replace('#', '');
  return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16) / 255);
};
const hx = (r, g, b) => '#' + [r, g, b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
const tv = (h, s, v) => {
  const f = n => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return hx(f(5), f(3), f(1));
};
const fv = c => {
  const [r, g, b] = hs(c);
  const m = Math.max(r, g, b);
  const d = m - Math.min(r, g, b);
  let h = !d ? 0 : m == r ? ((g - b) / d + 6) % 6 : m == g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, m ? d / m : 0, m];
};
const hsl = (h, s, l) => {
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return hx(f(0), f(8), f(4));
};
const lum = c => {
  const [r, g, b] = hs(c);
  return .299 * r + .587 * g + .114 * b;
};
const hue = c => fv(c)[0];
const sat = c => {
  const [r, g, b] = hs(c);
  const m = Math.max(r, g, b);
  const n = Math.min(r, g, b);
  const l = (m + n) / 2;
  return m == n ? 0 : (m - n) / (1 - Math.abs(2 * l - 1));
};

function acc(c, L) {
  const h = hue(c);
  const s = sat(c);
  return {
    m: c,
    on: lum(c) > .55 ? hsl(h, Math.min(s, .5), .12) : hsl(h, Math.min(s, .4), .94),
    ct: L ? hsl(h, s * .8, .86) : hsl(h, s * .55, .28)
  };
}

function paint(p, s, t, bg) {
  const L = lum(bg) > .5;
  const h = hue(bg);
  const sa = sat(bg);
  const l = (Math.max(...hs(bg)) + Math.min(...hs(bg))) / 2;
  const d = L ? -1 : 1;
  const a = acc(p, L);
  R.setProperty('--bg', bg);
  R.setProperty('--c1', hsl(h, sa, l + d * .025));
  R.setProperty('--c2', hsl(h, sa, l + d * .05));
  R.setProperty('--c3', hsl(h, sa, l + d * .08));
  R.setProperty('--tx', hsl(h, Math.min(sa, .25), L ? .1 : .9));
  R.setProperty('--mu', hsl(h, Math.min(sa, .15), L ? .32 : .76));
  R.setProperty('--ln', hsl(h, Math.min(sa, .15), L ? .8 : .3));
  R.setProperty('--p', p);
  R.setProperty('--s', s);
  R.setProperty('--t', t);
  R.setProperty('--onp', a.on);
  R.setProperty('--pc', a.ct);
}
let C = {
  L: 0,
  p: '#ffb0ca',
  s: '#e2bdc7',
  t: '#f0bc95',
  bg: '#191114'
};
let K = ['p', 's', 't', 'bg'];
let N = ['Primary', 'Secondary', 'Tertiary', 'Background'];
let cur = 0;
const O = { ...C };

function show() {
  paint(C.p, C.s, C.t, C.bg);
  $('sl').innerHTML = K.map((k, i) => `<div class="sl ${i == cur ? 'on' : ''}" data-i="${i}"><i style="background:${C[k]}"></i>${N[i]}</div>`).join('');
  const [h, s, v] = fv(C[K[cur]]);
  $('h').value = h;
  $('sa').value = s * 100;
  $('v').value = v * 100;
  $('hx').value = C[K[cur]];
  $('md').classList.toggle('on', !C.L);
  $('ml').classList.toggle('on', !!C.L);
}

function set(c) {
  C[K[cur]] = c;
  show();
}
$('sl').onclick = e => {
  const i = e.target.closest('.sl');
  if (i) {
    cur = +i.dataset.i;
    show();
  }
};
['h', 'sa', 'v'].forEach(i => $(i).oninput = () => {
  document.querySelectorAll('.pc.on').forEach(x => x.dataset.p && x.classList.remove('on'));
  set(tv($('h').value, $('sa').value / 100, $('v').value / 100));
});
$('hx').onchange = e => /^#[0-9a-f]{6}$/i.test(e.target.value) && set(e.target.value.toLowerCase());
const mode = L => {
  C.L = L;
  C.bg = L ? '#faf6f7' : '#191114';
  show();
};
$('md').onclick = () => mode(0);
$('ml').onclick = () => mode(1);
$('rs').onclick = () => {
  C = { ...O };
  show();
};
$('pre').innerHTML = P.map((x, i) => `<button class="pc" data-p="${i}"><u style="background:${x.bg}"><i style="background:${x.p}"></i><i style="background:${x.s}"></i><i style="background:${x.t}"></i></u>${x.n}</button>`).join('');
$('pre').onclick = e => {
  const b = e.target.closest('.pc');
  if (!b)
    return;
  const x = P[b.dataset.p];
  C = {
    L: lum(x.bg) > .5 ? 1 : 0,
    p: x.p,
    s: x.s,
    t: x.t,
    bg: x.bg
  };
  document.querySelectorAll('#pre .pc').forEach(y => y.classList.toggle('on', y == b));
  show();
};
show();
