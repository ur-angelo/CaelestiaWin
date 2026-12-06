(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const stage = $('#see');
  const dash = $('#dash');
  const cur = $('#dcur');
  if (!stage || !dash)
    return;
  const NS = 'http://www.w3.org/2000/svg';
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cookie = (cx, cy, R, a, n) => {
    let d = '';
    for (let i = 0; i <= 120; i++) {
      const t = i / 120 * Math.PI * 2;
      const r = R + a * Math.cos(n * t);
      d += (i ? 'L' : 'M') + (cx + r * Math.cos(t)).toFixed(2) + ' ' + (cy + r * Math.sin(t)).toFixed(2);
    }
    return d + 'Z';
  };
  (() => {
    const g = $('#cal');
    if (!g)
      return;
    let h = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d, i) => `<div class="wd ${i % 6 ? '' : 'we'}">${d}</div>`).join('');
    for (let i = 0; i < 42; i++) {
      const col = i % 7;
      const n = i + 1;
      const inM = n <= 30;
      const v = inM ? n : n - 30;
      const cls = (inM ? '' : 'o ') + (col % 6 ? '' : 'we ');
      if (inM && n === 8)
        h += `<div class="dy td ${cls}"><svg viewBox="0 0 40 40"><path d="${cookie(20, 20, 16, 2.4, 12)}"/></svg>8</div>`;
      else
        h += `<div class="dy ${cls}">${v}</div>`;
    }
    g.innerHTML = h;
  })();
  (() => {
    const f = [
      ['Today', 'Nov 8', 'fog', '15° / 23°'],
      ['Mon', 'Nov 9', 'cloud', '16° / 26°'],
      ['Tue', 'Nov 10', 'cloud', '19° / 28°'],
      ['Wed', 'Nov 11', 'cloud', '17° / 30°'],
      ['Thu', 'Nov 12', 'cloud', '19° / 29°'],
      ['Fri', 'Nov 13', 'cloud', '18° / 27°'],
      ['Sat', 'Nov 14', 'cloud', '15° / 25°']
    ];
    $('#fc').outerHTML = f.map((d, i) => `<div class="card2 w-d" style="left:${15 + i * 122}px"><b>${d[0]}</b>${d[1]}<svg class="i"><use href="#i-${d[2]}"/></svg><u>${d[3]}</u></div>`).join('');
  })();
  (() => {
    const w = $('#dots');
    if (!w)
      return;
    for (let i = 0; i < 56; i++) {
      const a = i / 56 * Math.PI * 2;
      const x = Math.cos(a) * 112;
      const y = Math.sin(a) * 112;
      const e = document.createElement('i');
      const tf = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      e.style.transform = tf;
      e.style.setProperty('--tf', tf);
      e.style.animationDelay = (-rnd() * 1.6).toFixed(2) + 's';
      w.appendChild(e);
    }
  })();
  (() => {
    const g = $('#graph');
    if (!g)
      return;
    seed = 5;
    const N = 70;
    const dn = [];
    const up = [];
    for (let i = 0; i < N; i++) {
      let v = 6 + rnd() * 5;
      if (i == 9)
        v = 34;
      if (i == 12)
        v = 52;
      if (i == 18)
        v = 62;
      if (i == 19)
        v = 14;
      if (i == 15)
        v = 22;
      if (i == 27)
        v = 12;
      if (i == 44)
        v = 16;
      if (i == 58)
        v = 18;
      if (i == 50)
        v = 14;
      dn.push(v);
      up.push(2 + rnd() * 6);
    }
    const poly = (a, fill, op) => {
      const p = a.map((v, i) => `${(i / (N - 1) * 358).toFixed(1)},${(78 - v).toFixed(1)}`).join(' ');
      return `<polygon points="0,78 ${p} 358,78" fill="${fill}" opacity="${op}"/><polyline points="${p}" fill="none" stroke="${fill}" stroke-width="1.4" vector-effect="non-scaling-stroke"/>`;
    };
    g.innerHTML = poly(dn, 'var(--t)', .38) + poly(up, 'var(--p)', .3);
  })();
  const wave = $('#wave');
  const t0 = $('#t0');
  let sec = 22;
  function drawWave() {
    if (!wave)
      return;
    const p = sec / 25 * 320;
    let d = '';
    for (let x = 0; x <= 320; x += 2)
      d += (x ? 'L' : 'M') + x + ' ' + (9 + 3 * Math.sin(x / 5)).toFixed(2);
    wave.innerHTML = `<defs><clipPath id="wc"><rect width="${p}" height="18"/></clipPath></defs><path d="${d}" fill="none" stroke="var(--p)" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke" clip-path="url(#wc)"/><path d="M${p + 3} 9H320" stroke="var(--ln)" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/><rect x="${p - 1}" y="1" width="3.5" height="16" rx="1.7" fill="var(--p)"/>`;
    t0.textContent = '0:' + String(sec).padStart(2, '0');
  }
  drawWave();
  const hw = $$('#p-perf .hw');
  const set = (card, v, max) => {
    card.querySelector('.dm span').textContent = v.toFixed(1) + '%';
    card.querySelector('.ar').setAttribute('stroke-dasharray', (v * .5).toFixed(1) + ' 100');
  };
  setInterval(() => {
    if (!running)
      return;
    sec = sec >= 24 ? 1 : sec + 1;
    drawWave();
    if (hw.length) {
      set(hw[0], 8 + Math.random() * 22);
      set(hw[1], 20 + Math.random() * 25);
      hw[0].querySelector('.bar s').style.width = (18 + Math.random() * 14) + '%';
    }
  }, 1000);
  function fit() {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--k', (r.width < 600 ? Math.min(r.width * .96 / 1040, (r.height - 30) / 618) : Math.min(r.width * .56 / 870, (r.height - 40) / 618)).toFixed(4));
  }
  new ResizeObserver(fit).observe(stage);
  fit();
  const tabs = $$('.d-tab');
  const panes = $$('.d-pane');
  function setTab(t) {
    dash.dataset.tab = t;
    tabs.forEach(b => {
      b.classList.toggle('on', b.dataset.t === t);
      b.classList.remove('hov');
    });
    panes.forEach(p => p.classList.toggle('on', p.id === 'p-' + t));
  }
  function moveTo(x, y) {
    cur.style.left = (x - 4) + 'px';
    cur.style.top = (y - 2) + 'px';
  }
  const rel = el => {
    const a = el.getBoundingClientRect();
    const b = stage.getBoundingClientRect();
    return [a.left - b.left + a.width / 2, a.top - b.top + a.height * .6];
  };
  async function goTab(t) {
    const b = tabs.find(x => x.dataset.t === t);
    moveTo(...rel(b));
    await wait(780);
    moveTo(...rel(b));
    b.classList.add('hov');
    await wait(260);
    cur.classList.add('ck');
    await wait(130);
    cur.classList.remove('ck');
    setTab(t);
    await wait(2100);
  }
  let running = false;
  let vis = true;
  async function untilVisible() {
    while (!vis)
      await wait(300);
  }
  async function cycle() {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    dash.classList.remove('open');
    setTab('dash');
    cur.classList.remove('on');
    cur.style.transition = 'none';
    moveTo(W * .5, H * .72);
    void cur.offsetWidth;
    cur.style.transition = '';
    await wait(900);
    await untilVisible();
    running = true;
    cur.classList.add('on');
    moveTo(W * .5, 3);
    await wait(900);
    dash.classList.add('open');
    await wait(2300);
    for (const t of ['media', 'perf', 'weather', 'dash']) {
      await untilVisible();
      await goTab(t);
    }
    moveTo(W * .5, H * .72);
    await wait(700);
    dash.classList.remove('open');
    await wait(900);
    cur.classList.remove('on');
    running = false;
    await wait(900);
  }
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    dash.classList.add('open');
    dash.style.transition = 'none';
  }
  else {
    new IntersectionObserver(e => {
      vis = e[0].isIntersecting;
    }, { threshold: .15 }).observe(stage);
    (async () => {
      for (;;)
        await cycle();
    })();
  }
  tabs.forEach(b => b.addEventListener('click', () => setTab(b.dataset.t)));
})();
