/* EP04 art kit — neon "vice-sunset" 2D world (original designs; no Rockstar logos, characters or artwork).
 * Kurzgesagt-style flat shapes + neon glow. Reuses ep03 kits (fig/actor, palm, hillBand, starField, sparkle, bake…). */
/* ───── godrays (rotating, breathing light shafts) ───── */
function godrays(parent, cx, cy, len = 1300, n = 14, col = '255,244,200', a = .22) {
  const gid = 'gr' + (godrays.k = (godrays.k || 0) + 1);
  const el = E(parent, 'a', svg(len * 2, `${-len} ${-len} ${len * 2} ${len * 2}`, `<defs><radialGradient id="${gid}" r=".5"><stop offset="0" stop-color="rgb(${col})" stop-opacity="${a * 2}"/><stop offset=".25" stop-color="rgb(${col})" stop-opacity="${a}"/><stop offset="1" stop-color="rgb(${col})" stop-opacity="0"/></radialGradient></defs>` +
    Array.from({ length: n }, (_, i) => { const a0 = i / n * 6.283 + rnd(i + 7) * .2, w = .05 + rnd(i + 3) * .07; return `<path d="M0 0 L${Math.cos(a0 - w) * len} ${Math.sin(a0 - w) * len} L${Math.cos(a0 + w) * len} ${Math.sin(a0 + w) * len}Z" fill="url(#${gid})"/>`; }).join('')), { left: cx - len, top: cy - len, mixBlendMode: 'screen', pointerEvents: 'none' });
  binds.push(t => { el.style.transform = `rotate(${t * 4}deg)`; el.style.opacity = .75 + .25 * Math.sin(t * .9); });
  return el;
}
/* ───── synthwave sun: gradient disc with horizontal cuts, bloom ───── */
const synthSun = s => { const id = 'ss' + (synthSun.k = (synthSun.k || 0) + 1);
  return `<div style="position:relative;width:${s}px;height:${s}px"><div style="position:absolute;inset:-${s * .35}px;border-radius:50%;background:radial-gradient(circle,rgba(255,120,80,.55),rgba(255,60,140,.18) 45%,rgba(255,60,140,0) 70%)"></div>${svg(s, '0 0 200 200', `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".45" stop-color="#ffb03c"/><stop offset=".75" stop-color="#ff5a6a"/><stop offset="1" stop-color="#e8238a"/></linearGradient><mask id="${id}m"><rect width="200" height="200" fill="#fff"/>${[118, 134, 148, 160, 171, 181, 190].map((y, i) => `<rect x="0" y="${y}" width="200" height="${2 + i * 1.1}" fill="#000"/>`).join('')}</mask></defs><circle cx="100" cy="100" r="100" fill="url(#${id})" mask="url(#${id}m)"/>`, 'position:absolute;left:0;top:0')}</div>`; };
