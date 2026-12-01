/* EP04 · GTA VI — একদিনে ৩৭৯ কোটি ডলার. Every time comes from the voice clock: S(i) line start, Z(i) end, W(i,'word'), F(i,frac).
 * Holds between lines (lines.js `hold`) give every scene's last beat time to land before the cut. */
const H = (c, html, top, size, css) => E(c, 'a h', html, Object.assign({ left: 0, width: 1080, top, fontSize: size }, css));
const chipN = (c, html, css, col = P.cyan, fs = 40) => E(c, 'a', `<span style="display:inline-block;padding:10px 28px 6px;border-radius:40px;border:3px solid ${col};color:#fff;background:rgba(11,4,32,.86);box-shadow:0 0 24px ${col}77;font:800 ${fs}px/1.2 var(--font-bn-display);white-space:nowrap">${html}</span>`, css);
const plaqueN = (c, html, css, bgc = P.pink, fg = '#fff', fs = 64) => E(c, 'a', `<div style="padding:14px 34px 8px;border-radius:22px;background:${bgc};color:${fg};font:800 ${fs}px/1.12 var(--font-bn-display);box-shadow:0 18px 40px rgba(0,0,0,.45),0 0 44px ${bgc}99;border:5px solid #fff;white-space:nowrap;text-align:center">${html}</div>`, css);
const glowAt = (pl, x, y, s, col) => E(pl, 'a', halo(s, col), { left: x - s / 2, top: y - s / 2 });
const bob = (el, t0, t1, amp = 12, per = 1.8, rot = 0) => { const n = Math.max(1, Math.round((t1 - t0) / per)); tl.to(el, { y: -amp, rotation: rot, duration: per / 2, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' }, t0); };
const land = (el, t, from = -900, snd = 'thud') => { el.style.opacity = 0; tl.fromTo(el, { y: from, scaleY: 1.25, scaleX: .82, opacity: 1 }, { y: 0, duration: .42, ease: 'power2.in', immediateRender: false }, t)
  .to(el, { scaleY: .72, scaleX: 1.22, duration: .08, ease: 'power1.out' }, t + .42).to(el, { scaleY: 1, scaleX: 1, duration: .6, ease: 'elastic.out(1,.35)' }, t + .5); if (snd) sfx(t + .4, snd); };
const popK = (el, t, s = 'pop') => { el.style.opacity = 0; tl.fromTo(el, { scale: 0, opacity: 0, rotation: -8 }, { scale: 1, opacity: 1, rotation: 0, duration: .55, ease: 'back.out(2.6)', immediateRender: false }, t); if (s) sfx(t, s); };
const stamp = (el, t, snd = 'stamp') => { el.style.opacity = 0; tl.fromTo(el, { scale: 2.8, opacity: 0 }, { scale: 1, opacity: 1, duration: .22, ease: 'power4.in', immediateRender: false }, t); shake(t + .22, 12, .3); if (snd) sfx(t + .2, snd); };
const bnIN = n => bn(Math.round(n).toLocaleString('en-IN'));
/** neon flicker-on (sign tubes) */
const flickerOn = (el, t) => { el.style.opacity = 0; [0, .06, .12, .2, .26, .4].forEach((d, i) => tl.set(el, { opacity: i % 2 ? .15 : 1 }, t + d)); tl.set(el, { opacity: 1 }, t + .46); sfx(t, 'flicker'); sfx(t + .1, 'buzz', { d: .5 }); };
const DARK = '#0b0420';
let A, B, C, D, E1, F1, G1;

/* ═════════ A · HOOK — one video game, one day, $3.79B → 1.5 × the Padma Bridge ═════════ */
{
  const tB = S(2) - .2, c = A = scene('A', 0, tB, { post: .25, push: 1 }), Wd = world(c);
  neonSky(Wd, { sx: 540, sy: 900, ss: 540, cy0: 330, cy: 360 });
  E(Wd.plane(.15), 'a', skyline(1700, 560, 3, '#2a0f52', .3), { left: -310, top: 1010 - 560 });
  E(Wd.plane(.3), 'a', skyline(1800, 440, 17, '#1a0838', .5), { left: -360, top: 1030 - 440 });
  ocean(Wd.plane(.4), 1030, 220, 540);
  const hw = Wd.plane(.55); highway(hw, 1250, 150);
  const cars = [[P.red, 1.0, 0], [P.cyan, .75, .45], [P.gold, 1.25, .8]].map(([col, sp, ph], i) => { const ce = carEl(hw, 300, col, { left: 0, top: 1250 + (i % 2 ? 70 : 8) - 60 });
    binds.push(t => { const k = ((t * .42 * sp + ph) % 1); ce.style.transform = `translateX(${(i % 2 ? 1 - k : k) * 2400 - 900}px) scaleX(${i % 2 ? -1 : 1})`; }); return ce; });
  sfx(.8, 'carpass'); sfx(2.6, 'carpass', { p: 1 });
  const pal = Wd.plane(.85); [[-110, 640, 330], [830, 700, 300], [690, 900, 200]].forEach(([x, y, w]) => { const pm = E(pal, 'a', palm(w, '#12052a'), { left: x, top: y, transformOrigin: '50% 100%' }); binds.push(t => { pm.style.transform = `rotate(${Math.sin(t * .9 + x) * 1.6}deg)`; }); });
  fgStrip(Wd, 'grass', 7, '#0b0420', 'rgba(255,79,163,.45)');
  // river + Padma Bridge below the highway (revealed by the camera tilt on line 2)
  const hero = Wd.plane(1);
  E(hero, 'a', '', { left: -300, top: 1430, width: 1680, height: 1700, background: 'linear-gradient(#2a1a5a,#14306a 25%,#0e2a50 45%,#082038)' });
  E(hero, 'a', svg(1680, '0 0 1680 200', `<path d="M0 120 Q200 60 420 100 T840 90 T1260 100 T1680 80 V200 H0Z" fill="#0e3a2a"/>${Array.from({ length: 26 }, (_, i) => { const x = i * 66 + rnd(i) * 30, h = 50 + rnd(i + 2) * 60; return `<circle cx="${x}" cy="${110 - h * .5}" r="${h * .45}" fill="#0b2e22"/><rect x="${x - 3}" y="${110 - h * .2}" width="6" height="${h * .3}" fill="#0b2e22"/>`; }).join('')}${Array.from({ length: 10 }, (_, i) => `<circle cx="${80 + i * 160}" cy="${118}" r="3" fill="#ffe08a"/>`).join('')}`), { left: -300, top: 1590 });
  const ripples = Array.from({ length: 16 }, (_, i) => E(hero, 'a', '', { left: rnd(i + 40) * 1080, top: 1840 + rnd(i + 41) * 300, width: 60 + rnd(i) * 120, height: 4, borderRadius: 4, background: 'rgba(143,243,255,.35)' }));
  binds.push(t => ripples.forEach((r, i) => { r.style.transform = `translateX(${Math.sin(t * .8 + i) * 30}px)`; }));
  const br = E(hero, 'a', padma(660, 5), { left: 40, top: 1700, clipPath: 'inset(0 100% 0 0)' }), br2 = E(hero, 'a', padma(660, 5, .5), { left: 700, top: 1700, opacity: 0 });
  const refl = E(hero, 'a', padma(660, 5), { left: 40, top: 1700 + 2 * 125, transform: 'scaleY(-1)', transformOrigin: '50% 0', opacity: 0, filter: 'blur(3px)' });
  const boats = [[200, 1960, .55], [760, 2040, .4], [480, 2120, .7]].map(([x, y, sp], i) => { const bt = E(hero, 'a', svg(150, '0 0 150 110', `<path d="M8 78 Q75 104 142 78 L132 92 Q75 112 18 92Z" fill="#5a3418"/><path d="M70 76 V8" stroke="#3a2410" stroke-width="5"/><path d="M72 10 Q118 40 110 72 H72Z" fill="#e8d8b0"/><path d="M68 14 Q36 42 42 70 H68Z" fill="#c9a878"/>`), { left: x, top: y });
    binds.push(t => { bt.style.transform = `translate(${Math.sin(t * .25 * sp + i) * 60}px,${Math.sin(t * 1.6 + i) * 5}px) rotate(${Math.sin(t * 1.3 + i) * 2.5}deg)`; }); return bt; });
  const TB = S(1) - .1, TP = W(1, 'পদ্মা') - .25, TD = W(1, 'দেড়') - .2;
  tl.fromTo(br, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power2.inOut', immediateRender: false }, TP);
  [0, .2, .4, .6, .8, 1].forEach(d => sfx(TP + d, 'thud', { soft: 1 }));
  tl.to(refl, { opacity: .25, duration: .8 }, TP + .9);
  tl.fromTo(br2, { opacity: 0, x: 420 }, { opacity: 1, x: 0, duration: .7, ease: 'back.out(1.3)', immediateRender: false }, TD); sfx(TD + .2, 'thud');
  tl.fromTo(Wd.cam, Wd.aim(540, 960, 1), Object.assign(Wd.aim(540, 990, 1.04), { duration: TB, ease: 'sine.inOut' }), 0)
    .to(Wd.cam, Object.assign(Wd.aim(540, 1790, 1, 540, 960), { duration: .9, ease: 'power3.inOut' }), TB)
    .to(Wd.cam, Object.assign(Wd.aim(540, 1790, 1.03, 540, 960), { duration: 2, ease: 'sine.inOut' }), TB + .9);
  // the game box + "১ দিন" clock (frame 0)
  const bx = E(hero, 'a', gameBox(360), { left: 360, top: 240, transformOrigin: '50% 100%' });
  bob(bx, 0, TB, 10, 2.2, 1.5);
  const clk = E(hero, 'a', `<div style="position:relative;width:150px;height:150px;border-radius:50%;background:#12052a;border:8px solid #ffc93c;box-shadow:0 0 30px rgba(255,201,60,.6)"><i class="h" style="position:absolute;left:71px;top:22px;width:8px;height:56px;border-radius:4px;background:#fff;transform-origin:4px 53px"></i><div style="position:absolute;left:0;right:0;top:86px;text-align:center;font:800 28px/1 var(--font-bn-display);color:#ffc93c">১ দিন</div></div>`, { left: 700, top: 210 });
  const hand = $('.h', clk); binds.push(t => { const k = Math.max(0, Math.min(1, (t - W(0, 'একদিন') + .2) / 1.1)); hand.style.transform = `rotate(${k * 360}deg)`; });
  sfx(W(0, 'একদিন') - .2, 'ticks');
  // the money counter (screen-space HUD) — counts, then docks top-right like a cash readout
  const MS = W(0, 'বিক্রি') - .05, MD = 1.9, money = E(c, 'a', `<div class="v" style="${moneyCss(82)}">$0</div>`, { left: 0, width: 1080, top: 770, textAlign: 'center', transformOrigin: '540px 40px' });
  const mv = { v: 0 }; tl.to(mv, { v: 3.79e9, duration: MD, ease: 'power2.out' }, MS); binds.push(() => { $('.v', money).textContent = usd(mv.v); });
  tl.fromTo(money, { scale: .8 }, { scale: 1.12, duration: .18, yoyo: true, repeat: 1, immediateRender: false }, MS + MD);
  sfx(MS, 'count', { d: MD }); for (let i = 0; i < 12; i++) sfx(MS + i * MD / 12, 'coin', { p: i % 3 }); sfx(MS + MD, 'ding');
  const stars = E(hero, 'a', `<div style="display:flex;gap:10px">${[0, 1, 2, 3, 4].map(() => `<div class="st">${svg(58, '0 0 100 100', '<path d="M50 4 L62 38 L98 38 L69 60 L80 95 L50 74 L20 95 L31 60 L2 38 L38 38Z" fill="#ffc93c" stroke="#7a4a00" stroke-width="5"/>')}</div>`).join('')}</div>`, { left: 386, top: 150 });
  [...stars.querySelectorAll('.st')].forEach((s, i) => { s.style.opacity = .18; tl.to(s, { opacity: 1, scale: 1.25, duration: .12, yoyo: true, repeat: 1, ease: 'power2.out' }, MS + .2 + i * .3).set(s, { opacity: 1 }, MS + .45 + i * .3); sfx(MS + .2 + i * .3, 'star'); });
  // bills rain while the counter runs
  const BL = Array.from({ length: 26 }, (_, i) => E(c, 'a', `<div style="width:118px;height:56px;border-radius:6px;background:linear-gradient(#8dffa6,#2fbf5a);border:3px solid #0e5a24;display:grid;place-items:center;font:900 30px/1 var(--font-en-display);color:#0e5a24">$</div>`, { left: 0, top: 0, opacity: 0 }));
  binds.push(t => BL.forEach((b, i) => { const k = (t - MS - rnd(i + 3) * 1.4) / 1.6; if (k < 0 || k > 1 || t > TB) { b.style.opacity = 0; return; }
    b.style.opacity = 1; b.style.transform = `translate(${rnd(i) * 1000 - 20 + Math.sin(k * 6 + i) * 50}px,${-120 + k * 1500}px) rotate(${k * 540 * (i % 2 ? 1 : -1)}deg) rotateY(${k * 720}deg)`; }));
  const big = plaqueN(c, '৩৭৯ কোটি ডলার!', { left: 0, width: 1080, top: 890, textAlign: 'center' }, P.pink, '#fff', 70); big.firstChild.style.display = 'inline-block'; stamp(big, MS + MD + .05);
  const src = E(c, 'a', srcChip('সূত্র: টেক-টু ইন্টারঅ্যাকটিভ · ২০ নভেম্বর ২০২৬ · কোম্পানির হিসাব'), { left: 0, width: 1080, top: 1010, textAlign: 'center', opacity: 0 }); tl.to(src, { opacity: 1, duration: .4 }, MS + MD + .4);
  // line 2 — the counter docks top-right; Taka + Padma comparison
  tl.to(money, { scale: .42, x: 270, y: -560, duration: .7, ease: 'power3.inOut' }, TB).to([big, src], { opacity: 0, y: -80, duration: .4 }, TB);
  const cmp = E(c, 'a', '', { left: 0, top: 0, width: 1080, height: 1920, opacity: 0 });
  const bar = (y, lbl, val, wpx, col, cls) => E(cmp, 'a', `<div style="font:700 34px/1.2 var(--font-bn-display);color:#fff;margin-bottom:8px">${lbl}</div><div style="display:flex;align-items:center;gap:16px"><div class="${cls}" style="height:62px;width:${wpx}px;border-radius:12px;background:${col};box-shadow:0 0 26px ${col}aa;transform-origin:0 50%"></div><div style="font:800 46px/1 var(--font-bn-display);color:${col};white-space:nowrap">${val}</div></div>`, { left: 70, top: y });
  bar(330, 'জিটিএ সিক্স — মাত্র ১ দিনের বিক্রি', '৳৪৬,০০০+ কোটি', 46000 / 46000 * 560, P.money, 'b1'); bar(480, 'পদ্মা সেতুর মোট খরচ', '৳৩০,১৯৩ কোটি', 30193 / 46000 * 560, P.gold, 'b2');
  tl.to(cmp, { opacity: 1, duration: .3 }, W(1, 'টাকায়') - .1).fromTo($('.b1', cmp), { scaleX: 0 }, { scaleX: 1, duration: .8, ease: 'power3.out', immediateRender: false }, W(1, 'টাকায়')).fromTo($('.b2', cmp), { scaleX: 0 }, { scaleX: 1, duration: .8, ease: 'power3.out', immediateRender: false }, TP);
  sfx(W(1, 'টাকায়'), 'riser');
  const x15 = plaqueN(c, '× ১.৫', { left: 700, top: 690, transform: 'rotate(-6deg)' }, P.gold, '#12052a', 96); stamp(x15, TD + .45);
  const conv = E(c, 'a', srcChip('রূপান্তর: ১ ডলার ≈ ১২২–১২৪ টাকা · পদ্মা সেতু: সেতু বিভাগ'), { left: 0, width: 1080, top: 1290, textAlign: 'center', opacity: 0 }); tl.to(conv, { opacity: 1, duration: .4 }, TD + .8);
}

/* ═════════ B · the name, the records — and 4.7× GTA V's first day ═════════ */
{
  const tB = S(2) - .2, tC = S(4) - .2, c = B = scene('B', tB, tC, { pre: .3, post: .25, push: 1.03 }), Wd = world(c);
  whip(tB, A, B, 'up', .55);
  neonSky(Wd, { top: '#07021c', mid: '#1e0b3d', low: '#4a1580', hor: '#a0207a', sun: false, stars: 120, starY: 1100 });
  E(Wd.plane(.15), 'a', skyline(1700, 620, 41, '#22104a', .35), { left: -310, top: 1180 - 620 });
  E(Wd.plane(.3), 'a', skyline(1800, 480, 47, '#160832', .55), { left: -360, top: 1220 - 480 });
  const beams = [0, 1].map(i => E(Wd.plane(.2), 'a', svg(300, '0 0 300 1400', `<path d="M140 1400 L160 1400 L300 0 L0 0Z" fill="${i ? '#2ee6ff' : '#ff4fa3'}" opacity=".16"/>`), { left: 200 + i * 400, top: -200, transformOrigin: '150px 1400px' }));
  binds.push(t => beams.forEach((b, i) => { b.style.transform = `rotate(${Math.sin(t * .7 + i * 2) * 22}deg)`; }));
  E(Wd.plane(.5), 'a', '', { left: -300, top: 1220, width: 1680, height: 900, background: 'linear-gradient(#1a0a38,#0b0420 40%)' });
  fgStrip(Wd, 'crowd', 3, '#12052a', 'rgba(255,79,163,.5)');
  const NM = W(2, 'জিটিএ') - .15, title = E(c, 'a', neonText('GTA VI', 190, P.pink), { left: 0, width: 1080, top: 300, textAlign: 'center' }); flickerOn(title, NM);
  const dt = chipN(c, 'মুক্তি: ১৯ নভেম্বর ২০২৬ · প্লেস্টেশন ৫ ও এক্সবক্স', { left: 0, width: 1080, top: 530, textAlign: 'center' }, P.cyan, 34); popK(dt, NM + .6, null);
  // the records: film · music · games — they crack and shatter
  const RC = W(2, 'রেকর্ড') - .2, rec = E(c, 'a', '', { left: 0, top: 0, width: 1080, height: 1920 });
  [['film', 'সিনেমা', 150], ['music', 'গান', 420], ['pad', 'গেম', 690]].forEach(([k, s, x], i) => {
    const r = E(rec, 'a', `<div style="width:240px;padding:24px 0 16px;border-radius:30px;background:linear-gradient(160deg,rgba(255,255,255,.18),rgba(255,255,255,.04));border:3px solid rgba(255,255,255,.35);text-align:center;backdrop-filter:blur(2px)"><div style="display:flex;justify-content:center">${ICN[k](120)}</div><div style="margin-top:10px;font:800 40px/1 var(--font-bn-display);color:#fff">${s}</div><div style="margin-top:6px;font:600 26px/1 var(--font-bn-display);color:#ffc93c">রেকর্ড</div></div>`, { left: x, top: 680, opacity: 0 });
    popK(r, NM + .9 + i * .15, 'pop');
    const sh = shards(rec, x, 680, 240, 290, `<div style="width:240px;height:290px;border-radius:30px;background:linear-gradient(160deg,rgba(255,255,255,.3),rgba(255,255,255,.08));border:3px solid rgba(255,255,255,.5)"></div>`, 3, 3, 20 + i);
    tl.set(sh, { opacity: 0 }, tB - .3).set(sh, { opacity: 1 }, RC + .5 + i * .12).set(r, { opacity: 0 }, RC + .5 + i * .12);
    sh.forEach((s, j) => { const a = Math.atan2(s.cy - .5, s.cx - .5 + (rnd(j) - .5) * .6), sp = 500 + rnd(j + i * 9) * 700;
      tl.fromTo(s, { x: 0, y: 0, rotation: 0 }, { x: Math.cos(a) * sp, y: Math.sin(a) * sp + 1400, rotation: (rnd(j + 3) - .5) * 600, duration: 1.3, ease: 'power2.in', immediateRender: false }, RC + .5 + i * .12).set(s, { opacity: 0 }, RC + 1.9 + i * .12); });
    sfx(RC + .5 + i * .12, 'shatter'); });
  flash(RC + .5, '#fff', .5, .4);
  // line 4 — bars to scale: GTA V day one $0.8B vs GTA VI $3.79B
  const T3 = S(3) - .2, base = 1250, Hmax = 600, ch = E(c, 'a', '', { left: 0, top: 0, width: 1080, height: 1920, opacity: 0 });
  tl.to(ch, { opacity: 1, duration: .3 }, T3).to(dt, { opacity: 0, duration: .3 }, T3);
  E(ch, 'a', '', { left: 120, top: base, width: 840, height: 6, background: '#fff', opacity: .6 });
  [[200, .8, 'জিটিএ ফাইভ', '২০১৩ · প্রথম দিন', '$৮০ কোটি', P.cyan], [600, 3.79, 'জিটিএ সিক্স', '২০২৬ · প্রথম দিন', '$৩৭৯ কোটি', P.pink]].forEach(([x, v, nm, sub, val, col], i) => {
    const h = v / 3.79 * Hmax, b = E(ch, 'a', '', { left: x, top: base - h, width: 260, height: h, borderRadius: '18px 18px 0 0', background: `linear-gradient(${col},${col}55)`, boxShadow: `0 0 40px ${col}99`, transformOrigin: '50% 100%' });
    tl.fromTo(b, { scaleY: 0 }, { scaleY: 1, duration: i ? 1.1 : .6, ease: i ? 'power3.out' : 'power2.out', immediateRender: false }, T3 + .2 + i * .5);
    const lv = E(ch, 'a', `<div style="font:800 52px/1 var(--font-bn-display);color:${col};text-align:center;width:260px;text-shadow:0 0 20px ${col}">${val}</div>`, { left: x, top: base - h - 70, opacity: 0 }); tl.to(lv, { opacity: 1, duration: .3 }, T3 + .6 + i * 1);
    E(ch, 'a', `<div style="text-align:center;width:300px;font:800 36px/1.2 var(--font-bn-display);color:#fff">${nm}<div style="font:600 26px/1.2 var(--font-bn-display);color:#d8c8ff">${sub}</div></div>`, { left: x - 20, top: base + 16 });
    sfx(T3 + .2 + i * .5, i ? 'riser' : 'pop'); });
  const x47 = plaqueN(c, '≈ ৪.৭ গুণ', { left: 120, top: 760, transform: 'rotate(-6deg)' }, P.gold, '#12052a', 80); stamp(x47, W(3, 'পাঁচ') - .15, 'impact');
  tl.to(rec, { opacity: 0, duration: .2 }, T3);
  tl.fromTo(Wd.cam, Wd.aim(540, 960, 1.06), Object.assign(Wd.aim(540, 960, 1), { duration: tC - tB, ease: 'sine.inOut' }), tB);
}

/* ═════════ C · 13 years: the kid in class seven now has a job — and two delays ═════════ */
{
  const tC = S(4) - .2, tD = S(6) - .2, c = C = scene('C', tC, tD, { pre: .3, post: .25, push: 1.02 }), Wd = world(c);
  iris(tC, C, 540, 960, .55);
  // a Bangladeshi bedroom at night, neon city through the window
  const wall = Wd.plane(.1, { left: -100, top: -100, width: 1280, height: 2120 });
  E(wall, 'a', '', { left: 0, top: 0, width: 1280, height: 2120, background: 'linear-gradient(#2a1450,#1e0e3e 60%,#140a2a)' });
  E(wall, 'a', svg(1280, '0 0 1280 2120', Array.from({ length: 30 }, (_, i) => `<rect x="${(i % 6) * 220 + 20}" y="${Math.floor(i / 6) * 260 + 60}" width="180" height="220" rx="12" fill="#fff" opacity="${.02 + (i % 3) * .01}"/>`).join('')), { left: 0, top: 0 });
  const win = E(Wd.plane(.15), 'a', `<div style="position:relative;width:420px;height:520px;border-radius:12px;overflow:hidden;background:linear-gradient(#0e0330,#3a0f6a 50%,#c0207a 80%,#ff7a3d);border:16px solid #3a2a5a">
      <div style="position:absolute;left:110px;top:230px">${synthSun(200)}</div><div style="position:absolute;left:0;bottom:0">${skyline(420, 260, 61, '#140632', .6)}</div>
      <div style="position:absolute;left:204px;top:0;width:12px;height:100%;background:#3a2a5a"></div><div style="position:absolute;left:0;top:250px;width:100%;height:12px;background:#3a2a5a"></div></div>`, { left: 600, top: 330 });
  const dec = Wd.plane(.15);
  E(dec, 'a', '', { left: -100, top: 210, width: 1280, height: 8, background: '#ff4fa3', boxShadow: '0 0 24px 6px rgba(255,79,163,.55)' });
  E(dec, 'a', `<div style="width:230px;height:300px;border-radius:10px;background:linear-gradient(#1a0838,#c0207a 70%,#ff7a3d);border:10px solid #f4f0e8;position:relative;overflow:hidden"><div style="position:absolute;left:40px;top:80px">${synthSun(140)}</div><div style="position:absolute;left:0;bottom:0">${car(230, '#2ee6ff')}</div></div>`, { left: 90, top: 450, transform: 'rotate(-3deg)' });
  E(dec, 'a', '', { left: 350, top: 640, width: 210, height: 14, borderRadius: 6, background: '#7a4a2a' });
  ['#ff4fa3', '#2ee6ff', '#ffc93c', '#6a2fb0', '#5dff7a'].forEach((col, i) => E(dec, 'a', '', { left: 362 + i * 38, top: 640 - 70 - (i % 2) * 8, width: 30, height: 70 + (i % 2) * 8, borderRadius: 4, background: col, opacity: .85 }));
  const fl = Wd.plane(.5); E(fl, 'a', '', { left: -300, top: 1240, width: 1680, height: 900, background: 'linear-gradient(#3a2450,#1a1030 40%)' });
  E(fl, 'a', `<div style="width:420px;height:150px;border-radius:24px 24px 0 0;background:linear-gradient(#4a2a7a,#2a1450)"></div>`, { left: -120, top: 1100 });
  E(fl, 'a', `<div style="width:30px;height:230px;background:#2a1a40;margin-left:45px"></div><div style="width:120px;height:80px;border-radius:60px 60px 10px 10px;background:linear-gradient(#ffd27a,#e0901a);box-shadow:0 0 60px 20px rgba(255,200,110,.35)"></div>`, { left: 455, top: 850, transform: 'scaleY(-1)' });
  E(fl, 'a', svg(1680, '0 0 1680 300', Array.from({ length: 14 }, (_, i) => `<path d="M${i * 130} 0 L${i * 130 - 220} 300" stroke="#fff" stroke-opacity=".05" stroke-width="3"/>`).join('')), { left: -300, top: 1240 });
  // desk + TV (CRT in 2013 → flat in 2026)
  E(fl, 'a', '', { left: 560, top: 1080, width: 470, height: 26, borderRadius: 8, background: '#7a4a2a' }); E(fl, 'a', '', { left: 590, top: 1106, width: 20, height: 140, background: '#5a3418' }); E(fl, 'a', '', { left: 980, top: 1106, width: 20, height: 140, background: '#5a3418' });
  const crt = E(fl, 'a', svg(300, '0 0 300 230', `<rect x="10" y="10" width="280" height="200" rx="26" fill="#4a4a58"/><rect x="34" y="30" width="200" height="160" rx="18" fill="#1e3a5a"/><path d="M50 160 L110 90 L150 130 L190 80 L220 160Z" fill="#2ee6ff" opacity=".4"/><circle cx="262" cy="60" r="10" fill="#2a2a32"/><circle cx="262" cy="94" r="10" fill="#2a2a32"/><rect x="110" y="210" width="80" height="18" fill="#3a3a48"/>`), { left: 650, top: 852 });
  const flat = E(fl, 'a', svg(400, '0 0 400 250', `<rect x="0" y="0" width="400" height="226" rx="10" fill="#0b0420"/><rect x="10" y="10" width="380" height="206" rx="6" fill="url(#gSun)"/><path d="M10 216 L10 150 Q120 110 200 150 T390 140 V216Z" fill="#12052a"/><rect x="180" y="226" width="40" height="24" fill="#2a2a3a"/>`), { left: 600, top: 830, opacity: 0 });
  // the year card + the boy who grows up
  const T0 = S(4), Y0 = W(4, 'তখন') - .1, Y1 = W(4, 'চাকরি') - .3;
  const yr = E(c, 'a', `<div style="padding:14px 40px 8px;border-radius:22px;background:#12052a;border:4px solid #ffc93c;box-shadow:0 0 30px rgba(255,201,60,.5);font:800 96px/1 var(--font-bn-display);color:#ffc93c"><span class="n">২০১৩</span></div>`, { left: 80, top: 300 });
  const yv = { v: 2013 }; tl.to(yv, { v: 2026, duration: Y1 - Y0, ease: 'power1.inOut' }, Y0); binds.push(() => { $('.n', yr).textContent = bn(Math.round(yv.v)); });
  for (let i = 0; i < 13; i++) sfx(Y0 + i * (Y1 - Y0) / 13, 'flip');
  const hero = Wd.plane(.7), kidW = E(hero, 'a', '', { left: 170, top: 0, width: 0, height: 0 });
  const kid = actor(hero, 170, { top: 'kurta', c1: '#f4f6fb', low: 'pants', c2: '#24397a', hair: 'short', skin: '#a8673e', expr: 'happy', pose: 'hold', holdR: '<g transform="translate(-26 -40)"><rect width="52" height="66" rx="6" fill="#2a0f52"/><rect x="6" y="6" width="40" height="30" fill="#ff7a3d"/><text x="26" y="56" text-anchor="middle" font-family="Unbounded" font-weight="900" font-size="13" fill="#fff">GTA V</text></g>' }, { left: 230, top: 1250 - 323 });
  const teen = actor(hero, 205, { top: 'kurta', c1: '#ff4fa3', low: 'pants', c2: '#2a2a3a', hair: 'short', skin: '#a8673e', expr: 'calm', pose: 'down' }, { left: 210, top: 1250 - 390, opacity: 0 });
  const man = actor(hero, 240, { top: 'suit', c1: '#3a5aa0', low: 'pants', c2: '#1e2440', hair: 'short', must: 1, skin: '#a8673e', expr: 'happy', pose: 'hold', holdR: '<g transform="translate(-30 -6)"><rect width="60" height="44" rx="6" fill="#2a2a3a"/><rect x="6" y="6" width="48" height="26" rx="3" fill="#5a78c4"/></g>' }, { left: 195, top: 1250 - 456, opacity: 0 });
  const manSad = actor(hero, 240, { top: 'suit', c1: '#3a5aa0', low: 'pants', c2: '#1e2440', hair: 'short', must: 1, skin: '#a8673e', expr: 'sad', pose: 'think' }, { left: 195, top: 1250 - 456, opacity: 0 });
  kid.breathe(tC, tD).blink(T0 + 1, T0 + 2.6); man.blink(Y1 + 1.4, Y1 + 3);
  const mid = (Y0 + Y1) / 2;
  tl.to(kid, { opacity: 0, duration: .35 }, mid - .2).to(teen, { opacity: 1, duration: .35 }, mid - .2).to(teen, { opacity: 0, duration: .35 }, Y1 - .15).to(man, { opacity: 1, duration: .35 }, Y1 - .15)
    .to(crt, { opacity: 0, duration: .3 }, Y1 - .15).to(flat, { opacity: 1, duration: .3 }, Y1 - .15);
  sfx(Y1, 'shine');
  const cls = chipN(c, 'ক্লাস সেভেন', { left: 90, top: 870 }, P.cyan, 34); popK(cls, W(4, 'ক্লাস') - .1); out(cls, Math.max(mid - .1, W(4, 'ক্লাস') + .7));
  const job = chipN(c, 'আজ চাকরিজীবী', { left: 70, top: 760 }, P.gold, 34); popK(job, W(4, 'চাকরি') + .05); out(job, S(5) - .1);
  // line 6 — 13 years, two delays, share price falls
  const T5 = S(5) - .15, P1 = W(5, 'পিছিয়েছে') - .1, P2 = W(5, 'দুবার') + .2, SP = W(5, 'শেয়ারের') - .1;
  tl.set(man, { opacity: 0 }, P1).set(manSad, { opacity: 1 }, P1);
  const y13 = plaqueN(c, '১৩ বছর!', { left: 560, top: 300, transform: 'rotate(5deg)' }, P.pink, '#fff', 76); stamp(y13, W(5, 'তেরো') - .1, 'impact');
  tl.to(yr, { opacity: 0, duration: .3 }, P1 - .3).to(y13, { opacity: 0, duration: .3 }, P1 - .3);
  const tlw = E(c, 'a', `<div style="position:relative;width:940px;height:170px">
      <div style="position:absolute;left:40px;right:40px;top:58px;height:8px;border-radius:4px;background:rgba(255,255,255,.35)"></div>
      ${[['২০২৫', 60], ['মে ২০২৬', 400], ['১৯ নভেম্বর ২০২৬', 770]].map(([s, x], i) => `<div style="position:absolute;left:${x - 22}px;top:40px;width:44px;height:44px;border-radius:50%;background:${i < 2 ? '#ff3b4e' : '#5dff7a'};box-shadow:0 0 20px ${i < 2 ? '#ff3b4e' : '#5dff7a'}"></div><div style="position:absolute;left:${x - 160}px;width:320px;top:100px;text-align:center;font:800 34px/1.2 var(--font-bn-display);color:#fff">${s}</div>`).join('')}</div>`, { left: 70, top: 280, opacity: 0 });
  tl.to(tlw, { opacity: 1, duration: .3 }, P1 - .3);
  const st1 = plaqueN(c, 'পিছিয়েছে!', { left: 110, top: 200, transform: 'rotate(-8deg)' }, P.red, '#fff', 46), st2 = plaqueN(c, 'আবার পিছিয়েছে!', { left: 400, top: 200, transform: 'rotate(6deg)' }, P.red, '#fff', 46);
  stamp(st1, P1); stamp(st2, P2); sfx(P1, 'siren'); sfx(P2, 'siren', { p: 1 });
  const chart = E(c, 'a', `<div style="position:relative;width:520px;height:250px;border-radius:24px;background:rgba(11,4,32,.85);border:3px solid rgba(255,59,78,.6)">${svg(520, '0 0 520 250', `<path class="ln" d="M30 70 L120 60 L170 150 L250 120 L330 118 L380 205 L470 190" stroke="#ff3b4e" stroke-width="9" fill="none" stroke-linejoin="round" stroke-dasharray="900" stroke-dashoffset="900"/>`, 'position:absolute;left:0;top:0')}
      <div style="position:absolute;left:138px;top:150px;font:800 34px/1 var(--font-bn-display);color:#ff6a78">−৮%</div><div style="position:absolute;left:360px;top:120px;font:800 34px/1 var(--font-bn-display);color:#ff6a78">−১০%</div>
      <div style="position:absolute;left:24px;top:14px;font:700 26px/1 var(--font-bn-display);color:#e8dcff">টেক-টুর শেয়ার (ঘোষণার দিন)</div></div>`, { left: 500, top: 560, opacity: 0 });
  tl.to(chart, { opacity: 1, duration: .3 }, SP - .2).to($('.ln', chart), { strokeDashoffset: 0, duration: 1.2, ease: 'power1.inOut' }, SP);
  sfx(SP + .3, 'fall'); sfx(SP + .9, 'fall', { p: 1 });
  tl.fromTo(Wd.cam, Wd.aim(540, 960, 1.04), Object.assign(Wd.aim(520, 980, 1.08), { duration: tD - tC, ease: 'sine.inOut' }), tC);
}

/* ═════════ D · why nobody forgot: trailers, views, people as the ad ═════════ */
{
  const tD = S(6) - .2, tE = S(9) - .2, c = D = scene('D', tD, tE, { pre: .3, post: .25, push: 1.03 }), Wd = world(c);
  whip(tD, C, D, 'left', .55);
  neonSky(Wd, { top: '#07021c', mid: '#24104a', low: '#5a1a8a', hor: '#c0207a', sx: 540, sy: 1150, ss: 420, cy0: 260, cy: 400 });
  E(Wd.plane(.2), 'a', skyline(1700, 520, 71, '#1a0838', .45), { left: -310, top: 1260 - 520 });
  E(Wd.plane(.5), 'a', '', { left: -300, top: 1250, width: 1680, height: 900, background: 'linear-gradient(#1a0a38,#0b0420 40%)' });
  fgStrip(Wd, 'crowd', 9, '#12052a', 'rgba(46,230,255,.5)');
  const Q = W(6, 'কেন') - .15, q = E(c, 'a', neonText('?', 460, P.cyan), { left: 0, width: 1080, top: 420, textAlign: 'center', transformOrigin: '50% 80%' });
  land(q, Q, -900, 'impact');
  const forgot = H(c, `<span style="color:#fff;text-shadow:0 0 18px #ff4fa3">তবুও মানুষ ভোলেনি</span>`, 300, 70); hIn(forgot, tD + .1, { st: .1 });
  // line 8 — the wall of phones + view counters
  const T7 = S(7) - .2, wall = E(c, 'a', '', { left: 0, top: 0, width: 1080, height: 1920 });
  tl.to([q, forgot], { opacity: 0, scale: .6, duration: .35, ease: 'power2.in' }, T7);
  const PH = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { const i = r * 4 + k, p = E(wall, 'a', phoneNeon(200, i), { left: 30 + k * 262 + (r % 2) * 20, top: 250 + r * 400, opacity: 0, transform: `rotate(${(rnd(i) - .5) * 8}deg)` }); PH.push(p);
    tl.fromTo(p, { opacity: 0, scale: .4, y: 80 }, { opacity: .9, scale: 1, y: 0, duration: .4, ease: 'back.out(2)', immediateRender: false }, T7 + .1 + rnd(i + 5) * .9); if (i % 3 === 0) sfx(T7 + .1 + rnd(i + 5) * .9, 'ding', { p: i % 2 }); }
  binds.push(t => PH.forEach((p, i) => { const pb = p.querySelector('.pb'); if (pb) pb.style.width = `${(((t * .2 + rnd(i)) % 1) * 100).toFixed(1)}%`; }));
  const dim = E(c, 'a', '', { left: 0, top: 0, width: 1080, height: 1920, background: 'rgba(11,4,32,.6)', opacity: 0 }); tl.to(dim, { opacity: 1, duration: .4 }, W(7, 'ইউটিউবেই') - .4);
  const card = (y, ttl, sub, to, wpx, col, t0, fmt) => { const el = E(c, 'a', `<div style="width:940px;padding:22px 30px 20px;border-radius:28px;background:rgba(11,4,32,.92);border:3px solid ${col};box-shadow:0 0 40px ${col}66">
      <div style="font:800 38px/1.2 var(--font-bn-display);color:#fff">${ttl} <span style="font:600 28px/1 var(--font-bn-display);color:#d8c8ff">${sub}</span></div>
      <div style="display:flex;align-items:center;gap:20px;margin-top:14px"><div class="br" style="height:48px;width:${wpx}px;border-radius:12px;background:${col};box-shadow:0 0 24px ${col};transform-origin:0 50%"></div><div class="n" style="font:800 54px/1 var(--font-bn-display);color:${col};white-space:nowrap">০</div></div></div>`, { left: 70, top: y, opacity: 0 });
    popK(el, t0 - .1, 'pop'); tl.fromTo($('.br', el), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power2.out', immediateRender: false }, t0); counter($('.n', el), 0, to, t0, 1, fmt); sfx(t0, 'count', { d: 1 }); return el; };
  card(330, 'ট্রেলার ১', '· শুধু ইউটিউব · ২৪ ঘণ্টা', 9, 90 / 475 * 640, P.cyan, W(7, 'ইউটিউবেই') - .1, v => `${bn(v.toFixed(0))} কোটি+ ভিউ`);
  card(600, 'ট্রেলার ২', '· সব প্ল্যাটফর্ম · ২৪ ঘণ্টা', 47.5, 640, P.pink, W(7, 'দ্বিতীয়টা') - .1, v => `${bn(v.toFixed(1))} কোটি ভিউ`);
  const s2 = E(c, 'a', srcChip('সূত্র: গিনেস (ট্রেলার ১) · রকস্টার গেমস (ট্রেলার ২)'), { left: 0, width: 1080, top: 880, textAlign: 'center', opacity: 0 }); tl.to(s2, { opacity: 1, duration: .4 }, W(7, 'সাড়ে') + .3);
  // line 9 — likes, hearts, shares erupt; people become the ad
  const T8 = S(8) - .2, IC = ['heart', 'like', 'share', 'heart', 'like'];
  for (let i = 0; i < 30; i++) { const ic = E(c, 'a', ICN[IC[i % 5]](56 + rnd(i) * 40), { left: 60 + rnd(i + 1) * 920, top: 1300, opacity: 0 }), t0 = T8 + rnd(i + 2) * 1.8;
    tl.fromTo(ic, { opacity: 1, y: 0, scale: .4 }, { opacity: 0, y: -900 - rnd(i + 3) * 400, scale: 1.2, duration: 1.8, ease: 'power1.out', immediateRender: false }, t0); }
  sfx(T8, 'bubble'); sfx(T8 + .5, 'pop', { p: 1 }); sfx(T8 + .9, 'pop', { p: 2 });
  const megs = [0, 1, 2].map(i => { const m = E(c, 'a', ICN.megaphone(150), { left: 120 + i * 300, top: 1120, transform: `rotate(${-20 + i * 20}deg)` }); popK(m, W(8, 'নিজেরাই') - .2 + i * .1, i ? null : 'horn'); return m; });
  const ad = plaqueN(c, 'মানুষই বিজ্ঞাপন!', { left: 0, width: 1080, top: 960, textAlign: 'center' }, P.gold, '#12052a', 70); ad.firstChild.style.display = 'inline-block'; stamp(ad, W(8, 'বিজ্ঞাপন।') - .1);
  tl.to([wall, dim], { opacity: .25, duration: .4 }, T8);
  tl.fromTo(Wd.cam, Wd.aim(540, 960, 1), Object.assign(Wd.aim(540, 960, 1.06), { duration: tE - tD, ease: 'sine.inOut' }), tD);
}

/* ═════════ E · $10 more than most big games — still 3.25 crore copies before launch ═════════ */
{
  const tE = S(9) - .2, tF = S(11) - .2, c = E1 = scene('E', tE, tF, { pre: .3, post: .25, push: 1.03 }), Wd = world(c);
  whip(tE, D, E1, 'up', .55);
  // a neon game store
  const back = Wd.plane(.1, { left: -100, top: -100, width: 1280, height: 2120 });
  E(back, 'a', '', { left: 0, top: 0, width: 1280, height: 2120, background: 'radial-gradient(circle at 50% 30%,#3a1570,#1a0838 55%,#0b0420)' });
  const sh = Wd.plane(.35);
  [470, 760, 1050].forEach((y, r) => { E(sh, 'a', '', { left: -100, top: y, width: 1280, height: 22, borderRadius: 6, background: '#ff4fa3', boxShadow: '0 0 24px rgba(255,79,163,.6)' });
    for (let k = 0; k < 7; k++) E(sh, 'a', `<div style="width:130px;height:170px;border-radius:10px;background:linear-gradient(${['#2a4a8a', '#5a2a7a', '#1a6a6a', '#7a2a3a'][(k + r) % 4]},#12052a);border:3px solid rgba(255,255,255,.15)"></div>`, { left: -60 + k * 175, top: y - 175, opacity: .55 }); });
  const T9 = S(9), other = E(c, 'a', '', { left: 120, top: 470 }), gta = E(c, 'a', '', { left: 590, top: 470 });
  E(other, 'a', `<div style="width:300px;height:380px;border-radius:18px;background:linear-gradient(#2a4a8a,#12052a);border:4px solid rgba(255,255,255,.3);display:grid;place-items:center;font:800 40px/1.2 var(--font-bn-display);color:#d8e4ff;text-align:center">বেশিরভাগ<br>বড় গেম</div>`, { left: 0, top: 0 });
  E(gta, 'a', gameBox(300), { left: 0, top: 0 });
  const tg1 = E(other, 'a', priceTag(240, '$৬৯.৯৯', P.cyan), { left: 30, top: 400, transformOrigin: '0 50%' }), tg2 = E(gta, 'a', priceTag(240, '$৭৯.৯৯', P.gold), { left: 30, top: 400, transformOrigin: '0 50%' });
  popK(other, T9 - .1, 'pop'); popK(gta, T9 + .2, 'pop');
  tl.fromTo([tg1, tg2], { rotation: -30 }, { rotation: 6, duration: 1, ease: 'elastic.out(1,.4)', immediateRender: false }, T9 + .4);
  const plus = plaqueN(c, '+$১০', { left: 800, top: 380, transform: 'rotate(8deg)' }, P.red, '#fff', 66); stamp(plus, W(9, 'দশ') - .1, 'deny');
  // line 11 — the pre-order queue + counter
  const T10 = S(10) - .2, Q0 = W(10, 'বিক্রি') - .2;
  tl.to([other, gta, plus], { y: -320, scale: .55, opacity: 0, duration: .6, ease: 'power3.in' }, T10);
  const q = E(c, 'a', '', { left: 0, top: 0, width: 1080, height: 1920 });
  const PP = Array.from({ length: 14 }, (_, i) => E(q, 'a', silhouette(110 + (i % 3) * 14, ['#2a1450', '#3a1a60', '#22104a'][i % 3], [P.pink, P.cyan, P.gold][i % 3], i % 2 === 0), { left: 1100 + i * 92, top: 1000 + (i % 2) * 20, opacity: 0 }));
  PP.forEach((p, i) => { tl.set(p, { opacity: 1 }, T10); tl.fromTo(p, { x: 0 }, { x: -1180 + i * 0, duration: 1.6 + i * .04, ease: 'power2.out', immediateRender: false }, T10 + i * .05); tl.to(p, { y: -10, duration: .14, yoyo: true, repeat: 9, ease: 'sine.inOut' }, T10 + i * .05); });
  const cnt = E(c, 'a', `<div style="text-align:center;font:900 116px/1 var(--font-bn-display);color:#5dff7a;text-shadow:0 8px 0 #04260e,0 0 40px rgba(93,255,122,.5)"><span class="n">০</span></div><div style="text-align:center;margin-top:10px;font:800 46px/1.2 var(--font-bn-display);color:#fff">কপি · <span style="color:#ffc93c">মুক্তির আগেই</span></div>`, { left: 0, width: 1080, top: 560, opacity: 0 });
  tl.to(cnt, { opacity: 1, duration: .3 }, Q0); counter($('.n', cnt), 0, 32500000, Q0, 1.6, v => bnIN(v)); sfx(Q0, 'count', { d: 1.6 }); sfx(Q0 + 1.6, 'success');
  for (let i = 0; i < 10; i++) { const ct = E(c, 'a', ICN.cart(70), { left: 80 + rnd(i + 70) * 900, top: 420 + rnd(i + 71) * 120, opacity: 0 }); popK(ct, Q0 + .2 + i * .14, i % 3 ? null : 'pop'); }
  const s3 = E(c, 'a', srcChip('সূত্র: টেক-টু ইন্টারঅ্যাকটিভ · দাম: স্ট্যান্ডার্ড সংস্করণ'), { left: 0, width: 1080, top: 860, textAlign: 'center', opacity: 0 }); tl.to(s3, { opacity: 1, duration: .4 }, Q0 + 1.7);
  tl.fromTo(Wd.cam, Wd.aim(540, 960, 1.05), Object.assign(Wd.aim(540, 960, 1), { duration: tF - tE, ease: 'sine.inOut' }), tE);
}

/* ═════════ F · the real game: GTA V's 23 crore copies + online money → a whole business ═════════ */
{
  const tF = S(11) - .2, tG = S(13) - .2, c = F1 = scene('F', tF, tG, { pre: .3, post: .25, push: 1.03 }), Wd = world(c);
  iris(tF, F1, 540, 960, .55);
  neonSky(Wd, { top: '#07021c', mid: '#1e0b3d', low: '#3a1570', hor: '#7a1a6a', sun: false, stars: 110, starY: 1300 });
  E(Wd.plane(.2), 'a', skyline(1700, 560, 113, '#1a0838', .35), { left: -310, top: 1260 - 560 });
  const gr = Wd.plane(.4); E(gr, 'a', '', { left: -300, top: 1250, width: 1680, height: 900, background: 'linear-gradient(#1a0a38,#0b0420 40%)' });
  const grid = E(gr, 'a', svg(1680, '0 0 1680 400', Array.from({ length: 22 }, (_, i) => `<path d="M840 0 L${i * 80 - 40} 400" stroke="#ff4fa3" stroke-opacity=".35" stroke-width="2"/>`).join('')), { left: -300, top: 1250 });
  const hz = Array.from({ length: 6 }, (_, i) => E(gr, 'a', '', { left: -300, top: 0, width: 1680, height: 2, background: 'rgba(255,79,163,.4)' }));
  binds.push(t => hz.forEach((h, i) => { const k = ((t * .35 + i / 6) % 1); h.style.transform = `translateY(${1250 + k * k * 400}px)`; h.style.opacity = k; }));
  const ttl = E(c, 'a', neonBn('আসল খেলা শুরু এখন', 78, P.pink), { left: 0, width: 1080, top: 300, textAlign: 'center' }); flickerOn(ttl, S(11) - .1); tl.to(ttl, { opacity: 0, y: -60, duration: .35 }, S(12) - .5);
  // left: the GTA V disc tower (23 crore+ copies)
  const T11 = S(11), DC = W(11, 'তেইশ') - .3, tw = E(c, 'a', '', { left: 70, top: 0, width: 260, height: 1240 });
  for (let i = 0; i < 16; i++) { const d = E(tw, 'a', svg(240, '0 0 240 46', `<ellipse cx="120" cy="23" rx="118" ry="20" fill="${i % 2 ? '#c9d2e0' : '#e8eef6'}"/><ellipse cx="120" cy="23" rx="30" ry="6" fill="#12052a"/><ellipse cx="90" cy="18" rx="40" ry="5" fill="#fff" opacity=".5"/>`), { left: 10, top: 1190 - i * 32, opacity: 0 });
    tl.fromTo(d, { opacity: 1, y: -700 }, { y: 0, duration: .35, ease: 'power2.in', immediateRender: false }, DC + i * .07); if (i % 4 === 0) sfx(DC + .3 + i * .07, 'plop', { p: i % 3 }); }
  const tl1 = E(c, 'a', `<div style="width:300px;text-align:center"><div style="font:800 52px/1 var(--font-bn-display);color:#2ee6ff;text-shadow:0 0 20px #2ee6ff">২৩ কোটি+</div><div style="font:700 30px/1.2 var(--font-bn-display);color:#fff">কপি · জিটিএ ফাইভ</div></div>`, { left: 50, top: 600, opacity: 0 });
  tl.to(tl1, { opacity: 1, duration: .3 }, DC + 1.1);
  // middle: the online-mode money pipe (2013 → 2026)
  const OM = W(11, 'অনলাইন') - .2, pipe = E(c, 'a', `<div style="position:relative;width:440px;height:90px"><div style="position:absolute;left:0;right:0;top:20px;height:50px;border-radius:25px;background:linear-gradient(#5a6a98,#2a3058);box-shadow:0 0 24px rgba(46,230,255,.4)"></div>
      <div style="position:absolute;left:0;right:0;top:-46px;text-align:center;font:800 34px/1 var(--font-bn-display);color:#fff">অনলাইন মোড</div><div style="position:absolute;left:0;top:80px;font:700 26px/1 var(--font-bn-display);color:#d8c8ff">২০১৩</div><div style="position:absolute;right:0;top:80px;font:700 26px/1 var(--font-bn-display);color:#d8c8ff">২০২৬</div></div>`, { left: 330, top: 860, opacity: 0 });
  tl.to(pipe, { opacity: 1, duration: .3 }, OM);
  const COINS = Array.from({ length: 12 }, (_, i) => E(c, 'a', coin(40), { left: 330, top: 885, opacity: 0 }));
  binds.push(t => COINS.forEach((k, i) => { if (t < OM + .2) { k.style.opacity = 0; return; } const s = ((t - OM) * .55 + i / 12) % 1; k.style.opacity = Math.min(1, s * 6, (1 - s) * 6); k.style.transform = `translateX(${s * 420}px) rotate(${s * 720}deg)`; }));
  sfx(OM + .3, 'coin'); sfx(OM + .8, 'coin', { p: 1 }); sfx(OM + 1.3, 'coin', { p: 2 });
  // right: the business tower rising floor by floor
  const BZ = S(12) - .1, bt = E(c, 'a', '', { left: 790, top: 0, width: 240, height: 1240 });
  for (let i = 0; i < 12; i++) { const f = E(bt, 'a', `<div style="width:220px;height:54px;border-radius:6px;background:linear-gradient(90deg,#2a1450,#4a1d86);border-top:4px solid #ffc93c;display:flex;gap:8px;padding:10px 12px;box-sizing:border-box">${[0, 1, 2, 3, 4].map(k => `<i style="flex:1;border-radius:3px;background:${(i + k) % 3 ? '#ffe08a' : '#8ff3ff'};opacity:.85"></i>`).join('')}</div>`, { left: 10, top: 1186 - i * 58, opacity: 0 });
    tl.fromTo(f, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: .18, ease: 'back.out(2)', immediateRender: false }, OM + .6 + i * .12); }
  sfx(OM + .6, 'windup');
  const roof = E(bt, 'a', `<div style="width:240px;text-align:center;font:800 40px/1 var(--font-bn-display);color:#ffc93c;text-shadow:0 0 24px rgba(255,201,60,.7)">ব্যবসা</div>`, { left: 0, top: 440, opacity: 0 }); tl.to(roof, { opacity: 1, duration: .3 }, OM + 2.1); sfx(OM + 2.1, 'ding');
  // line 13 — one game → a whole business
  const eq = E(c, 'a', `<div style="display:flex;align-items:center;justify-content:center;gap:24px"><span style="padding:12px 30px 6px;border-radius:20px;background:#12052a;border:3px solid #2ee6ff;font:800 50px/1.2 var(--font-bn-display);color:#fff">১টা গেম</span><span style="font:900 70px/1 var(--font-en-display);color:#ffc93c">→</span><span style="padding:12px 30px 6px;border-radius:20px;background:#ffc93c;font:800 50px/1.2 var(--font-bn-display);color:#12052a">আস্ত একটা ব্যবসা</span></div>`, { left: 0, width: 1080, top: 300, opacity: 0 });
  popK(eq, BZ, 'success');
  tl.fromTo(Wd.cam, Wd.aim(540, 960, 1.04), Object.assign(Wd.aim(540, 960, 1), { duration: tG - tF, ease: 'sine.inOut' }), tF);
}

/* ═════════ G · the lesson — don't rush; build something worth waiting for. Then: your turn ═════════ */
{
  const tG = S(13) - .2, tL = LOGO_AT, c = G1 = scene('G', tG, tL, { pre: .3, post: .55, push: 1.03 }), Wd = world(c);
  whip(tG, F1, G1, 'left', .55);
  neonSky(Wd, { sx: 540, sy: 1120, ss: 620, cy0: 300, cy: 500 });
  E(Wd.plane(.2), 'a', skyline(1700, 500, 91, '#24104a', .35), { left: -310, top: 1180 - 500 });
  ocean(Wd.plane(.35), 1180, 160, 540);
  E(Wd.plane(.5), 'a', '', { left: -300, top: 1330, width: 1680, height: 900, background: 'linear-gradient(#2a1450,#0b0420 40%)' });
  const pal = Wd.plane(.85); [[-120, 760, 340], [860, 800, 320]].forEach(([x, y, w]) => { const pm = E(pal, 'a', palm(w, '#12052a'), { left: x, top: y, transformOrigin: '50% 100%' }); binds.push(t => { pm.style.transform = `rotate(${Math.sin(t * .9 + x) * 1.6}deg)`; }); });
  fgStrip(Wd, 'grass', 21, '#0b0420', 'rgba(255,201,60,.4)');
  // line 14 — hourglass (patience) + the lesson banner
  const T13 = S(13), hg = E(c, 'a', hourglass(220), { left: 430, top: 520, transformOrigin: '50% 50%' }), top = hg.querySelector('.top'), bot = hg.querySelector('.bot');
  [top, bot].forEach(p => { p.style.transformBox = 'fill-box'; p.style.transformOrigin = '50% 100%'; });
  binds.push(t => { const k = Math.max(0, Math.min(1, (t - T13) / 3)); top.style.transform = `scaleY(${1 - k * .85})`; bot.style.transform = `scaleY(${.15 + k * .85})`; });
  popK(hg, T13 - .1, 'pop'); sfx(T13 + .2, 'ticks');
  const rush = plaqueN(c, '✕ তাড়াহুড়ো', { left: 90, top: 330, transform: 'rotate(-6deg)' }, P.red, '#fff', 50); stamp(rush, W(13, 'তাড়াহুড়ো') - .1, 'deny');
  const wait = plaqueN(c, '✓ অপেক্ষা করার মতো জিনিস', { left: 300, top: 900, transform: 'rotate(4deg)' }, P.money, '#04260e', 46); stamp(wait, W(13, 'অপেক্ষা') - .1, 'ding');
  const L14 = S(14) - .2;
  tl.to([hg, rush, wait], { opacity: 0, y: -120, scale: .8, duration: .45, ease: 'power2.in' }, L14);
  const bn1 = E(c, 'a', banner('শিক্ষা', 'দাম বাড়লেও মানুষ কেনে · মানুষই হয় বিজ্ঞাপন'), { left: 0, top: 420, opacity: 0 });
  tl.fromTo(bn1, { opacity: 0, scaleY: 0 }, { opacity: 1, scaleY: 1, duration: .45, ease: 'back.out(1.8)', immediateRender: false }, L14 + .1); sfx(L14 + .1, 'success');
  sparkles(c, 10, 120, 360, 840, 360, L14 + .3, S(15), 5, '#ffe08a');
  const up = E(c, 'a', `<div style="display:flex;align-items:center;gap:14px"><div>${priceTag(220, '$৭৯.৯৯', P.gold)}</div>${svg(90, '0 0 60 90', '<path d="M30 4 L56 40 H40 V86 H20 V40 H4Z" fill="#5dff7a"/>')}</div>`, { left: 90, top: 780, opacity: 0 }); popK(up, W(14, 'দাম') - .1, 'coin');
  const crowd = E(c, 'a', '', { left: 560, top: 720, width: 480, height: 420, opacity: 0 });
  [0, 1, 2, 3].forEach(i => { E(crowd, 'a', silhouette(100, '#2a1450', [P.pink, P.cyan, P.gold, P.pink][i], false), { left: i * 110, top: 140 + (i % 2) * 20 }); E(crowd, 'a', ICN.megaphone(90), { left: i * 110 + 30, top: 70 + (i % 2) * 20, transform: 'rotate(-25deg)' }); });
  tl.to(crowd, { opacity: 1, duration: .3 }, W(14, 'মানুষই') - .2); sfx(W(14, 'মানুষই'), 'horn');
  tl.to([up, crowd], { opacity: 0, duration: .3 }, S(15) - .3);
  // line 16 — রাফি finally plays; comments pop
  const L15 = S(15) - .2, room = E(c, 'a', '', { left: 0, top: 0, width: 1080, height: 1920, opacity: 0 });
  tl.to(bn1, { opacity: 0, y: -100, duration: .4 }, L15).to(room, { opacity: 1, duration: .4 }, L15);
  E(room, 'a', '', { left: 120, top: 980, width: 840, height: 170, borderRadius: '40px 40px 20px 20px', background: 'linear-gradient(#5a2a8a,#3a1a60)', boxShadow: '0 20px 40px rgba(0,0,0,.5)' });
  E(room, 'a', '', { left: 150, top: 920, width: 780, height: 90, borderRadius: 30, background: '#6a3a9a' });
  const raf = actor(room, 250, { top: 'kurta', c1: '#2ee6ff', low: 'pants', c2: '#1e2440', hair: 'short', must: 1, skin: '#a8673e', expr: 'happy', pose: 'up', holdR: '<g transform="translate(-28 -10)"><path d="M4 14 Q6 2 18 2 H38 Q50 2 52 14 Q54 28 44 26 L38 20 H18 L12 26 Q2 28 4 14Z" fill="#12052a"/><circle cx="40" cy="12" r="3" fill="#ff4fa3"/><circle cx="16" cy="12" r="3" fill="#2ee6ff"/></g>' }, { left: 415, top: 1150 - 475 });
  raf.blink(L15 + .6, L15 + 2.2); { const n = Math.round((tL - L15 - .3) / .5); tl.to(raf, { y: -40, duration: .25, yoyo: true, repeat: Math.max(1, n * 2 - 1), ease: 'power1.out' }, L15 + .3); }
  burst(c, 540, 700, L15 + .3, 30, [P.pink, P.cyan, P.gold, '#fff'], 420); sfx(L15 + .3, 'success');
  const CM = [['আমিও ১৩ বছর অপেক্ষা করেছি!', 80, 300, P.cyan], ['পুরো ছোটবেলা গেল!', 560, 430, P.pink], ['স্কুল থেকে অফিস!', 120, 560, P.gold]];
  CM.forEach(([s, x, y, col], i) => { const b = E(c, 'a', `<div style="display:flex;gap:12px;align-items:center;padding:12px 22px 8px;border-radius:22px;background:#fff;box-shadow:0 10px 24px rgba(0,0,0,.4);border-left:8px solid ${col}"><i style="width:44px;height:44px;border-radius:50%;background:${col};display:block;flex:none"></i><span style="font:700 34px/1.2 var(--font-bn-display);color:#12052a;white-space:nowrap">${s}</span></div>`, { left: x, top: y });
    popK(b, W(15, 'অপেক্ষা') - .4 + i * .35, 'bubble'); });
  const cta = plaqueN(c, 'কমেন্টে জানান!', { left: 0, width: 1080, top: 1210, textAlign: 'center' }, P.pink, '#fff', 60); cta.firstChild.style.display = 'inline-block'; stamp(cta, W(15, 'কমেন্টে') - .1, 'pop');
  tl.fromTo(Wd.cam, Wd.aim(540, 960, 1.06), Object.assign(Wd.aim(540, 960, 1), { duration: tL - tG, ease: 'sine.inOut' }), tG);
}

/* ═════════ logo (built after fonts load) — neon theme ═════════ */
window.__afterFonts = () => {
  const c = scene('LOGO', T.c7, T.end + 1, { pre: .55, push: 1 }), t = T.c7;
  iris(t, c, 540, 1000, .55);
  tl.to(mood, { energy: 0, duration: .3 }, t - .3);
  const L = buildCaseStudiesLogo(c, { width: 900, cy: 900, theme: 'neon' });
  tl.add(L.timeline, t); binds.push(T2 => L.draw(T2 - t));
  L.cues.forEach(q => sfx(t + q.t, 'logo_' + q.name, q.p != null ? { p: q.p } : q.d ? { d: q.d } : undefined));
  const bnf = 'var(--font-bn-display)', gl = 'text-shadow:0 0 14px rgba(255,255,255,.85),0 0 32px rgba(255,79,163,.6)';
  L.sub.innerHTML = `<div class="ep" style="position:absolute;left:0;right:0;top:${L.top - 200}px;text-align:center"><span class="chip" style="font-size:36px;background:rgba(20,0,40,.4);color:#fff;border-color:#fff;${gl};box-shadow:0 0 24px rgba(255,79,163,.5)">এপিসোড ০৪ · জিটিএ সিক্স · টেক ও বিজনেস উইক</span></div>
    <div class="rl" style="position:absolute;left:340px;top:${L.bottom + 70}px;width:400px;height:4px;background:#fff;border-radius:4px;box-shadow:0 0 16px #fff"></div>
    <div class="by" style="position:absolute;left:0;right:0;top:${L.bottom + 96}px;text-align:center;font:800 44px/1.2 ${bnf};color:#fff;${gl}">বাকৃবি বিজনেস ক্লাবের আয়োজন</div>
    <div class="fu" style="position:absolute;left:0;right:0;top:${L.bottom + 166}px;text-align:center;font:600 28px/1.2 ${bnf};color:#fff;${gl}">বাংলাদেশ কৃষি বিশ্ববিদ্যালয় বিজনেস ক্লাব</div>
    <div class="fo" style="position:absolute;left:0;right:0;top:${L.bottom + 262}px;text-align:center;font:700 40px/1 ${bnf};color:#fff;${gl}">ফলো করুন — পরের কেস স্টাডি আসছে</div>`;
  const q = s => L.sub.querySelector(s);
  tl.fromTo(q('.rl'), { scaleX: 0 }, { scaleX: 1, duration: .6, ease: 'expo.out' }, t + 3.3)
    .fromTo(q('.by'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .6, ease: 'back.out(1.6)' }, t + 3.4)
    .fromTo(q('.fu'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .6 }, t + 3.7)
    .fromTo(q('.ep'), { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(1.6)' }, t + 3.6)
    .fromTo(q('.fo'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .5, ease: 'back.out(1.6)' }, t + 4.2);
};
