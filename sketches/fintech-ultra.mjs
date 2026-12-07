// Sketch: "Fintech Ultra" — dark 2026 product-site aesthetic + 3-click feasibility simulator.
export function render(d) {
  const e = d.esc, S = d.site, H = d.home, WA = d.wa(''), waBase = WA.split('?')[0];
  const wa = t => e(d.wa(t));
  const ico = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m6-6-6 6 6 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  const pIcons = [
    '<path d="M4 20V10l8-6 8 6v10M9 20v-6h6v6"/>',
    '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
    '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
  ];
  const svg = p => `<svg class="pi" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const divTitle = s => (d.divisions.find(x => x.slug === s) || {}).shortTitle || '';
  const dt = s => { const [y, m, dd] = String(s).split('-'); return dd ? `${+dd}.${+m}.${y}` : e(s); };

  const sims = [
    ['credit', 'גיוס אשראי לעסק', 'קרן בערבות מדינה, בנקאי או חוץ-בנקאי', '<path d="M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-6 10 6"/>'],
    ['consol', 'איחוד הלוואות ומשכנתא', 'הפחתת החזר חודשי ומינוף נכס', '<path d="M4 11 12 4l8 7v9H4z"/><path d="M9 20v-5h6v5"/>'],
    ['tender', 'מכרז רשות', 'מוכנות, ערבויות ולוחות זמנים', '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'],
  ];
  const opts = (name, label, list) => `<div class="og" role="radiogroup" aria-label="${label}" data-k="${name}"><span class="ol">${label}</span><div class="ob">${list.map((o, i) => `<button type="button" role="radio" aria-checked="false" data-v="${i}">${o}</button>`).join('')}</div></div>`;

  const css = `
:root{--bg:#060C17;--bg2:#0B1222;--ink:#EEF2FA;--mut:#9AA6BE;--line:rgba(255,255,255,.09);--gold:#B89655;--gold2:#E2C88E;--blue:#2F5BFF;--vio:#7B5CFF;--r:22px;--f:'Heebo',system-ui,sans-serif;--n:'Plus Jakarta Sans','Heebo',sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:84px}
body{font-family:var(--f);background:var(--bg);color:var(--ink);line-height:1.65;overflow-x:clip;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;cursor:pointer;background:none;border:0}
:focus-visible{outline:2px solid var(--gold2);outline-offset:3px;border-radius:8px}
.w{width:min(1200px,100% - 40px);margin-inline:auto}
.num,.n{font-family:var(--n);font-feature-settings:"tnum"}
.eb{font-family:var(--n);font-size:.72rem;letter-spacing:.18em;font-weight:700;color:var(--gold2);text-transform:uppercase}
h1,h2,h3{font-weight:800;letter-spacing:-.025em;line-height:1.08}
h2{font-size:clamp(2rem,5.4vw,3.6rem);margin:.4rem 0 1rem}
h3{font-size:1.25rem;line-height:1.3;letter-spacing:-.01em}
.lead{color:var(--mut);font-size:1.08rem;max-width:62ch}
section{position:relative;padding:clamp(72px,10vw,128px) 0}
.grad{background:linear-gradient(100deg,#fff 10%,var(--gold2) 55%,#9fb4ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.btn{display:inline-flex;align-items:center;gap:.55rem;padding:.9rem 1.4rem;border-radius:999px;font-weight:700;font-size:.98rem;transition:transform .2s,box-shadow .2s,background .2s;white-space:nowrap}
.btn svg{width:18px;height:18px}
.btn{max-width:100%}@media(max-width:520px){.btn{white-space:normal;text-align:center;line-height:1.3}.bar .btn{white-space:nowrap}}
.btn svg{flex:none}
.bp{background:linear-gradient(135deg,var(--gold2),var(--gold));color:#0B0F18;box-shadow:0 10px 30px -10px rgba(184,150,85,.7),inset 0 1px 0 rgba(255,255,255,.5)}
.bp:hover{transform:translateY(-2px);box-shadow:0 16px 40px -12px rgba(184,150,85,.9)}
.bg{border:1px solid var(--line);background:rgba(255,255,255,.04);backdrop-filter:blur(10px)}
.bg:hover{background:rgba(255,255,255,.09)}
.bw{background:#1FAF5A;color:#fff}.bw:hover{transform:translateY(-2px)}
.glass{background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(255,255,255,.02));border:1px solid var(--line);border-radius:var(--r);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);position:relative}
.glass::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;background:linear-gradient(150deg,rgba(255,255,255,.22),transparent 40%,rgba(184,150,85,.25));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.mesh{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.mesh i{position:absolute;border-radius:50%;filter:blur(90px);opacity:.55}
.mesh i:nth-child(1){width:52vw;height:52vw;background:#1D3FD8;top:-18vw;left:-12vw}
.mesh i:nth-child(2){width:34vw;height:34vw;background:var(--gold);top:10%;right:-10vw;opacity:.32}
.mesh i:nth-child(3){width:30vw;height:30vw;background:var(--vio);bottom:-10vw;left:30%;opacity:.3}
.anim .mesh i{animation:drift 22s ease-in-out infinite alternate}.anim .mesh i:nth-child(2){animation-duration:28s}.anim .mesh i:nth-child(3){animation-duration:34s}
@keyframes drift{to{transform:translate3d(6vw,4vw,0) scale(1.12)}}
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px);background-size:64px 64px;mask-image:radial-gradient(ellipse at 50% 30%,#000 10%,transparent 70%);opacity:.5;pointer-events:none}
.rel{position:relative;z-index:1}
/* header */
.back{display:block;text-align:center;font-size:.74rem;color:var(--mut);padding:.35rem;background:#03070F;opacity:.8}
.back:hover{color:var(--gold2)}
header.top{position:sticky;top:0;z-index:50;padding:.7rem 0}
.bar{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.55rem .6rem .55rem 1rem;border-radius:999px;background:rgba(9,15,29,.62);border:1px solid var(--line);backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4)}
.logo{display:flex;align-items:center;gap:.6rem;font-weight:800;font-size:1.02rem;white-space:nowrap}
.logo svg{width:30px;height:30px;flex:none}
nav.nv{display:none;gap:1.4rem;font-size:.92rem;color:var(--mut)}nav.nv a:hover{color:#fff}
.bar .btn{padding:.6rem 1.05rem;font-size:.88rem}
.bar .wa-s{display:none}
@media(min-width:980px){nav.nv{display:flex}.bar .wa-s{display:inline-flex}}
@media(max-width:420px){.logo span{font-size:.92rem}.bar .btn{padding:.55rem .8rem}}
/* hero */
.hero{padding:clamp(28px,5vw,64px) 0 clamp(64px,8vw,110px);min-height:calc(100svh - 70px)}
.hgrid{display:grid;gap:clamp(32px,4vw,56px);align-items:center}
@media(min-width:1020px){.hgrid{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)}}
.chip{display:inline-flex;align-items:center;gap:.5rem;padding:.4rem .85rem;border-radius:999px;font-size:.8rem;color:var(--gold2);background:rgba(184,150,85,.1);border:1px solid rgba(184,150,85,.3);max-width:100%}
.chip b{width:7px;height:7px;border-radius:50%;background:#3BE38A;box-shadow:0 0 0 4px rgba(59,227,138,.18);flex:none}
.hero h1{font-size:clamp(2.35rem,6.6vw,4.7rem);margin:1.1rem 0 1.2rem;font-weight:900;letter-spacing:-.035em}
.hero .lead{font-size:clamp(1rem,1.6vw,1.14rem)}
.hero .lead+.lead{margin-top:.6rem;font-size:.98rem}
.cta-row{display:flex;flex-wrap:wrap;gap:.7rem;margin-top:1.8rem}
.trust{display:flex;flex-wrap:wrap;gap:.5rem 1.2rem;margin-top:1.6rem;color:var(--mut);font-size:.84rem}
.trust span{display:inline-flex;align-items:center;gap:.4rem}.trust svg{width:16px;height:16px;color:var(--gold2)}
.eben{margin-top:1.4rem;font-size:.66rem;opacity:.65;overflow-wrap:anywhere}
/* simulator */
.sim{padding:clamp(18px,3vw,28px);box-shadow:0 40px 120px -40px rgba(47,91,255,.55),0 0 0 1px rgba(255,255,255,.03)}
.sim-h{display:flex;align-items:center;justify-content:space-between;gap:.8rem;margin-bottom:1rem}
.sim-h h2{font-size:1.18rem;margin:0;letter-spacing:-.01em}
.dots{display:flex;gap:6px;flex:none}.dots i{width:8px;height:8px;border-radius:99px;background:rgba(255,255,255,.18);transition:all .35s}
.dots i.on{width:26px;background:linear-gradient(90deg,var(--gold2),var(--gold))}
.stp{font-size:.78rem;color:var(--mut);font-family:var(--n)}
.panes{position:relative;min-height:340px}
.pane{display:none}
.js .pane.on{display:block;animation:pin .45s cubic-bezier(.2,.8,.2,1)}
@keyframes pin{from{opacity:0;transform:translateX(-18px)}to{opacity:1;transform:none}}
.pane h3{font-size:1.02rem;margin-bottom:.8rem;font-weight:700;outline:none}
.needs{display:grid;gap:.6rem}
.need{display:flex;align-items:center;gap:.9rem;text-align:start;padding:1rem;border-radius:16px;background:rgba(255,255,255,.035);border:1px solid var(--line);transition:all .2s;width:100%}
.need:hover,.need[aria-checked=true]{border-color:rgba(226,200,142,.55);background:rgba(184,150,85,.1);transform:translateY(-1px)}
.need .ic{width:44px;height:44px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(140deg,rgba(47,91,255,.35),rgba(123,92,255,.25));flex:none}
.need .ic svg{width:22px;height:22px}
.need b{display:block;font-size:1rem}.need small{color:var(--mut);font-size:.82rem}
.need .ar{margin-inline-start:auto;width:18px;height:18px;opacity:.5;flex:none}
.og{margin-bottom:1rem}.ol{display:block;font-size:.82rem;color:var(--mut);margin-bottom:.45rem}
.ob{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem}
.ob button{padding:.72rem .5rem;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.035);font-size:.9rem;font-weight:600;transition:all .18s}
.ob button:hover{background:rgba(255,255,255,.08)}
.ob button[aria-checked=true]{background:linear-gradient(135deg,rgba(226,200,142,.95),rgba(184,150,85,.95));color:#0B0F18;border-color:transparent}
.rg{margin-bottom:1rem}.rg label{display:flex;justify-content:space-between;font-size:.82rem;color:var(--mut);margin-bottom:.4rem}
.rg output{color:#fff;font-weight:700;font-family:var(--n)}
input[type=range]{width:100%;-webkit-appearance:none;appearance:none;height:6px;border-radius:99px;background:linear-gradient(to left,var(--gold) var(--p,50%),rgba(255,255,255,.12) var(--p,50%));direction:rtl}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px rgba(184,150,85,.35);cursor:grab}
input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:0;box-shadow:0 0 0 5px rgba(184,150,85,.35)}
.live{padding:.9rem 1rem;border-radius:14px;background:rgba(47,91,255,.1);border:1px solid rgba(110,140,255,.25);font-size:.9rem}
.live .k{font-size:.72rem;color:#AFC0FF;letter-spacing:.06em}
.live strong{display:block;font-size:1.12rem;margin:.15rem 0}
.live .meta{color:var(--mut);font-size:.8rem}
.meter{height:6px;border-radius:9px;background:rgba(255,255,255,.1);margin-top:.5rem;overflow:hidden}.meter i{display:block;height:100%;background:linear-gradient(90deg,#3BE38A,var(--gold2));transition:width .4s;width:0}
.disc{font-size:.72rem;color:var(--mut);margin-top:.75rem;opacity:.9}
.nav2{display:flex;justify-content:space-between;align-items:center;gap:.6rem;margin-top:1rem}
.lnk{display:inline-flex;align-items:center;gap:.35rem;font-size:.88rem;color:var(--mut);padding:.4rem .2rem}.lnk svg{width:16px;height:16px;transform:scaleX(-1)}.lnk:hover{color:#fff}
.btn[disabled]{opacity:.4;pointer-events:none}
.res{padding:1.2rem;border-radius:18px;background:linear-gradient(150deg,rgba(184,150,85,.18),rgba(47,91,255,.12));border:1px solid rgba(226,200,142,.35)}
.res .k{font-size:.74rem;color:var(--gold2)}.res h4{font-size:1.35rem;font-weight:800;margin:.2rem 0 .5rem;line-height:1.2}
.res ul{list-style:none;display:grid;gap:.35rem;font-size:.88rem;color:#D5DCEB}.res li{display:flex;gap:.45rem}.res li svg{width:16px;height:16px;color:var(--gold2);flex:none;margin-top:.25rem}
.res .btn{width:100%;justify-content:center;margin-top:1rem}
.nojs{display:block}.js .nojs{display:none}
/* stats bento */
.bento{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}
.tile{padding:clamp(18px,2.4vw,28px);overflow:hidden;transform-style:preserve-3d;transition:transform .25s ease,border-color .25s}
.tile:hover{border-color:rgba(226,200,142,.35)}
.tilt{transform:perspective(900px) rotateX(var(--rx,0)) rotateY(var(--ry,0))}
.tilt::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(420px circle at var(--mx,50%) var(--my,0%),rgba(255,255,255,.1),transparent 45%);pointer-events:none;opacity:0;transition:opacity .3s}
.tilt:hover::after{opacity:1}
.stat .v{font-size:clamp(2.4rem,6vw,4.2rem);font-weight:800;letter-spacing:-.04em;line-height:1}
.stat .v small{font-size:.38em;font-weight:700;color:var(--gold2);letter-spacing:0;font-family:var(--f)}
.stat p{color:var(--mut);font-size:.9rem;margin-top:.6rem}
@media(min-width:900px){.bento.st{grid-template-columns:1.4fr 1fr 1fr 1.2fr}.st .tile:first-child{background:linear-gradient(150deg,rgba(47,91,255,.28),rgba(255,255,255,.02))}}
/* approach strip */
.appr{display:grid;gap:14px;margin-top:14px}
@media(min-width:900px){.appr{grid-template-columns:repeat(3,minmax(0,1fr))}}
.appr .tile p{color:#C9D2E3;font-size:.95rem}.appr .tile .n{color:var(--gold2);font-weight:800;font-size:.8rem;display:block;margin-bottom:.4rem}
/* pillars */
.pb{display:grid;gap:14px}
@media(min-width:900px){.pb{grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:minmax(200px,auto)}.pb>:nth-child(1){grid-column:span 4;grid-row:span 2}.pb>:nth-child(2){grid-column:span 2}.pb>:nth-child(3){grid-column:span 2}.pb>:nth-child(4){grid-column:span 3}.pb>:nth-child(5){grid-column:span 3}}
.pill .pi{width:42px;height:42px;padding:9px;border-radius:12px;background:rgba(184,150,85,.14);color:var(--gold2);margin-bottom:1rem}
.pill p{color:var(--mut);font-size:.95rem;margin-top:.45rem}
.ph{min-height:260px;display:flex;flex-direction:column;justify-content:flex-end;background-size:cover;background-position:center}
.ph::before{display:none}
.ph .ov{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(0deg,rgba(6,12,23,.95) 10%,rgba(6,12,23,.2) 70%)}
.ph>*:not(.ov){position:relative}
.ph h3{font-size:clamp(1.5rem,3vw,2.2rem)}
/* letter (light) */
.light{background:#F4F1EA;color:#141A26}
.light .eb{color:#8A6D33}.light .lead{color:#545C6B}
.lgrid{display:grid;gap:clamp(28px,5vw,72px)}
@media(min-width:960px){.lgrid{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}}
.lphoto{border-radius:var(--r);overflow:hidden;aspect-ratio:4/5;position:relative;box-shadow:0 40px 80px -40px rgba(20,26,38,.5)}
.lphoto img{width:100%;height:100%;object-fit:cover}
.lphoto .tag{position:absolute;bottom:14px;inset-inline:14px;padding:.8rem 1rem;border-radius:14px;background:rgba(255,255,255,.78);backdrop-filter:blur(10px);font-size:.85rem;font-weight:600}
.letter p{font-size:clamp(1.02rem,1.5vw,1.14rem);line-height:1.85;margin-bottom:1.1rem;color:#2A3140}
.letter p:first-of-type::first-letter{font-size:3.2em;float:right;line-height:.9;margin-inline-end:.12em;font-weight:900;color:#8A6D33}
.sig{margin-top:1.6rem;padding-top:1.2rem;border-top:1px solid rgba(20,26,38,.14);display:flex;align-items:center;gap:1rem;flex-wrap:wrap}
.sig svg{width:120px;height:44px;color:#8A6D33}
.sig b{font-size:1rem}
/* divisions */
.db{display:grid;gap:14px}
@media(min-width:900px){.db{grid-template-columns:1.25fr 1fr;grid-template-rows:auto auto}.db>:first-child{grid-row:span 2}}
.dcard{display:flex;flex-direction:column;padding:0;overflow:hidden;min-height:320px}
.dcard .im{flex:1;min-height:180px;background-size:cover;background-position:center;position:relative}
.dcard .im::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#0B1222,transparent 70%)}
.dcard .bd{padding:clamp(18px,2.4vw,26px);position:relative}
.dcard .no{font-family:var(--n);font-weight:800;color:var(--gold2);font-size:.85rem}
.dcard h3{font-size:clamp(1.35rem,2.4vw,1.8rem);margin:.3rem 0 .5rem}
.dcard p{color:var(--mut);font-size:.94rem}
.dcard .btn{margin-top:1rem}
.dfull{margin-top:18px;border-radius:var(--r);border:1px solid var(--line);background:rgba(255,255,255,.025)}
.dfull>summary{list-style:none;cursor:pointer;padding:1.1rem 1.3rem;display:flex;align-items:center;gap:.9rem;font-weight:700}
.dfull>summary::-webkit-details-marker{display:none}
.dfull>summary .no{font-family:var(--n);color:var(--gold2)}
.dfull>summary .pl{margin-inline-start:auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.06);transition:transform .3s;flex:none}
.dfull>summary .pl svg{width:16px;height:16px}
.dfull[open]>summary .pl{transform:rotate(45deg)}
.dfull .in{padding:0 1.3rem 1.6rem}
.dfull .eb{display:block;margin-bottom:.4rem}
.dfull .ld{font-size:1.06rem;color:#D7DEEC;max-width:75ch;margin-bottom:1.4rem}
.prose{max-width:75ch;color:#C2CBDC}.prose h2{font-size:clamp(1.3rem,2.6vw,1.7rem);margin:1.6rem 0 .6rem;color:#fff}.prose h3{margin:1.2rem 0 .4rem;color:#fff}.prose p{margin-bottom:.9rem}.prose ul,.prose ol{padding-inline-start:1.2rem;margin-bottom:.9rem}.prose li{margin-bottom:.3rem}.prose a{color:var(--gold2);text-decoration:underline}.prose strong{color:#fff}
.svc{display:grid;gap:12px;margin:1.6rem 0}
@media(min-width:720px){.svc{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1080px){.svc{grid-template-columns:repeat(3,minmax(0,1fr))}}
.svc .tile h4{font-size:1.02rem;margin-bottom:.4rem}.svc .tile p{font-size:.88rem;color:var(--mut)}
.who{display:flex;flex-wrap:wrap;gap:.5rem;margin:.6rem 0 1.6rem;list-style:none}
.who li{padding:.5rem .9rem;border-radius:999px;border:1px solid var(--line);background:rgba(255,255,255,.04);font-size:.86rem}
h4.sh{font-size:1.05rem;margin:1.4rem 0 .5rem}
/* faq */
.qa{border-bottom:1px solid var(--line)}
.qa summary{list-style:none;cursor:pointer;display:flex;gap:1rem;align-items:center;padding:1.1rem 0;font-weight:700;font-size:1.02rem}
.qa summary::-webkit-details-marker{display:none}
.qa summary .pl{margin-inline-start:auto;flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);transition:transform .3s}.qa summary .pl svg{width:14px;height:14px}
.qa[open] summary .pl{transform:rotate(45deg);background:var(--gold);color:#0B0F18;border-color:transparent}
.qa p{color:var(--mut);padding:0 0 1.2rem;max-width:80ch}
/* method */
.steps{display:grid;gap:14px;counter-reset:s}
@media(min-width:900px){.steps{grid-template-columns:repeat(4,minmax(0,1fr))}}
.step .sn{font-family:var(--n);font-size:2.6rem;font-weight:800;line-height:1;background:linear-gradient(135deg,var(--gold2),rgba(184,150,85,.2));-webkit-background-clip:text;background-clip:text;color:transparent}
.step h3{margin:.8rem 0 .5rem;font-size:1.1rem}.step p{color:var(--mut);font-size:.9rem}
.fee{margin-top:14px;display:grid;gap:1.2rem;align-items:center;padding:clamp(20px,3vw,34px);background:linear-gradient(120deg,rgba(184,150,85,.2),rgba(47,91,255,.14) 60%,rgba(123,92,255,.14))}
@media(min-width:900px){.fee{grid-template-columns:auto 1fr auto}}
.fee .amt{font-family:var(--n);font-size:clamp(2.4rem,6vw,3.6rem);font-weight:800;letter-spacing:-.03em;line-height:1}
.fee .amt small{font-family:var(--f);font-size:.4em;color:var(--gold2)}
.fee p{color:#D5DCEB;font-size:.95rem}
/* cases */
.cases{display:grid;gap:14px}
@media(min-width:960px){.cases{grid-template-columns:repeat(3,minmax(0,1fr))}}
.case{display:flex;flex-direction:column}
.case .tg{font-size:.76rem;color:var(--gold2);font-weight:600}
.case h3{margin:.5rem 0 1rem;font-size:1.15rem}
.case dl{display:grid;gap:.8rem;font-size:.88rem;color:var(--mut);flex:1}
.case dt{color:#fff;font-weight:700;font-size:.78rem;letter-spacing:.04em;margin-bottom:.15rem}
.case .m{margin-top:1.2rem;padding-top:1rem;border-top:1px dashed var(--line)}
.case .m b{display:block;font-family:var(--n);font-size:2.2rem;font-weight:800;letter-spacing:-.03em;line-height:1.1}
.case .m span{font-size:.82rem;color:var(--mut)}
/* insights */
.ins{display:grid;gap:12px}
@media(min-width:820px){.ins{grid-template-columns:repeat(2,minmax(0,1fr))}}
.art{display:flex;flex-direction:column;gap:.5rem;padding:clamp(18px,2.4vw,24px);transition:transform .25s,border-color .25s}
.art:hover{transform:translateY(-3px);border-color:rgba(226,200,142,.4)}
.art .mt{display:flex;gap:.6rem;font-size:.76rem;color:var(--gold2);flex-wrap:wrap}.art .mt time{color:var(--mut);font-family:var(--n)}
.art h3{font-size:1.08rem}.art p{color:var(--mut);font-size:.88rem;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.art .go{font-size:.84rem;font-weight:700;display:inline-flex;gap:.35rem;align-items:center;margin-top:auto}.art .go svg{width:15px;height:15px}
.fq{display:grid;gap:clamp(24px,4vw,64px)}
@media(min-width:960px){.fq{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}}
/* contact */
.ct{padding:clamp(24px,4vw,56px);overflow:hidden}
.cg{display:grid;gap:clamp(24px,4vw,48px)}
@media(min-width:960px){.cg{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)}}
.cl{display:grid;gap:.7rem;list-style:none;margin-top:1.4rem}
.cl li{display:flex;gap:.8rem;align-items:center;padding:.9rem 1rem;border-radius:16px;background:rgba(255,255,255,.04);border:1px solid var(--line)}
.cl svg{width:22px;height:22px;color:var(--gold2);flex:none}.cl small{display:block;color:var(--mut);font-size:.76rem}.cl b{font-family:var(--n)}
.map{border-radius:var(--r);min-height:300px;background-size:cover;background-position:center;position:relative;overflow:hidden}
.map::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,12,23,.9),rgba(6,12,23,.15))}
.map .pc{position:absolute;bottom:18px;inset-inline:18px;z-index:1;padding:1rem;border-radius:16px;background:rgba(9,15,29,.7);backdrop-filter:blur(12px);border:1px solid var(--line)}
footer{padding:40px 0 110px;border-top:1px solid var(--line);color:var(--mut);font-size:.84rem}
footer .w{display:flex;flex-wrap:wrap;gap:1rem 2rem;justify-content:space-between}
.fab{position:fixed;bottom:18px;left:18px;z-index:60;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:#1FAF5A;color:#fff;box-shadow:0 14px 34px -8px rgba(31,175,90,.7)}
.fab svg{width:30px;height:30px}
.anim .fab::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #1FAF5A;animation:ping 2.4s infinite}
@keyframes ping{to{transform:scale(1.6);opacity:0}}
.mcta{position:fixed;bottom:18px;right:18px;left:90px;z-index:59;justify-content:center;display:flex}
@media(min-width:760px){.mcta{display:none}}
.hd{display:flex;flex-wrap:wrap;align-items:end;justify-content:space-between;gap:1rem;margin-bottom:clamp(28px,4vw,48px)}
.js .rv{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .8s cubic-bezier(.2,.8,.2,1)}
.js .rv.in{opacity:1;transform:none}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.js .rv{opacity:1;transform:none}.tilt{transform:none}}
`;

  const statTiles = d.stats.map(([n, suf, l]) => `<div class="glass tile stat tilt rv"><div class="v num"><span data-count="${+n}">${e(n)}</span><small>${e(suf)}</small></div><p>${e(l)}</p></div>`).join('');
  const appr = H.sub.slice(2).map((s, i) => `<div class="glass tile rv"><span class="n">0${i + 1} / ${['הפגישה', 'הנבחרת', 'התוצאה'][i] || ''}</span><p>${e(s)}</p></div>`).join('');
  const pillars = [`<div class="glass tile ph tilt rv" style="background-image:url('${e(d.img.board)}')"><div class="ov"></div><span class="eb">WHY US</span><h3>ארבעה עמודי תווך.<br><span class="grad">אחריות אחת.</span></h3><p style="color:#C9D2E3;margin-top:.5rem;max-width:44ch">${e(H.sub[1])}</p></div>`]
    .concat(H.pillars.map(([t, x], i) => `<div class="glass tile pill tilt rv">${svg(pIcons[i % 4])}<h3>${e(t)}</h3><p>${e(x)}</p></div>`)).join('');

  const divCards = d.divisions.map(v => `<article class="glass dcard tilt rv"><div class="im" style="background-image:url('${e(d.img[v.slug] || d.img.glass)}')"></div><div class="bd"><span class="no">${e(v.num)} — ${e(v.eyebrow)}</span><h3>${e(v.title)}</h3><p>${e(v.cardText)}</p><a class="btn bg" href="#d-${e(v.slug)}" data-open="d-${e(v.slug)}">לפרטי החטיבה המלאים ${ico.arrow}</a></div></article>`).join('');
  const divFull = d.divisions.map(v => `<details class="dfull" id="d-${e(v.slug)}"><summary><span class="no">${e(v.num)}</span><span>${e(v.title)}</span><span class="pl">${ico.plus}</span></summary><div class="in"><span class="eb">${e(v.eyebrow)}</span><p class="ld">${e(v.lead)}</p><div class="prose">${d.body(v.bodyHtml)}</div><h4 class="sh">שירותי החטיבה</h4><div class="svc">${v.services.map(s => `<div class="glass tile"><h4>${e(s.title)}</h4><p>${e(s.text)}</p></div>`).join('')}</div><h4 class="sh">למי זה מתאים</h4><ul class="who">${v.whoFor.map(w => `<li>${e(w)}</li>`).join('')}</ul><h4 class="sh">שאלות נפוצות — ${e(v.shortTitle)}</h4>${v.faq.map(q => `<details class="qa"><summary>${e(q.q)}<span class="pl">${ico.plus}</span></summary><p>${e(q.a)}</p></details>`).join('')}<div class="cta-row"><a class="btn bp" href="${wa(`שלום, אשמח לפגישת אבחון בנושא ${v.shortTitle} בפארק אפק`)}" target="_blank" rel="noopener">${ico.wa} לתיאום אבחון — ${e(v.shortTitle)}</a></div></div></details>`).join('');

  const steps = H.method.map(([t, x], i) => `<div class="glass tile step tilt rv"><div class="sn">0${i + 1}</div><h3>${e(t)}</h3><p>${e(x)}</p></div>`).join('');
  const cases = H.cases.map(c => `<article class="glass tile case tilt rv"><span class="tg">${e(c.tag)}</span><h3>${e(c.title)}</h3><dl><div><dt>האתגר</dt><dd>${e(c.challenge)}</dd></div><div><dt>המהלך</dt><dd>${e(c.move)}</dd></div><div><dt>התוצאה</dt><dd>${e(c.result)}</dd></div></dl><div class="m"><b class="grad">${e(c.metric)}</b><span>${e(c.metricLabel)}</span></div></article>`).join('');
  const arts = d.articles.map(a => `<a class="glass art rv" href="${e(d.articleUrl(a.slug))}"><div class="mt"><span>${e(divTitle(a.division))}</span><time datetime="${e(a.datePublished)}">${dt(a.datePublished)}</time></div><h3>${e(a.title)}</h3><p>${e(a.summary || a.description)}</p><span class="go">לקריאת הניתוח ${ico.arrow}</span></a>`).join('');
  const faq = H.faq.map(([q, a]) => `<details class="qa"><summary>${e(q)}<span class="pl">${ico.plus}</span></summary><p>${e(a)}</p></details>`).join('');

  const sim = `<div class="glass sim" id="sim" aria-labelledby="simT">
<div class="sim-h"><div><span class="eb">FEASIBILITY CHECK</span><h2 id="simT">בדיקת היתכנות מהירה ב-3 קליקים</h2></div><div><div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div><div class="stp" aria-live="polite" id="simStep">שלב 1 מתוך 3</div></div></div>
<p class="nojs lead" style="font-size:.95rem">הבדיקה האינטראקטיבית דורשת JavaScript. אפשר לפנות ישירות ולקבל הערכה ראשונית אישית:<br><br><a class="btn bw" href="${wa('שלום, אשמח לבדיקת היתכנות ראשונית ולפגישת אבחון בפארק אפק')}" target="_blank" rel="noopener">${ico.wa} בדיקת היתכנות בוואטסאפ</a></p>
<div class="panes">
<div class="pane on" data-p="0"><h3 tabindex="-1">מה הצורך שלכם?</h3><div class="needs" role="radiogroup" aria-label="סוג הצורך">${sims.map(([k, t, s, p]) => `<button type="button" class="need" role="radio" aria-checked="false" data-need="${k}"><span class="ic">${svg(p)}</span><span><b>${t}</b><small>${s}</small></span><svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="m15 6-6 6 6 6"/></svg></button>`).join('')}</div></div>
<div class="pane" data-p="1"><h3 tabindex="-1" id="s2h">פרטים בשתי שניות</h3>
<div data-f="credit">${opts('amt', 'היקף האשראי המבוקש', ['עד 500 אלף ₪', '0.5–2 מ׳ ₪', '2–5 מ׳ ₪', 'מעל 5 מ׳ ₪'])}${opts('to', 'מחזור שנתי', ['עד 2 מ׳ ₪', '2–10 מ׳ ₪', '10–50 מ׳ ₪', 'מעל 50 מ׳ ₪'])}</div>
<div data-f="consol"><div class="rg"><label for="rL">סך ההלוואות לאיחוד <output id="oL"></output></label><input type="range" id="rL" min="100000" max="3000000" step="50000" value="600000"></div><div class="rg"><label for="rV">שווי הנכס המשוער <output id="oV"></output></label><input type="range" id="rV" min="500000" max="8000000" step="100000" value="2500000"></div></div>
<div data-f="tender">${opts('ts', 'היקף המכרז (שנתי)', ['עד 1 מ׳ ₪', '1–5 מ׳ ₪', '5–20 מ׳ ₪', 'מעל 20 מ׳ ₪'])}${opts('dl', 'זמן עד מועד ההגשה', ['פחות משבועיים', '2–4 שבועות', 'חודש ומעלה', 'עוד לא פורסם'])}</div>
<div class="live" aria-live="polite" id="live"><span class="k">הערכה אינדיקטיבית</span><strong id="liveT">בחרו אפשרויות כדי לראות הערכה</strong><span class="meta" id="liveM"></span><div class="meter"><i id="liveBar"></i></div></div>
<p class="disc">הערכה ראשונית בלבד, אינה הצעה לאשראי או ייעוץ</p>
<div class="nav2"><button type="button" class="lnk" data-back>${ico.arrow} חזרה</button><button type="button" class="btn bp" id="toRes" disabled>לתוצאה ${ico.arrow}</button></div></div>
<div class="pane" data-p="2"><h3 tabindex="-1">התוצאה שלכם</h3><div class="res"><span class="k">מסלול מומלץ לבדיקה</span><h4 id="rT"></h4><ul id="rL2"></ul><a class="btn bw" id="rWa" href="${e(WA)}" target="_blank" rel="noopener">${ico.wa} שלחו לאמיתי בוואטסאפ</a></div><p class="disc">הערכה ראשונית בלבד, אינה הצעה לאשראי או ייעוץ. פגישת אבחון: ${e(d.fee.text)}, ${e(d.fee.note)}.</p><div class="nav2"><button type="button" class="lnk" data-back>${ico.arrow} שינוי נתונים</button><button type="button" class="lnk" data-reset>בדיקה חדשה</button></div></div>
</div></div>`;

  const js = String.raw`
(function(){
var R=document.documentElement;R.classList.add('js');
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!rm)R.classList.add('anim');
var WA=window.__WA;
function $(s,c){return (c||document).querySelector(s)}function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}
// reveal + counters
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;x.target.classList.add('in');io.unobserve(x.target);$$('[data-count]',x.target).forEach(count)})},{threshold:.15}):null;
function count(el){var t=+el.dataset.count;if(rm||!t){el.textContent=t;return}var s=null;function f(ts){s=s||ts;var p=Math.min((ts-s)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
$$('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
// tilt
if(!rm&&matchMedia('(pointer:fine)').matches)$$('.tilt').forEach(function(el){
 el.addEventListener('pointermove',function(ev){var r=el.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;el.style.setProperty('--ry',((x-.5)*7)+'deg');el.style.setProperty('--rx',((.5-y)*7)+'deg');el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%')});
 el.addEventListener('pointerleave',function(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
// open division details from cards / hash
function openD(id){var d=document.getElementById(id);if(d){d.open=true}}
$$('[data-open]').forEach(function(a){a.addEventListener('click',function(){openD(a.dataset.open)})});
if(location.hash.indexOf('#d-')===0)openD(location.hash.slice(1));
// ===== simulator =====
var sim=$('#sim');if(!sim)return;
var st={need:null,amt:null,to:null,ts:null,dl:null,L:600000,V:2500000},step=0;
var panes=$$('.pane',sim),dots=$$('.dots i',sim),toRes=$('#toRes');
var N={credit:'גיוס אשראי לעסק',consol:'איחוד הלוואות ומשכנתא',tender:'מכרז רשות'};
var LB={amt:['עד 500 אלף ₪','0.5–2 מ׳ ₪','2–5 מ׳ ₪','מעל 5 מ׳ ₪'],to:['עד 2 מ׳ ₪','2–10 מ׳ ₪','10–50 מ׳ ₪','מעל 50 מ׳ ₪'],ts:['עד 1 מ׳ ₪','1–5 מ׳ ₪','5–20 מ׳ ₪','מעל 20 מ׳ ₪'],dl:['פחות משבועיים','2–4 שבועות','חודש ומעלה','עוד לא פורסם']};
function money(n){return n>=1e6?'~'+(Math.round(n/1e5)/10)+' מ׳ ₪':'~'+Math.round(n/1e3)+' אלף ₪'}
function nis(n){return Math.round(n).toLocaleString('he-IL')+' ₪'}
function pmt(P,ratePct,years){var r=ratePct/1200,n=years*12;return P*r/(1-Math.pow(1+r,-n))}
function go(n){step=n;panes.forEach(function(p,i){p.classList.toggle('on',i===n)});dots.forEach(function(d,i){d.classList.toggle('on',i<=n)});$('#simStep').textContent='שלב '+(n+1)+' מתוך 3';
 if(n===1){$$('[data-f]',sim).forEach(function(f){f.hidden=f.dataset.f!==st.need});$('#s2h').textContent=N[st.need]+' — פרטים בשתי שניות';calc()}
 if(n===2)result();
 var h=panes[n].querySelector('h3');if(h)h.focus({preventScroll:true})}
// step 1
$$('.need',sim).forEach(function(b){b.addEventListener('click',function(){st.need=b.dataset.need;$$('.need',sim).forEach(function(x){x.setAttribute('aria-checked',x===b)});go(1)})});
// radio groups (click + arrow keys)
$$('.og',sim).forEach(function(g){var bs=$$('button',g);bs.forEach(function(b,i){b.tabIndex=i?-1:0;
 b.addEventListener('click',function(){pick(g,bs,i)});
 b.addEventListener('keydown',function(ev){var k=ev.key,j=null;if(k==='ArrowLeft'||k==='ArrowDown')j=(i+1)%bs.length;if(k==='ArrowRight'||k==='ArrowUp')j=(i-1+bs.length)%bs.length;if(j!==null){ev.preventDefault();pick(g,bs,j);bs[j].focus()}})})});
function pick(g,bs,i){st[g.dataset.k]=i;bs.forEach(function(x,j){x.setAttribute('aria-checked',j===i);x.tabIndex=j===i?0:-1});calc()}
// sliders
function sl(id,key,out){var r=$('#'+id);function u(){st[key]=+r.value;r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%');$('#'+out).textContent=money(st[key]);calc()}r.addEventListener('input',u);u()}
// pure logic, branch per need
function model(){var s=st;
 if(s.need==='credit'){if(s.amt===null||s.to===null)return null;
  var A=[.35,1.2,3.5,7][s.amt],T=[1.2,6,30,80][s.to],ratio=A/T,track,fit,pts;
  if(ratio>.45){track='שילוב: אשראי חוץ-בנקאי + השלמה בנקאית';fit=s.to>=2?60:48}
  else if(s.to<=1&&s.amt<=1){track='קרן בערבות מדינה';fit=s.to?80:70}
  else{track='אשראי בנקאי ייעודי (מסגרת / הלוואה לצמיחה)';fit=s.to>=2?86:74}
  pts=['יחס אשראי למחזור: '+Math.round(ratio*100)+'%'+(ratio>.45?' — גבוה, נדרש מבנה ביטחונות':' — בטווח סביר'),(s.to<=1?'מחזור עד 10 מ׳ — קרנות בערבות מדינה רלוונטיות לבדיקה':'מחזור גבוה — יכולת מיקוח מול בנקים ומממנים מוסדיים'),'נדרש: דוחות כספיים, תחזית תזרים ותמונת אובליגו'];
  return {t:track,m:'התאמה ראשונית: '+fit+'/100 · יחס אשראי/מחזור '+Math.round(ratio*100)+'%',bar:fit,pts:pts,
   msg:'גיוס אשראי לעסק, היקף '+LB.amt[s.amt]+', מחזור שנתי '+LB.to[s.to]+'. מסלול אינדיקטיבי: '+track}}
 if(s.need==='consol'){var L=s.L,V=s.V,ltv=L/V,rate=5.5,yrs=25,now=pmt(L,9.5,7),after=pmt(L,rate,yrs),save=Math.max(now-after,0),ok=ltv<=.5?'גבוהה':ltv<=.7?'בינונית':'נמוכה — נדרש מבנה חלופי';
  return {t:'החזר משוער אחרי איחוד: '+nis(after)+' לחודש',m:'הנחת עבודה: ריבית '+rate+'% ל-'+yrs+' שנה · מינוף (LTV) '+Math.round(ltv*100)+'% · היתכנות '+ok,bar:Math.max(15,Math.round(100-ltv*100)),
   pts:['המחשה מול הלוואות צרכניות (9.5% ל-7 שנים): '+nis(now)+' לחודש','פער חודשי אפשרי: כ-'+nis(save)+' (לפני עלויות והצמדה)','שיעור מימון: '+Math.round(ltv*100)+'%'+(ltv>.7?' — מעל הנהוג במשכנתא לכל מטרה':' — בטווח שבנקים בוחנים')],
   msg:'איחוד הלוואות, סך הלוואות '+money(L)+', שווי נכס '+money(V)+' (מינוף '+Math.round(ltv*100)+'%). החזר משוער להמחשה '+nis(after)+' לחודש'}}
 if(s.need==='tender'){if(s.ts===null||s.dl===null)return null;
  var sc=100-[0,8,16,24][s.ts]-[35,18,6,0][s.dl],items=[['איתנות פיננסית ומחזור כנדרש בתנאי הסף',s.ts<=1],['ערבות מכרז זמינה'+(s.ts>=2?' — בהיקף משמעותי, לתאם מסגרת מראש':''),s.dl>=1&&s.ts<=2],['עקביות מלאה בין המסמכים, ללא הסתייגויות',s.dl>=2],['שאלות הבהרה ותמחור אסטרטגי',s.dl>=1]];
  return {t:'ציון מוכנות: '+sc+'/100',m:sc>=75?'מוכנות טובה — זמן לבנות הצעה מנצחת':sc>=55?'מוכנות חלקית — נדרשת עבודה ממוקדת':'לחץ זמנים — חובה להתחיל מיד',bar:sc,
   pts:items.map(function(x){return (x[1]?'מוכן: ':'לבדיקה: ')+x[0]}),
   msg:'מכרז רשות, היקף '+LB.ts[s.ts]+', זמן להגשה: '+LB.dl[s.dl]+'. ציון מוכנות אינדיקטיבי '+sc+'/100'}}
 return null}
function calc(){var m=model();toRes.disabled=!m;$('#liveT').textContent=m?m.t:'בחרו אפשרויות כדי לראות הערכה';$('#liveM').textContent=m?m.m:'';$('#liveBar').style.width=(m?m.bar:0)+'%'}
function result(){var m=model();if(!m)return go(1);$('#rT').textContent=m.t;
 var ck='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 $('#rL2').innerHTML='';[m.m].concat(m.pts).forEach(function(p){var li=document.createElement('li');li.innerHTML=ck;var s=document.createElement('span');s.textContent=p;li.appendChild(s);$('#rL2').appendChild(li)});
 $('#rWa').href=WA+'?text='+encodeURIComponent('בדיקת היתכנות מהאתר: '+m.msg+' — אשמח לפגישת אבחון בפארק אפק')}
sl('rL','L','oL');sl('rV','V','oV');
toRes.addEventListener('click',function(){go(2)});
$$('[data-back]',sim).forEach(function(b){b.addEventListener('click',function(){go(step-1)})});
$$('[data-reset]',sim).forEach(function(b){b.addEventListener('click',function(){go(0)})});
window.__simModel=function(s){var o=st;st=Object.assign({},st,s);var r=model();st=o;return r};
})();`;

  return `<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>${e(H.title)} — סקיצת Fintech Ultra</title>
<meta name="description" content="${e(H.description)}">
<meta name="theme-color" content="#060C17">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet">
<style>${css}.fcard{display:flex;align-items:center;gap:14px;margin-top:1.4rem;padding:10px 18px 10px 10px;border-radius:999px;width:fit-content;max-width:100%}
.fcard img{width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:top center;border:2px solid var(--gold2);flex:none}
.fcard b{display:block;font-size:.95rem}.fcard small{display:flex;align-items:center;gap:6px;color:var(--gold2);font-size:.8rem;margin-top:2px}.fcard small svg{width:14px;height:14px}
.lphoto:has(img.pt){aspect-ratio:1/1;background:#05070c;align-self:start}.lphoto img.pt{object-position:top center}
.og{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px;margin-top:2rem}
.ob{margin:0;overflow:hidden;min-height:360px}.ob img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ob figcaption{position:absolute;inset-inline:0;bottom:0;padding:22px;background:linear-gradient(transparent,rgba(6,12,23,.92) 35%)}.ob figcaption p{color:#DDE3EE;margin-top:.4rem;font-size:.95rem;line-height:1.7}
.of{display:grid;grid-template-columns:1fr 1fr;gap:14px}.of .tile svg{width:30px;height:30px;padding:7px;border-radius:10px;background:rgba(226,200,142,.12);color:var(--gold2);box-sizing:content-box}.of .tile h3{font-size:1.02rem;margin-top:.6rem}.of .tile p{font-size:.86rem;color:var(--mut)}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:18px}
.gal figure,.aer{margin:0;position:relative;border-radius:var(--r);overflow:hidden;border:1px solid var(--line)}
.gal img{width:100%;aspect-ratio:3/2;object-fit:cover;display:block;transition:transform .6s}.gal figure:hover img{transform:scale(1.05)}
.gal figcaption,.aer figcaption{position:absolute;bottom:10px;inset-inline-start:10px;padding:5px 12px;border-radius:999px;background:rgba(6,12,23,.72);backdrop-filter:blur(8px);font-size:.8rem;font-weight:600}
.aer{margin-top:14px}.aer img{width:100%;height:clamp(180px,26vw,320px);object-fit:cover;display:block}
@media(max-width:900px){.og{grid-template-columns:1fr}.gal{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.of{grid-template-columns:1fr}.fcard b{font-size:.85rem}}
</style>
</head>
<body>
<a class="back" href="../">← חזרה לבחירת סקיצה</a>
<header class="top"><div class="w bar">
<a class="logo" href="#top" aria-label="${e(S.name)}"><svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E2C88E"/><stop offset="1" stop-color="#2F5BFF"/></linearGradient></defs><rect width="32" height="32" rx="10" fill="url(#lg)"/><path d="M9 23 16 8l7 15M11.8 18h8.4" fill="none" stroke="#060C17" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${e(S.name)}</span></a>
<nav class="nv" aria-label="ניווט ראשי"><a href="#divisions">חטיבות</a><a href="#method">שיטה</a><a href="#cases">תיקים</a><a href="#insights">תובנות</a><a href="#faq">שאלות</a><a href="#contact">צור קשר</a></nav>
<div style="display:flex;gap:.4rem"><a class="btn bg wa-s" href="${d.tel}">${ico.phone}<span class="num">${e(d.phone)}</span></a><a class="btn bp" href="#sim">בדיקת היתכנות</a></div>
</div></header>
<main id="top">
<section class="hero"><div class="mesh"><i></i><i></i><i></i></div><div class="grid-bg"></div>
<div class="w rel hgrid">
<div><span class="chip"><b></b>${e(S.tagline)}</span>
<h1><span class="grad">${e(H.headline)}</span></h1>
<p class="lead">${e(H.sub[0])}</p>
<div class="cta-row"><a class="btn bp" href="#sim">בדיקת היתכנות ב-3 קליקים ${ico.arrow}</a><a class="btn bw" href="${wa('שלום, אשמח לתאם פגישת אבחון בפארק אפק')}" target="_blank" rel="noopener">${ico.wa} וואטסאפ</a></div>
<div class="trust"><span>${ico.pin}${e(S.address.street)}, ${e(S.address.city)}</span><span>${ico.clock}${e(S.hours)}</span><span>${ico.check}${e(d.fee.text)} · מקוזז מעמלת ההצלחה</span></div>
${d.portrait ? `<div class="fcard glass"><img src="${e(d.portrait)}" alt="אמיתי לוי, מייסד וראש הפירמה" width="64" height="64"><div><b>אמיתי לוי • מייסד וראש הפירמה</b><small>${ico.pin}${e(d.location)}</small></div></div>` : ''}
<p class="eb eben">${e(H.eyebrow)}</p></div>
${sim}
</div></section>

<section style="padding-top:0"><div class="w"><div class="bento st">${statTiles}</div><div class="appr">${appr}</div></div></section>

<section id="pillars" style="background:var(--bg2)"><div class="mesh" style="opacity:.5"><i></i><i></i><i></i></div><div class="w rel">
<div class="hd"><div><span class="eb">THE FIRM</span><h2>שכבה אחת מעל.<br>כל התמונה.</h2></div><p class="lead">${e(S.tagline)} — בפיקוח אישי, תחת קורת גג אחת.</p></div>
<div class="pb">${pillars}</div></div></section>

<section class="light" id="letter"><div class="w lgrid">
<div class="lphoto rv">${d.portrait ? `<img class="pt" src="${e(d.portrait)}" alt="אמיתי לוי, מייסד וראש הפירמה" loading="lazy" width="800" height="1000"><div class="tag"><b>אמיתי לוי</b> · מייסד וראש הפירמה<br><span style="font-weight:500">${e(d.location)}</span></div>` : `<img src="${e(d.img.office)}" alt="המשרד בפארק אפק, ראש העין" loading="lazy" width="800" height="1000"><div class="tag">${e(S.address.street)}, ${e(S.address.city)} · ${e(S.hours)}</div>`}</div>
<div class="letter rv"><span class="eb">A LETTER FROM THE FOUNDER</span><h2>מכתב מהמייסד</h2>${H.letter.map(p => `<p>${e(p)}</p>`).join('')}
<div class="sig"><svg viewBox="0 0 120 44" aria-hidden="true"><path d="M4 32c10-18 18-24 22-20s-8 22-2 20 14-24 20-22-4 18 2 18 10-14 16-14 2 12 8 12 12-10 20-10 10 6 24 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><b>אמיתי לוי — מייסד וראש הפירמה</b></div></div>
</div></section>

<section id="divisions"><div class="mesh" style="opacity:.6"><i></i><i></i><i></i></div><div class="w rel">
<div class="hd"><div><span class="eb">THREE DIVISIONS</span><h2>שלוש חטיבות.<br><span class="grad">מסלול אחד לאישור.</span></h2></div><a class="btn bg" href="#sim">איזו חטיבה מתאימה לי? ${ico.arrow}</a></div>
<div class="db">${divCards}</div>${divFull}</div></section>

<section id="method" style="background:var(--bg2)"><div class="w">
<div class="hd"><div><span class="eb">METHODOLOGY</span><h2>ארבעה צעדים.<br>אפס הפתעות.</h2></div><p class="lead">${e(H.sub[2])}</p></div>
<div class="steps">${steps}</div>
<div class="glass fee rv"><div class="amt">${d.fee.amount} <small>ש״ח + מע״מ</small></div><p><strong>פגישת אבחון ופתיחת תיק</strong> — ${e(S.address.street)}, ${e(S.address.city)}. ${e(d.fee.note)}.<span class="tiers" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${d.fee.tiers.map(([p, w], i) => `<span style="padding:4px 10px;border-radius:999px;font-size:13px;border:1px solid rgba(255,255,255,.25);${i ? 'opacity:.75' : 'font-weight:700'}">${p} ש״ח · ${e(w)}</span>`).join('')}</span></p><a class="btn bp" href="${wa(`שלום, אשמח לקבוע פגישת אבחון (${d.fee.text}) בפארק אפק, ראש העין`)}" target="_blank" rel="noopener">${ico.wa} קביעת פגישת אבחון</a></div>
</div></section>

<section id="cases"><div class="w">
<div class="hd"><div><span class="eb">CASE FILES</span><h2>תיקים מהשטח.<br><span class="grad">מספרים, לא הבטחות.</span></h2></div><p class="lead">פרטים מזהים שונו לשמירה על דיסקרטיות מלאה.</p></div>
<div class="cases">${cases}</div></div></section>

<section id="insights" style="background:var(--bg2)"><div class="w">
<div class="hd"><div><span class="eb">INSIGHTS</span><h2>תובנות וניתוחים</h2></div><p class="lead">ניתוחים מקצועיים מהחטיבות — מה נבחן בפועל, טעויות נפוצות ומסלול פעולה.</p></div>
<div class="ins">${arts}</div></div></section>

<section id="faq"><div class="w fq">
<div><span class="eb">FAQ</span><h2>שאלות נפוצות</h2><p class="lead">לא מצאתם תשובה? שלחו הודעה ונחזור אליכם ביום העסקים הקרוב.</p><div class="cta-row"><a class="btn bw" href="${wa('שלום, יש לי שאלה לפני פגישת אבחון')}" target="_blank" rel="noopener">${ico.wa} שאלה בוואטסאפ</a></div></div>
<div>${faq}</div></div></section>

${d.office ? `<section id="office"><div class="w">
<div class="hd"><div><span class="eb">OUR OFFICES · BRAIN EMBASSY</span><h2>${e(d.office.title)}</h2></div><p class="lead">${e(d.office.lead)}</p></div>
<div class="og"><figure class="glass ob"><img src="${e(d.office.building)}" alt="מתחם Brain Embassy בפארק אפק, ראש העין" loading="lazy" width="1600" height="1200"><figcaption><span class="eb">BRAIN EMBASSY · PARK AFEK</span><p>${e(d.office.text)}</p></figcaption></figure>
<div class="of">${d.office.features.map(([t, x], i) => `<div class="glass tile rv">${svg(pIcons[i % 4])}<h3>${e(t)}</h3><p>${e(x)}</p></div>`).join('')}</div></div>
<div class="gal">${d.office.gallery.map(([src, c]) => `<figure class="rv"><img src="${e(src)}" alt="${e(c)} – Brain Embassy פארק אפק" loading="lazy" width="1600" height="1067"><figcaption>${e(c)}</figcaption></figure>`).join('')}</div>
<figure class="aer rv"><img src="${e(d.office.aerial)}" alt="פארק אפק, ראש העין – מבט מהאוויר" loading="lazy" width="1800" height="1192"><figcaption>פארק אפק, ראש העין – מבט מהאוויר</figcaption></figure>
</div></section>` : ''}
<section id="contact" style="padding-top:0"><div class="w"><div class="glass ct"><div class="mesh" style="opacity:.7"><i></i><i></i><i></i></div>
<div class="cg rel"><div><span class="eb">CONTACT</span><h2>הצעד הראשון:<br><span class="grad">פגישת אבחון אחת.</span></h2><p class="lead">${e(H.sub[4])}</p>
<ul class="cl"><li>${ico.pin}<div><small>המשרד</small>${e(S.address.street)}, ${e(S.address.city)}</div></li><li>${ico.phone}<div><small>טלפון</small><a class="num" href="${d.tel}"><b>${e(d.phone)}</b></a></div></li><li>${ico.wa}<div><small>וואטסאפ</small><a href="${wa('שלום, אשמח לתאם פגישת אבחון בפארק אפק')}" target="_blank" rel="noopener">שליחת הודעה עכשיו</a></div></li><li>${ico.clock}<div><small>שעות פעילות</small>${e(S.hours)}</div></li></ul>
<div class="cta-row"><a class="btn bp" href="${wa('שלום, אשמח לתאם פגישת אבחון בפארק אפק')}" target="_blank" rel="noopener">${ico.wa} תיאום פגישה</a><a class="btn bg" href="${d.tel}">${ico.phone} <span class="num">${e(d.phone)}</span></a></div></div>
<div class="map" style="background-image:url('${e(d.img.skyline)}')"><div class="pc"><span class="eb">PARK AFEK · ROSH HA'AYIN</span><p style="margin-top:.3rem">${e(S.address.street)}, ${e(S.address.city)} — פגישות בתיאום מראש. ${e(d.fee.text)}, מקוזז במלואו.</p></div></div>
</div></div></div></section>
</main>
<footer><div class="w"><div><b style="color:#fff">${e(S.name)}</b><br>${e(S.tagline)}<br>${e(S.address.street)}, ${e(S.address.city)} · <a class="num" href="${d.tel}">${e(d.phone)}</a></div><div>האמור באתר אינו מהווה הצעה לאשראי או ייעוץ מותאם אישית.<br>© ${new Date().getFullYear()} ${e(S.name)} · <a href="../">← חזרה לבחירת סקיצה</a>${d.office ? `<br><small>צילומי המשרד: Brain Embassy פארק אפק${d.credits.map(c => ` · צילום אווירי: <a href="${e(c.source)}" target="_blank" rel="noopener">${e(c.author)}</a>, ${e(c.license)}, Wikimedia Commons`).join('')}</small>` : ''}</div></div></footer>
<a class="btn bp mcta" href="#sim">בדיקת היתכנות ב-3 קליקים</a>
<a class="fab" href="${wa('שלום, הגעתי מהאתר ואשמח לפגישת אבחון בפארק אפק')}" target="_blank" rel="noopener" aria-label="וואטסאפ">${ico.wa}</a>
<script>window.__WA=${JSON.stringify(waBase)};${js}</script>
</body>
</html>`;
}