/** neon sunset sky: gradient + stars + sun + godrays + pink cloud streaks */
function neonSky(Wd, o = {}) {
  const sky = Wd.plane(.03, { left: -260, top: -260, width: 1600, height: 2440, background: `linear-gradient(${o.top || '#0e0330'},${o.mid || '#3a0f6a'} 38%,${o.low || '#b0207a'} 62%,${o.hor || '#ff7a3d'} 78%,${o.hor || '#ff7a3d'})` });
  starField(Wd.plane(.05), o.stars ?? 90, o.starY ?? 900, o.seed || 7);
  const sp = Wd.plane(.07);
  if (o.sun !== false) { const S0 = o.ss || 460, sx = o.sx ?? 540, sy = o.sy ?? 760; godrays(sp, sx, sy, 1500, 16, '255,190,150', .2); E(sp, 'a', synthSun(S0), { left: sx - S0 / 2, top: sy - S0 / 2 }); }
  const cl = Wd.plane(.1);
  const CL = Array.from({ length: o.clouds ?? 7 }, (_, i) => E(cl, 'a', svg(420 + rnd(i + 3) * 380, '0 0 400 40', `<path d="M10 30 Q120 4 220 18 T390 22 Q300 40 10 30Z" fill="${['#ff6fb5', '#ff9a6a', '#c04aa0'][i % 3]}" opacity="${.35 + rnd(i) * .35}"/>`), { left: 0, top: (o.cy0 ?? 380) + rnd(i + 9) * (o.cy ?? 420) }));
  binds.push(t => CL.forEach((c, i) => { c.style.transform = `translateX(${((rnd(i) * 1600 + t * (10 + rnd(i + 5) * 16)) % 1900) - 500}px)`; }));
  return sky;
}
/* ───── neon skyline (art-deco Miami towers with lit windows) ───── */
function skyline(w, h, seed = 0, base = '#2a0f52', lit = .45, glowTop = true) {
  let x = 0, k = 0, body = '';
  while (x < w) { const bw = 70 + rnd(k + seed) * 120, bh = h * (.35 + rnd(k + seed + 3) * .62), y = h - bh, col = base, deco = rnd(k + seed + 5);
    body += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${col}"/>`;
    if (deco < .3) body += `<path d="M${x} ${y} Q${x + bw / 2} ${y - bw * .45} ${x + bw} ${y}Z" fill="${col}"/>`;
    else if (deco < .55) body += `<rect x="${x + bw * .3}" y="${y - 40}" width="${bw * .4}" height="40" fill="${col}"/><rect x="${x + bw * .47}" y="${y - 110}" width="6" height="70" fill="${col}"/><circle cx="${x + bw * .5}" cy="${y - 112}" r="6" fill="#ff3b4e"/>`;
    if (glowTop) body += `<rect x="${x}" y="${y}" width="${bw}" height="4" fill="${['#ff4fa3', '#2ee6ff', '#ffc93c'][k % 3]}" opacity=".8"/>`;
    for (let r = 0; r < bh / 34 - 1; r++) for (let c2 = 0; c2 < bw / 26 - 1; c2++) if (rnd(k * 97 + r * 13 + c2 + seed) < lit) body += `<rect x="${x + 10 + c2 * 26}" y="${y + 18 + r * 34}" width="14" height="18" fill="${['#ff9fd0', '#8ff3ff', '#ffe08a'][(r + c2 + k) % 3]}" opacity="${.55 + rnd(r + c2) * .45}"/>`;
    x += bw + 6 + rnd(k + seed + 9) * 20; k++; }
  return svg(w, `0 0 ${w} ${h}`, body);
}
/* ───── water with sun-reflection stripes (shimmering) ───── */
function ocean(pl, y, h = 260, sx = 540) {
  const el = E(pl, 'a', '', { left: -300, top: y, width: 1680, height: h, background: 'linear-gradient(#5a1a7a,#2a0a4a 50%,#12052a)' });
  const st = Array.from({ length: 12 }, (_, i) => E(pl, 'a', '', { left: sx - 180 + 300, top: y + 10 + i * h / 13, width: 360 - i * 18, height: 4 + (i % 3), borderRadius: 4, background: i % 2 ? '#ffb03c' : '#ff5a8a', opacity: .75 - i * .045, marginLeft: -(360 - i * 18) / 2 }));
  binds.push(t => st.forEach((s, i) => { s.style.transform = `translateX(${-300 + Math.sin(t * 2 + i * 1.3) * 14}px) scaleX(${.8 + .2 * Math.sin(t * 3 + i)})`; }));
  return el;
}
/* ───── highway with moving lane dashes and neon edges ───── */
function highway(pl, y, h = 150) {
  E(pl, 'a', '', { left: -400, top: y, width: 1880, height: h, background: 'linear-gradient(#1a1030,#0e0820)' });
  E(pl, 'a', '', { left: -400, top: y, width: 1880, height: 6, background: '#ff4fa3', boxShadow: '0 0 18px 4px rgba(255,79,163,.7)' });
  E(pl, 'a', '', { left: -400, top: y + h - 6, width: 1880, height: 6, background: '#2ee6ff', boxShadow: '0 0 18px 4px rgba(46,230,255,.6)' });
  const dash = E(pl, 'a', '', { left: -400, top: y + h / 2 - 4, width: 1880, height: 8, background: 'repeating-linear-gradient(90deg,#ffe08a 0 60px,transparent 60px 120px)' });
  binds.push(t => { dash.style.backgroundPosition = `${-t * 900}px 0`; });
}
/* ───── sports car (side view) with neon underglow; wheels spin via .wh ───── */
const car = (w, col = '#ff3b6a') => svg(w, '0 0 400 140', `<ellipse cx="200" cy="128" rx="190" ry="12" fill="#2ee6ff" opacity=".45"/>
  <path d="M20 96 Q22 70 70 64 L140 40 Q200 22 262 40 L320 62 Q376 66 384 92 L384 104 Q384 112 372 112 H32 Q20 112 20 104Z" fill="${col}"/>
  <path d="M150 46 Q200 30 252 44 L292 64 H128Z" fill="#1a1440"/><path d="M160 50 Q196 38 214 40 L214 62 H140Z" fill="#7fd8ff" opacity=".55"/>
  <path d="M30 92 H380" stroke="#fff" stroke-opacity=".35" stroke-width="4"/><path d="M60 70 Q200 50 340 70" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none"/>
  <rect x="368" y="78" width="16" height="10" rx="4" fill="#fff6c8"/><rect x="18" y="80" width="14" height="10" rx="4" fill="#ff3b4e"/>
  ${[96, 306].map(x => `<g class="wh"><circle cx="${x}" cy="108" r="28" fill="#0e0820"/><circle cx="${x}" cy="108" r="17" fill="#c9c9d8"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${x - 2.5}" y="${108 - 16}" width="5" height="16" fill="#6a6a7a" transform="rotate(${k * 72} ${x} 108)"/>`).join('')}<circle cx="${x}" cy="108" r="5" fill="#2a2a3a"/></g>`).join('')}`);
function carEl(parent, w, col, css) { const el = E(parent, 'a', car(w, col), css); el.querySelectorAll('.wh').forEach(g => { g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center'; binds.push(t => { g.style.transform = `rotate(${t * 1400}deg)`; }); }); return el; }
/* ───── money HUD (green, outlined) ───── */
const moneyCss = (fs) => `font:900 ${fs}px/1 var(--font-en-display);color:#5dff7a;-webkit-text-stroke:${Math.max(2, fs * .05)}px #04260e;text-shadow:0 ${fs * .06}px 0 #04260e,0 0 ${fs * .4}px rgba(93,255,122,.55);letter-spacing:-.01em;white-space:nowrap`;
const usd = v => '$' + Math.round(v).toLocaleString('en-US');
/* ───── the game box (original cover art; title as plain text) ───── */
const gameBox = w => `<div style="position:relative;width:${w}px;height:${w * 1.24}px;border-radius:${w * .04}px;overflow:hidden;background:linear-gradient(#170638,#3a0f6a 45%,#c0207a 75%,#ff7a3d);box-shadow:0 ${w * .08}px ${w * .16}px rgba(0,0,0,.6),0 0 0 ${w * .02}px #0b0420,0 0 ${w * .3}px rgba(255,79,163,.45)">
  <div style="position:absolute;left:0;right:0;top:0;height:${w * .1}px;background:#0b0420;display:flex;align-items:center;padding-left:${w * .05}px;font:700 ${w * .045}px/1 var(--font-en-display);color:#fff;letter-spacing:.2em">PS5 · XBOX</div>
  <div style="position:absolute;left:${w * .25}px;top:${w * .32}px">${synthSun(w * .5)}</div>
  <div style="position:absolute;left:0;bottom:0">${skyline(w, w * .55, 31, '#12052a', .5)}</div>
  <div style="position:absolute;left:0;right:0;top:${w * .13}px;text-align:center;font:900 ${w * .22}px/1 var(--font-en-display);color:#fff;text-shadow:0 0 ${w * .05}px #ff4fa3,0 ${w * .02}px 0 #e8238a">GTA VI</div></div>`;
/* ───── Padma Bridge (side view: steel truss on concrete piers over the river) ───── */
function padma(w, spans = 6, cut = 1) {
  const sw = w / spans, h = sw * .95; let tr = '';
  const top = h * .25, deck = h * .52;
  for (let i = 0; i < spans * cut; i++) { const x = i * sw;
    tr += `<rect x="${x + sw * .44}" y="${deck}" width="${sw * .12}" height="${h - deck}" fill="#c9c2b8"/><rect x="${x + sw * .38}" y="${h * .92}" width="${sw * .24}" height="${h * .08}" fill="#a89f94"/>`;
    for (let k = 0; k < 6; k++) { const a = x + k * sw / 6, b = a + sw / 6; tr += `<path d="M${a} ${deck} L${(a + b) / 2} ${top} L${b} ${deck}" stroke="#7a8aa0" stroke-width="${sw * .022}" fill="none"/>`; } }
  const L = w * cut;
  tr += `<rect x="0" y="${top - 6}" width="${L}" height="10" fill="#9aa8bc"/><rect x="0" y="${deck - 4}" width="${L}" height="16" fill="#9aa8bc"/><rect x="0" y="${top - 16}" width="${L}" height="10" fill="#3a3f5a"/>`;
  return svg(L, `0 0 ${L} ${h}`, tr);
}
/* ───── phone with a neon "trailer" thumbnail (variant k) ───── */
const phoneNeon = (w, k = 0) => { const h = w * 1.9, th = ['linear-gradient(#170638,#c0207a 60%,#ff7a3d)', 'linear-gradient(#081a40,#1a6aa0 55%,#2ee6ff)', 'linear-gradient(#2a0a4a,#6a2fb0 50%,#ff4fa3)'][k % 3];
  return `<div style="position:relative;width:${w}px;height:${h}px;border-radius:${w * .14}px;background:#0b0420;padding:${w * .05}px;box-shadow:0 0 0 ${w * .02}px #3a2a6a,0 ${w * .08}px ${w * .14}px rgba(0,0,0,.6)">
    <div style="position:relative;width:100%;height:100%;border-radius:${w * .1}px;overflow:hidden;background:${th}">
      <div style="position:absolute;left:${w * .2}px;top:${h * .2}px">${synthSun(w * .5)}</div><div style="position:absolute;left:0;bottom:0">${skyline(w * .9, h * .35, 11 + k * 7, '#12052a', .55)}</div>
      <div style="position:absolute;left:50%;top:44%;width:${w * .3}px;height:${w * .3}px;margin:-${w * .15}px;border-radius:50%;background:rgba(255,255,255,.9);display:grid;place-items:center">${svg(w * .12, '0 0 10 12', '<path d="M0 0 L10 6 L0 12Z" fill="#e8238a"/>')}</div>
      <div style="position:absolute;left:8%;right:8%;bottom:6%;height:${w * .025}px;border-radius:9px;background:rgba(255,255,255,.3)"><i class="pb" style="display:block;height:100%;width:40%;border-radius:9px;background:#ff3b4e"></i></div></div></div>`; };
/* ───── neon person silhouette (crowds, queues); optional phone glow ───── */
const silhouette = (w, col = '#2a1450', rim = '#ff4fa3', phone = false) => svg(w, '0 0 100 220', `<circle cx="50" cy="34" r="26" fill="${col}"/><path d="M14 220 V110 Q14 70 50 70 Q86 70 86 110 V220Z" fill="${col}"/><path d="M24 40 Q26 12 50 8" stroke="${rim}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M14 110 Q14 72 46 70" stroke="${rim}" stroke-width="4" fill="none" stroke-linecap="round"/>${phone ? '<rect x="62" y="44" width="22" height="36" rx="5" fill="#8ff3ff"/><circle cx="73" cy="62" r="40" fill="#8ff3ff" opacity=".12"/>' : ''}`);
/* ───── "mission success" style banner (original) ───── */
const banner = (txt, sub = '') => `<div style="position:relative;width:1080px;padding:26px 0 20px;background:linear-gradient(90deg,rgba(11,4,32,0),rgba(11,4,32,.92) 18%,rgba(11,4,32,.92) 82%,rgba(11,4,32,0));text-align:center">
  <div style="font:800 92px/1.05 var(--font-bn-display);color:#ffc93c;text-shadow:0 6px 0 #7a4a00,0 0 40px rgba(255,201,60,.55)">${txt}</div>${sub ? `<div style="margin-top:10px;font:700 40px/1.2 var(--font-bn-display);color:#fff">${sub}</div>` : ''}</div>`;
/* ───── icons ───── */
const ICN = {
  film: s => svg(s, '0 0 100 100', `<circle cx="50" cy="50" r="46" fill="#2a1450" stroke="#ff4fa3" stroke-width="6"/>${[0, 1, 2, 3, 4].map(k => `<circle cx="${50 + Math.cos(k * 1.2566) * 26}" cy="${50 + Math.sin(k * 1.2566) * 26}" r="11" fill="#0b0420"/>`).join('')}<circle cx="50" cy="50" r="7" fill="#ff4fa3"/>`),
  music: s => svg(s, '0 0 100 100', `<circle cx="50" cy="50" r="46" fill="#2a1450" stroke="#2ee6ff" stroke-width="6"/><path d="M40 70 V30 L70 24 V62" stroke="#2ee6ff" stroke-width="7" fill="none"/><circle cx="34" cy="70" r="9" fill="#2ee6ff"/><circle cx="64" cy="64" r="9" fill="#2ee6ff"/>`),
  pad: s => svg(s, '0 0 100 100', `<circle cx="50" cy="50" r="46" fill="#2a1450" stroke="#ffc93c" stroke-width="6"/><path d="M20 58 Q22 38 40 38 H60 Q78 38 80 58 Q82 74 70 72 L62 62 H38 L30 72 Q18 74 20 58Z" fill="#ffc93c"/><circle cx="64" cy="50" r="4" fill="#2a1450"/><path d="M34 46 V54 M30 50 H38" stroke="#2a1450" stroke-width="4"/>`),
  heart: s => svg(s, '0 0 60 54', '<path d="M30 52 C-10 26 6 -6 30 14 C54 -6 70 26 30 52Z" fill="#ff3b6a"/>'),
  like: s => svg(s, '0 0 60 60', '<circle cx="30" cy="30" r="29" fill="#2e7aff"/><path d="M16 28 H24 V46 H16Z M26 46 V28 L34 14 Q40 14 38 24 L37 28 H46 Q50 30 48 36 L44 46Z" fill="#fff"/>'),
  share: s => svg(s, '0 0 60 60', '<circle cx="30" cy="30" r="29" fill="#2ee6ff"/><circle cx="20" cy="30" r="6" fill="#fff"/><circle cx="40" cy="18" r="6" fill="#fff"/><circle cx="40" cy="42" r="6" fill="#fff"/><path d="M20 30 L40 18 M20 30 L40 42" stroke="#fff" stroke-width="4"/>'),
  cart: s => svg(s, '0 0 60 60', '<circle cx="30" cy="30" r="29" fill="#ffc93c"/><path d="M12 16 H18 L23 38 H44 L48 22 H20" stroke="#2a1450" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="26" cy="45" r="4" fill="#2a1450"/><circle cx="41" cy="45" r="4" fill="#2a1450"/>'),
  megaphone: s => svg(s, '0 0 100 80', '<path d="M20 30 L70 8 V72 L20 50Z" fill="#ff4fa3"/><rect x="6" y="28" width="18" height="24" rx="5" fill="#fff4ea"/><ellipse cx="70" cy="40" rx="8" ry="32" fill="#ff8ac8"/><path d="M82 22 Q94 40 82 58" stroke="#ffc93c" stroke-width="5" fill="none" stroke-linecap="round"/>'),
};
/* ───── hourglass with falling sand (sand level via .top/.bot scale) ───── */
const hourglass = w => svg(w, '0 0 160 260', `<rect x="10" y="4" width="140" height="18" rx="8" fill="#ffc93c"/><rect x="10" y="238" width="140" height="18" rx="8" fill="#ffc93c"/>
  <path d="M28 22 H132 Q132 96 86 130 Q132 164 132 238 H28 Q28 164 74 130 Q28 96 28 22Z" fill="rgba(160,220,255,.18)" stroke="#8ff3ff" stroke-width="5"/>
  <path class="top" d="M40 40 H120 Q118 92 84 122 H76 Q42 92 40 40Z" fill="#ffb03c"/><path class="bot" d="M36 232 Q40 180 80 168 Q120 180 124 232Z" fill="#ffb03c"/><rect class="str" x="78" y="128" width="4" height="100" fill="#ffb03c"/>`);
/* ───── generic neon sign text (flicker-on handled by scenes) ───── */
const neonText = (txt, fs, col = '#ff4fa3') => `<div style="font:900 ${fs}px/1 var(--font-en-display);color:#fff;letter-spacing:.04em;text-shadow:0 0 6px #fff,0 0 18px ${col},0 0 44px ${col},0 0 90px ${col};white-space:nowrap">${txt}</div>`;
const neonBn = (txt, fs, col = '#2ee6ff') => `<div style="font:800 ${fs}px/1.1 var(--font-bn-display);color:#fff;text-shadow:0 0 6px #fff,0 0 18px ${col},0 0 40px ${col};white-space:nowrap">${txt}</div>`;
/** source chip (small, bottom of the top area) */
const srcChip = txt => `<span style="display:inline-block;padding:6px 18px 3px;border-radius:14px;background:rgba(11,4,32,.75);border:1px solid rgba(255,255,255,.25);color:#e8dcff;font:600 24px/1.2 var(--font-bn-display);white-space:nowrap">${txt}</span>`;
