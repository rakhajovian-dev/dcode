export const TEMPLATES = [
  {
    id: 'bento-grid',
    label: 'Bento Grid UI',
    category: 'Layout',
    description: 'Tata letak kartu modular dengan hover border halus dan responsif.',
    html: `<div class="wrap">
  <header class="top">
    <span class="tag">DCODE TEMPLATE</span>
    <h1>Bento Grid UI</h1>
    <p>Referensi susunan kartu modular untuk portofolio atau landing page.</p>
  </header>

  <main class="grid">
    <article class="box span-2">
      <h2>Live Preview</h2>
      <p>Render HTML, CSS, dan JS di sandbox iframe tanpa server.</p>
      <button class="pill" data-msg="Preview aktif">Cek Status</button>
    </article>
    <article class="box">
      <h3>60fps</h3>
      <p>Transisi berbasis transform & opacity.</p>
    </article>
    <article class="box">
      <h3>Zero Cost</h3>
      <p>Statis di GitHub Pages.</p>
    </article>
    <article class="box span-2 accent">
      <h3>Shareable URL</h3>
      <p id="log">Klik tombol di kartu pertama untuk menguji interaksi.</p>
    </article>
  </main>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  min-height: 100vh;
  font-family: system-ui, -apple-system, sans-serif;
  background: #0f172a;
  color: #f8fafc;
  padding: 32px 18px;
}
.wrap { max-width: 780px; margin: 0 auto; }
.tag { font-size: 11px; letter-spacing: .12em; color: #38bdf8; font-weight: 700; }
h1 { font-size: 2rem; margin: 6px 0; }
.top p { color: #94a3b8; margin-bottom: 24px; }
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
.box {
  background: #1e293b;
  border: 1px solid rgba(148, 163, 184, .2);
  border-radius: 18px;
  padding: 20px;
  transition: transform .2s ease, border-color .2s ease;
}
.box:hover { transform: translateY(-3px); border-color: #3b82f6; }
.span-2 { grid-column: span 2; }
.accent { background: linear-gradient(135deg, #035f8d, #0f172a); }
h2, h3 { margin-bottom: 8px; }
.box p { color: #cbd5e1; font-size: .92rem; line-height: 1.5; }
.pill {
  margin-top: 14px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 0;
  background: #3b82f6;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } .span-2 { grid-column: auto; } }`,
    js: `const btn = document.querySelector('.pill');
const log = document.getElementById('log');
let n = 0;

btn.addEventListener('click', () => {
  n += 1;
  log.textContent = \`\${btn.dataset.msg} — interaksi ke-\${n}.\`;
  console.log('Bento click:', n);
});`,
  },
  {
    id: 'pricing-toggle',
    label: 'Pricing Toggle',
    category: 'UI Component',
    description: 'Switch paket bulanan/tahunan dengan state dan atribut aksesibilitas.',
    html: `<section class="pricing">
  <div class="switch-row">
    <span>Bulanan</span>
    <button id="billingToggle" class="toggle" aria-pressed="false">
      <span class="knob"></span>
    </button>
    <span>Tahunan <em class="save">-20%</em></span>
  </div>

  <div class="cards">
    <div class="plan">
      <h3>Starter</h3>
      <div class="price" data-monthly="0" data-yearly="0">$0</div>
      <p>Untuk latihan HTML/CSS/JS.</p>
    </div>
    <div class="plan featured">
      <h3>Pro</h3>
      <div class="price" data-monthly="12" data-yearly="10">$12</div>
      <p>Untuk snippet & eksperimen rutin.</p>
    </div>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0b1120;
  color: #e2e8f0;
  font-family: system-ui, sans-serif;
  padding: 20px;
}
.pricing { width: min(620px, 100%); text-align: center; }
.switch-row {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 24px;
  font-size: .95rem;
}
.save { font-style: normal; color: #38bdf8; font-weight: 700; }
.toggle {
  width: 52px;
  height: 28px;
  border-radius: 999px;
  border: 0;
  background: #334155;
  padding: 3px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: background .25s ease;
}
.toggle[aria-pressed="true"] { background: #3b82f6; justify-content: flex-end; }
.knob { width: 22px; height: 22px; border-radius: 50%; background: #fff; }
.cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.plan {
  background: #111827;
  border: 1px solid #1f2937;
  border-radius: 16px;
  padding: 24px;
  text-align: left;
}
.featured { border-color: #3b82f6; box-shadow: 0 0 0 1px rgba(59, 130, 246, .35); }
.price { font-size: 2.2rem; font-weight: 800; margin: 10px 0; }
.plan p { color: #94a3b8; font-size: .9rem; }
@media (max-width: 540px) { .cards { grid-template-columns: 1fr; } }`,
    js: `const toggle = document.getElementById('billingToggle');
const prices = document.querySelectorAll('.price');

toggle.addEventListener('click', () => {
  const yearly = toggle.getAttribute('aria-pressed') === 'true';
  const next = !yearly;
  toggle.setAttribute('aria-pressed', String(next));

  prices.forEach((el) => {
    const val = next ? el.dataset.yearly : el.dataset.monthly;
    el.textContent = \`$\${val}\`;
  });
  console.log('Billing mode:', next ? 'yearly' : 'monthly');
});`,
  },
  {
    id: 'css-marquee',
    label: 'CSS Orbit & Marquee',
    category: 'CSS Animation',
    description: 'Animasi orbit dan marquee murni CSS dengan pause saat hover.',
    html: `<div class="stage">
  <div class="orbit">
    <span class="dot"></span>
    <div class="core">CSS</div>
  </div>
  <div class="marquee" aria-label="Daftar teknologi">
    <div class="track">
      <span>HTML5</span><span>CSS Grid</span><span>Flexbox</span><span>Web Components</span>
      <span>HTML5</span><span>CSS Grid</span><span>Flexbox</span><span>Web Components</span>
    </div>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #090d16;
  color: #f8fafc;
  font-family: ui-sans-serif, system-ui, sans-serif;
}
.stage { width: min(640px, 92vw); display: grid; gap: 28px; justify-items: center; }
.orbit {
  position: relative;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 1px dashed rgba(56, 189, 248, .45);
  display: grid;
  place-items: center;
  animation: spin 8s linear infinite;
}
.core {
  animation: spin 8s linear infinite reverse;
  font-weight: 800;
  letter-spacing: .08em;
  color: #38bdf8;
}
.dot {
  position: absolute;
  top: -6px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #3b82f6;
  box-shadow: 0 0 14px #3b82f6;
}
.marquee {
  width: 100%;
  overflow: hidden;
  border-top: 1px solid #1e293b;
  border-bottom: 1px solid #1e293b;
  padding: 12px 0;
}
.track {
  display: flex;
  gap: 28px;
  width: max-content;
  animation: slide 12s linear infinite;
}
.marquee:hover .track { animation-play-state: paused; }
.track span { color: #cbd5e1; font-size: .95rem; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes slide { to { transform: translateX(-50%); } }`,
    js: `console.log('Arahkan kursor ke marquee untuk pause animasi CSS.');`,
  },
  {
    id: 'canvas-wave',
    label: 'Canvas Wave',
    category: 'Canvas',
    description: 'Gelombang HTML5 Canvas dengan dukungan HiDPI dan respons pointer.',
    html: `<canvas id="wave"></canvas>
<div class="hud">
  <strong>Canvas Wave</strong>
  <span>Gerakkan kursor atau klik untuk mengubah amplitudo</span>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; padding: 0; }
body { overflow: hidden; background: #020617; font-family: system-ui, sans-serif; }
canvas { display: block; width: 100vw; height: 100vh; }
.hud {
  position: fixed;
  left: 20px;
  bottom: 20px;
  color: #e2e8f0;
  background: rgba(15, 23, 42, .7);
  border: 1px solid rgba(148, 163, 184, .25);
  border-radius: 12px;
  padding: 10px 14px;
  display: grid;
  gap: 2px;
  font-size: .85rem;
}
.hud span { color: #94a3b8; font-size: .78rem; }`,
    js: `const canvas = document.getElementById('wave');
const ctx = canvas.getContext('2d');
let amp = 28;
let pointerX = 0.5;
let t = 0;

const fit = () => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
};
fit();
addEventListener('resize', fit);
addEventListener('pointermove', (e) => { pointerX = e.clientX / Math.max(innerWidth, 1); });
addEventListener('click', () => {
  amp = amp > 60 ? 24 : amp + 18;
  console.log('Amplitude:', amp);
});

const draw = () => {
  t += 0.03;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.beginPath();
  for (let x = 0; x <= innerWidth; x += 8) {
    const norm = x / Math.max(innerWidth, 1);
    const y = innerHeight / 2 + Math.sin(norm * 6 + t) * amp * (0.4 + pointerX);
    x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.stroke();
  requestAnimationFrame(draw);
};
draw();`,
  },
];