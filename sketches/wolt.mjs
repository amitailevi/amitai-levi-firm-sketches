// Sketch: delivery-app style (rounded cards, chips, carousels, bottom order-bar)
export function render(d) {
  const e = d.esc, S = d.site, H = d.home, WA = 'https://wa.me/972523898467';
  const wa = t => e(d.wa(t));
  const I = {
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    chat: '<path d="M4 20l1.4-4A8 8 0 1 1 8 18.6z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    arrow: '<path d="M15 6l-6 6 6 6"/>', next: '<path d="M9 6l6 6-6 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2m0 8v2"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18"/>',
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    gov: '<path d="M4 20h16M6 20V9m4 11V9m4 11V9m4 11V9M3 9h18L12 4z"/>',
    x: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6m0-6l-6 6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    check: '<path d="M5 12l4 4 10-10"/>',
  };
  const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
  const divIc = { 'corporate-credit': 'bank', 'complex-mortgages': 'home', 'municipal-tenders': 'gov' };
  const badges = [['הכי מבוקש', 'star'], ['מקוזז 100% בהצלחה', 'coin'], ['מענה תוך 24 שעות', 'clock']];
  const chips = [['גיוס אשראי', 'corporate-credit', 'bank'], ['איחוד הלוואות ומשכנתא', 'complex-mortgages', 'home'], ['מכרזי רשויות', 'municipal-tenders', 'gov'], ['סירוב בנקאי', 'corporate-credit complex-mortgages', 'x']];
  const divName = Object.fromEntries(d.divisions.map(v => [v.slug, v.shortTitle]));
  const mainWa = d.wa('שלום, אשמח לתאם פגישת אבחון במשרד בפארק אפק');
  const carousel = (id, title, sub, inner) => `<section class="sec" id="${id}"><div class="wrap"><div class="rowh"><div><h2>${title}</h2><p class="muted">${sub}</p></div><div class="arrows"><button class="arr" data-c="${id}" data-d="1" aria-label="הקודם">${ic('next')}</button><button class="arr" data-c="${id}" data-d="-1" aria-label="הבא">${ic('arrow')}</button></div></div></div><div class="track" data-track="${id}">${inner}</div></section>`;

  return `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>${e(H.title)} · סקיצת אפליקציה</title>
<meta name="description" content="${e(H.description)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700&family=Rubik:wght@500;700;800&display=swap" rel="stylesheet">
<style>
:root{--n:#060C17;--n2:#111a2b;--g:#B89655;--g2:#d4b57a;--bg:#F3F4F6;--w:#fff;--t:#5b6372;--r:24px;--sh:0 1px 2px rgba(6,12,23,.05),0 8px 24px rgba(6,12,23,.07)}
*{box-sizing:border-box;margin:0}html{scroll-behavior:smooth;scroll-padding-top:84px}
body{font:400 16px/1.65 Heebo,system-ui,sans-serif;background:var(--bg);color:var(--n);overflow-x:hidden;padding-bottom:96px}
h1,h2,h3,h4,.brand,.pill,.stat b{font-family:Rubik,Heebo,sans-serif;letter-spacing:-.02em}
h2{font-size:clamp(1.6rem,4.5vw,2.3rem);font-weight:800;line-height:1.15}h3{font-weight:700;font-size:1.2rem;line-height:1.3}
a{color:inherit}img{display:block;max-width:100%}.ic{width:20px;height:20px;flex:none}
.wrap{max-width:1200px;margin:0 auto;padding:0 20px}.muted{color:var(--t)}.sec{padding:56px 0}
.back{position:fixed;bottom:100px;left:12px;z-index:60;font-size:12px;background:rgba(255,255,255,.85);padding:6px 12px;border-radius:9999px;text-decoration:none;color:var(--t);box-shadow:var(--sh)}
/* top bar */
.top{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.72);backdrop-filter:saturate(180%) blur(18px);-webkit-backdrop-filter:saturate(180%) blur(18px);border-bottom:1px solid rgba(6,12,23,.06)}
.top .wrap{display:flex;align-items:center;gap:12px;height:68px}
.brand{font-weight:800;font-size:1.15rem;text-decoration:none;display:flex;align-items:center;gap:8px;white-space:nowrap}
.brand i{width:34px;height:34px;border-radius:12px;background:var(--n);color:var(--g);display:grid;place-items:center;font-style:normal;font-size:.95rem}
.loc{display:none;align-items:center;gap:6px;background:var(--bg);border-radius:9999px;padding:8px 14px;font-size:.88rem;font-weight:500;text-decoration:none}.loc .ic{color:var(--g);width:18px}
.nav{display:none;gap:4px;margin-inline-start:auto}.nav a{text-decoration:none;font-weight:500;font-size:.92rem;padding:8px 12px;border-radius:9999px}.nav a:hover{background:var(--bg)}
.pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:9999px;padding:12px 22px;font-weight:700;text-decoration:none;border:0;cursor:pointer;font-size:.98rem;transition:transform .2s,box-shadow .2s,background .2s}
.pill:hover{transform:translateY(-2px)}.gold{background:var(--g);color:var(--n)}.gold:hover{background:var(--g2);box-shadow:0 8px 20px rgba(184,150,85,.35)}
.dark{background:var(--n);color:#fff}.ghost{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.25)}.lite{background:var(--bg);color:var(--n)}
.top .pill{margin-inline-start:auto;padding:10px 18px;font-size:.9rem}
@media(min-width:760px){.loc{display:flex}}@media(min-width:1060px){.nav{display:flex}.top .pill{margin-inline-start:8px}}
/* hero */
.hero{padding:16px 0 0}.hcard{position:relative;border-radius:32px;overflow:hidden;background:var(--n);color:#fff;min-height:560px;display:flex;align-items:flex-end}
.hcard>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.5}
.hcard:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,var(--n) 15%,rgba(6,12,23,.55) 60%,rgba(6,12,23,.2))}
.hin{position:relative;z-index:1;padding:28px 22px;max-width:780px}
.eyebrow{display:inline-block;font-size:.7rem;letter-spacing:.12em;color:var(--g2);font-weight:500;margin-bottom:14px;direction:ltr}
.hero h1{font-size:clamp(1.9rem,6vw,3.4rem);font-weight:800;line-height:1.08;letter-spacing:-.03em}
.hero p{color:#cfd5df;margin-top:14px;max-width:640px}.hero .more{font-size:.95rem}
.ctas{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}.tags span{font-size:.8rem;background:rgba(255,255,255,.1);border-radius:9999px;padding:5px 12px;display:inline-flex;gap:6px;align-items:center}.tags .ic{width:15px;color:var(--g)}
/* stats */
.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:16px}
.stat{background:var(--w);border-radius:20px;padding:18px;box-shadow:var(--sh)}.stat b{font-size:1.9rem;font-weight:800;display:block;line-height:1}.stat b small{font-size:1rem;color:var(--g)}.stat span{font-size:.88rem;color:var(--t)}
@media(min-width:760px){.stats{grid-template-columns:repeat(4,1fr)}.hin{padding:48px}}
/* chips */
.chips{display:flex;gap:10px;overflow-x:auto;padding:4px 20px 12px;scroll-snap-type:x mandatory;scrollbar-width:none;max-width:1200px;margin:16px auto 0}.chips::-webkit-scrollbar{display:none}
.chip{scroll-snap-align:start;flex:none;display:flex;flex-direction:column;align-items:center;gap:8px;text-decoration:none;font-weight:700;font-size:.85rem;width:104px;text-align:center;cursor:pointer;background:none;border:0;font-family:Rubik,sans-serif;color:var(--n)}
.chip i{width:72px;height:72px;border-radius:50%;background:var(--w);display:grid;place-items:center;box-shadow:var(--sh);transition:transform .25s cubic-bezier(.34,1.56,.64,1),background .2s}.chip .ic{width:28px;height:28px;color:var(--n)}
.chip:hover i{transform:translateY(-4px) scale(1.05)}.chip.on i{background:var(--n)}.chip.on .ic{color:var(--g)}
/* cards */
.grid{display:grid;gap:18px;margin-top:22px}@media(min-width:760px){.grid{grid-template-columns:repeat(3,1fr)}}
.card{background:var(--w);border-radius:var(--r);overflow:hidden;box-shadow:var(--sh);text-decoration:none;display:flex;flex-direction:column;transition:transform .3s cubic-bezier(.34,1.56,.64,1),box-shadow .3s,opacity .3s}
.card:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(6,12,23,.13)}
.ph{position:relative;aspect-ratio:16/10;overflow:hidden;background:#ddd}.ph img{width:100%;height:100%;object-fit:cover;transition:transform .5s}.card:hover .ph img{transform:scale(1.05)}
.badge{position:absolute;top:12px;right:12px;background:var(--w);border-radius:9999px;padding:5px 11px;font-size:.78rem;font-weight:700;display:flex;gap:5px;align-items:center;font-family:Rubik,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.15)}.badge .ic{width:15px;color:var(--g)}
.badge.b2{top:auto;bottom:12px;background:var(--n);color:#fff}
.cb{padding:18px 20px 20px;display:flex;flex-direction:column;gap:8px;flex:1}.cb p{color:var(--t);font-size:.94rem}
.meta{display:flex;gap:12px;flex-wrap:wrap;font-size:.82rem;color:var(--t);margin-top:auto;padding-top:10px;border-top:1px solid #eef0f3}.meta span{display:inline-flex;gap:4px;align-items:center}.meta .ic{width:15px;color:var(--g)}
.card.dim{opacity:.35;transform:scale(.97)}.card.hit{box-shadow:0 0 0 3px var(--g),var(--sh)}
/* pillars */
.pillars{display:grid;gap:14px;margin-top:22px}@media(min-width:760px){.pillars{grid-template-columns:repeat(4,1fr)}}
.pl{background:var(--w);border-radius:var(--r);padding:22px;box-shadow:var(--sh)}.pl i{width:46px;height:46px;border-radius:16px;background:rgba(184,150,85,.14);color:var(--g);display:grid;place-items:center;margin-bottom:12px}.pl p{color:var(--t);font-size:.93rem;margin-top:6px}
/* letter */
.letter{display:grid;gap:22px;background:var(--w);border-radius:32px;padding:26px;box-shadow:var(--sh)}
.letter .lp{border-radius:var(--r);overflow:hidden;aspect-ratio:4/5;max-height:440px}.letter .lp img{width:100%;height:100%;object-fit:cover}
.letter p{margin-top:14px;color:#2b3344}.sig{margin-top:20px;font-family:Rubik,sans-serif;font-weight:700;display:flex;gap:10px;align-items:center}.sig i{width:40px;height:40px;border-radius:50%;background:var(--n);color:var(--g);display:grid;place-items:center;font-style:normal}
@media(min-width:900px){.letter{grid-template-columns:320px 1fr;padding:36px}.letter .lp{position:sticky;top:96px;align-self:start}}
/* division detail */
.dd{background:var(--w);border-radius:var(--r);box-shadow:var(--sh);margin-top:14px;overflow:hidden}
.dd summary{list-style:none;cursor:pointer;display:flex;gap:14px;align-items:center;padding:18px 20px}.dd summary::-webkit-details-marker{display:none}
.dd summary .num{width:48px;height:48px;border-radius:16px;background:var(--n);color:var(--g);display:grid;place-items:center;font:800 1rem Rubik,sans-serif;flex:none}
.dd summary small{display:block;font-size:.7rem;letter-spacing:.08em;color:var(--g);direction:ltr;text-align:right}
.dd summary .plus{margin-inline-start:auto;width:36px;height:36px;border-radius:50%;background:var(--bg);display:grid;place-items:center;transition:transform .3s;flex:none}.dd[open] .plus{transform:rotate(-90deg)}
.ddb{padding:0 20px 24px}.lead{font-size:1.08rem;font-weight:500}.body{color:#2b3344;margin-top:12px}.body p,.body ul{margin-top:10px}.body ul{padding-inline-start:20px}.body h2,.body h3{font-size:1.15rem;margin-top:18px}
.svc{display:grid;gap:10px;margin-top:18px}@media(min-width:760px){.svc{grid-template-columns:repeat(3,1fr)}}
.svc div{background:var(--bg);border-radius:18px;padding:16px}.svc p{font-size:.9rem;color:var(--t);margin-top:4px}
.who{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.who span{background:rgba(184,150,85,.13);border-radius:9999px;padding:6px 14px;font-size:.88rem;display:inline-flex;gap:6px;align-items:center}.who .ic{width:15px;color:var(--g)}
h4{margin-top:22px;font-weight:700}
/* method */
.dk{background:var(--n);color:#fff;border-radius:32px;padding:32px 22px}.dk .muted{color:#a9b1c0}
.steps{display:grid;gap:14px;margin-top:24px;counter-reset:s}@media(min-width:760px){.steps{grid-template-columns:repeat(4,1fr)}.dk{padding:44px}}
.step{background:var(--n2);border-radius:var(--r);padding:20px;border:1px solid rgba(255,255,255,.07)}.step:before{counter-increment:s;content:counter(s);width:38px;height:38px;border-radius:50%;background:var(--g);color:var(--n);display:grid;place-items:center;font:800 1rem Rubik,sans-serif;margin-bottom:12px}.step p{color:#b9c1cf;font-size:.9rem;margin-top:6px}
.fee{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;margin-top:22px;background:linear-gradient(135deg,rgba(184,150,85,.22),rgba(184,150,85,.06));border:1px solid rgba(184,150,85,.4);border-radius:var(--r);padding:20px}
.fee b{font:800 1.6rem Rubik,sans-serif;color:var(--g2)}
/* carousels */
.rowh{display:flex;justify-content:space-between;align-items:flex-end;gap:12px}.arrows{display:none;gap:8px}@media(min-width:900px){.arrows{display:flex}}
.arr{width:44px;height:44px;border-radius:50%;border:0;background:var(--w);box-shadow:var(--sh);cursor:pointer;display:grid;place-items:center;color:var(--n);transition:transform .2s}.arr:hover{transform:scale(1.08)}
.track{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:22px max(20px,calc((100vw - 1160px)/2)) 26px;scrollbar-width:none;overscroll-behavior-x:contain}.track::-webkit-scrollbar{display:none}
.track>.card{flex:0 0 min(86%,380px);scroll-snap-align:start}
.case .cb dl{display:grid;gap:8px;font-size:.9rem}.case dt{font-weight:700;font-family:Rubik,sans-serif;font-size:.82rem;color:var(--g)}.case dd{margin:0;color:var(--t)}
.metric{display:flex;align-items:baseline;gap:8px;background:var(--n);color:#fff;border-radius:16px;padding:12px 14px}.metric b{font:800 1.5rem Rubik,sans-serif;color:var(--g2);white-space:nowrap}.metric span{font-size:.82rem;color:#c3cad6}
.go{font-weight:700;color:var(--n);display:inline-flex;gap:4px;align-items:center;font-size:.9rem}.go .ic{width:16px;color:var(--g)}
/* faq */
.faq{display:grid;gap:10px;margin-top:22px}@media(min-width:900px){.faq{grid-template-columns:1fr 1fr}}
.q{background:var(--w);border-radius:20px;box-shadow:var(--sh)}.q summary{cursor:pointer;list-style:none;padding:16px 18px;font-weight:700;font-family:Rubik,sans-serif;display:flex;gap:10px;justify-content:space-between}.q summary::-webkit-details-marker{display:none}.q summary:after{content:"+";color:var(--g);font-size:1.3rem;line-height:1}.q[open] summary:after{content:"–"}.q p{padding:0 18px 16px;color:var(--t)}
.dd .q{background:var(--bg);box-shadow:none}
/* contact */
.contact{display:grid;gap:18px}@media(min-width:900px){.contact{grid-template-columns:1fr 1.2fr}}
.info{background:var(--n);color:#fff;border-radius:var(--r);overflow:hidden}.info img{width:100%;aspect-ratio:16/9;object-fit:cover;opacity:.85}.info>div{padding:22px;display:grid;gap:12px}
.info a,.info p{display:flex;gap:10px;align-items:center;text-decoration:none;color:#dfe3ea}.info .ic{color:var(--g)}
form{background:var(--w);border-radius:var(--r);padding:24px;box-shadow:var(--sh);display:grid;gap:12px}
label{font-weight:700;font-size:.88rem;display:grid;gap:6px;font-family:Rubik,sans-serif}
input,select,textarea{font:inherit;border:1.5px solid #e3e6eb;background:var(--bg);border-radius:16px;padding:12px 14px;width:100%;color:var(--n);transition:border .2s}input:focus,select:focus,textarea:focus{outline:0;border-color:var(--g);background:#fff}
.two{display:grid;gap:12px}@media(min-width:600px){.two{grid-template-columns:1fr 1fr}}
.small{font-size:.8rem;color:var(--t)}
footer{padding:30px 0 20px;color:var(--t);font-size:.85rem;text-align:center}
/* bottom bar */
.bar{position:fixed;bottom:14px;left:14px;right:14px;z-index:70;background:var(--n);color:#fff;border-radius:9999px;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 18px;text-decoration:none;box-shadow:0 12px 32px rgba(6,12,23,.35);animation:up .5s cubic-bezier(.34,1.56,.64,1) both}
.bar i{width:44px;height:44px;border-radius:50%;background:var(--g);color:var(--n);display:grid;place-items:center;flex:none}.bar b{font-family:Rubik,sans-serif;display:block;line-height:1.2}.bar small{color:var(--g2);font-size:.78rem}.bar .ic:last-child{margin-inline-start:auto;color:var(--g)}
@keyframes up{from{transform:translateY(120%)}}
@media(min-width:900px){.bar{display:none}body{padding-bottom:0}.back{bottom:16px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
.hcard{flex-direction:column}
.pcard{position:relative;z-index:1;margin:22px 22px 0;align-self:center;width:min(78%,300px);padding:14px;border-radius:28px;background:rgba(255,255,255,.08);border:1px solid rgba(184,150,85,.45);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 24px 50px -20px rgba(0,0,0,.6);text-align:center}
.pcard img{display:block;width:100%;aspect-ratio:1;border-radius:50%;object-fit:cover;object-position:top center;box-shadow:0 0 0 3px rgba(184,150,85,.85),0 0 40px rgba(184,150,85,.35)}
.gtag{display:inline-flex;margin-top:14px;padding:8px 16px;border-radius:9999px;background:linear-gradient(135deg,#E6CF9A,#B89655);color:#140F05;font-weight:700;font-size:.86rem;white-space:nowrap}
@media(min-width:900px){.hcard{flex-direction:row-reverse;align-items:center;justify-content:space-between}.pcard{margin:48px;width:300px;flex:none}}
.letter .lp.pt{background:radial-gradient(circle at 50% 35%,#13223f,#060C17 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:26px;aspect-ratio:auto;max-height:none}
.letter .lp.pt img{width:min(100%,280px);height:auto;aspect-ratio:1;border-radius:50%;object-position:top center;box-shadow:0 0 0 3px rgba(184,150,85,.85)}
.letter .lp.pt figcaption{color:#fff;font-weight:700;margin-top:16px;text-align:center}.letter .lp.pt small{display:block;color:#E6CF9A;font-weight:500}
.off{display:grid;gap:18px;margin-top:22px}@media(min-width:900px){.off{grid-template-columns:1.1fr 1fr}}
.offh{position:relative;border-radius:28px;overflow:hidden;min-height:320px;background:var(--n);color:#fff;display:flex;align-items:flex-end}
.offh img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.75}.offh:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(6,12,23,.92),rgba(6,12,23,.1) 65%)}
.offh div{position:relative;z-index:1;padding:24px}.offh .gtag{margin:0 0 10px}.offh p{font-size:.85rem;opacity:.8;margin-top:6px}
.offf{display:grid;gap:12px}@media(min-width:560px){.offf{grid-template-columns:1fr 1fr}}
.offf>div{background:var(--w);border-radius:24px;padding:20px;box-shadow:var(--sh);transition:transform .3s cubic-bezier(.34,1.56,.64,1)}.offf>div:hover{transform:translateY(-4px)}
.offf i{display:grid;place-items:center;width:42px;height:42px;border-radius:9999px;background:rgba(184,150,85,.14);color:var(--g);margin-bottom:10px}.offf h3{font-size:1rem}.offf p{font-size:.92rem;color:#5b6475;margin-top:4px}
.offg{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin-top:14px}.offg img{flex:0 0 min(80%,360px);aspect-ratio:4/3;object-fit:cover;border-radius:24px;scroll-snap-align:start}
.cred{font-size:.75rem;opacity:.65;margin-top:10px;line-height:1.6}.cred a{color:inherit}
</style></head><body>
<a class="back" href="../">← חזרה לבחירת סקיצה</a>
<header class="top"><div class="wrap">
<a class="brand" href="#top"><i>א״ל</i>${e(S.name)}</a>
<a class="loc" href="#contact">${ic('pin')}${e(d.location || 'פארק אפק, ראש העין • פגישות אישיות')}</a>
<nav class="nav"><a href="#divisions">חטיבות</a><a href="#method">איך זה עובד</a><a href="#cases">תיקים</a><a href="#insights">תובנות</a><a href="#faq">שאלות</a></nav>
<a class="pill gold" href="#contact">קביעת פגישה</a>
</div></header>

<main id="top">
<section class="hero"><div class="wrap">
<div class="hcard"><img src="${e(d.img.hero)}" alt="" fetchpriority="high">
<div class="hin"><span class="eyebrow">${e(H.eyebrow)}</span>
<h1>${e(H.headline)}</h1>
<p>${e(H.sub[0])} ${e(H.sub[1])}</p>
<p class="more">${H.sub.slice(2).map(e).join(' ')}</p>
<div class="ctas"><a class="pill gold" href="${e(mainWa)}" target="_blank" rel="noopener">${ic('chat')}פתיחת שיחה בוואטסאפ</a><a class="pill ghost" href="#contact">טופס פנייה</a><a class="pill ghost" href="${e(d.tel)}">${ic('phone')}${e(d.phone)}</a></div>
<div class="tags"><span>${ic('pin')}${e(S.address.street)}, ${e(S.address.city)}</span><span>${ic('clock')}${e(S.hours)}</span><span>${ic('coin')}פגישת אבחון ${e(d.fee.text)}</span></div>
</div>${d.portrait ? `<figure class="pcard"><img src="${e(d.portrait)}" alt="אמיתי לוי, מייסד וראש הפירמה" fetchpriority="high"><figcaption class="gtag">אמיתי לוי • מייסד וראש הפירמה</figcaption></figure>` : ''}</div>
<div class="stats">${d.stats.map(([n, s, l]) => `<div class="stat"><b data-n="${n}">${n}<small>${e(s)}</small></b><span>${e(l)}</span></div>`).join('')}</div>
</div></section>

<section class="sec" id="divisions" style="padding-top:40px"><div class="wrap"><h2>מה צריך לפתור היום?</h2><p class="muted">בחרו נושא ונציג לכם את החטיבה המתאימה</p></div>
<div class="chips" role="list">${chips.map(([t, f, i]) => `<a class="chip" role="listitem" href="#div-${f.split(' ')[0]}" data-f="${f}"><i>${ic(i)}</i>${t}</a>`).join('')}</div>
<div class="wrap"><div class="grid">${d.divisions.map((v, k) => `<a class="card dv" href="#div-${v.slug}" data-slug="${v.slug}">
<div class="ph"><img src="${e(d.img[v.slug])}" alt="${e(v.title)}" loading="lazy"><span class="badge">${ic(badges[k][1])}${badges[k][0]}</span><span class="badge b2">${ic(divIc[v.slug])}חטיבה ${v.num}</span></div>
<div class="cb"><h3>${e(v.title)}</h3><p>${e(v.cardText)}</p><div class="meta"><span>${ic('layers')}${v.services.length} שירותים</span><span>${ic('user')}ליווי אישי</span><span>${ic('clock')}מענה תוך 24 שעות</span></div></div></a>`).join('')}</div>

${d.divisions.map(v => `<details class="dd" id="div-${v.slug}"><summary><span class="num">${v.num}</span><span><small>${e(v.eyebrow)}</small><h3>${e(v.title)}</h3></span><span class="plus">${ic('arrow')}</span></summary>
<div class="ddb"><p class="lead">${e(v.lead)}</p><div class="body">${d.body(v.bodyHtml)}</div>
<h4>השירותים בחטיבה</h4><div class="svc">${v.services.map(s => `<div><h3 style="font-size:1rem">${e(s.title)}</h3><p>${e(s.text)}</p></div>`).join('')}</div>
<h4>למי זה מתאים</h4><div class="who">${v.whoFor.map(w => `<span>${ic('check')}${e(w)}</span>`).join('')}</div>
<h4>שאלות נפוצות</h4><div class="faq" style="margin-top:10px">${v.faq.map(f => `<details class="q"><summary>${e(f.q)}</summary><p>${e(f.a)}</p></details>`).join('')}</div>
<div class="ctas"><a class="pill gold" href="${wa(`שלום, אשמח לפגישת אבחון בנושא ${v.shortTitle}`)}" target="_blank" rel="noopener">${ic('chat')}שיחה על ${e(v.shortTitle)}</a></div></div></details>`).join('')}
</div></section>

<section class="sec" style="padding-top:20px"><div class="wrap"><h2>למה דווקא אנחנו</h2><p class="muted">${e(S.tagline)}</p>
<div class="pillars">${H.pillars.map(([t, x], k) => `<div class="pl"><i>${ic(['star', 'gov', 'layers', 'user'][k])}</i><h3>${e(t)}</h3><p>${e(x)}</p></div>`).join('')}</div></div></section>

<section class="sec" id="letter"><div class="wrap"><div class="letter">
${d.portrait ? `<figure class="lp pt"><img src="${e(d.portrait)}" alt="אמיתי לוי" loading="lazy"><figcaption>אמיתי לוי<small>מייסד וראש הפירמה</small></figcaption></figure>` : `<div class="lp"><img src="${e(d.img.office)}" alt="המשרד בפארק אפק" loading="lazy"></div>`}
<div><span class="eyebrow" style="color:var(--g)">FOUNDER'S LETTER</span><h2>מכתב מהמייסד</h2>${H.letter.map(p => `<p>${e(p)}</p>`).join('')}
<div class="sig"><i>א״ל</i>אמיתי לוי — מייסד וראש הפירמה</div></div></div></div></section>

<section class="sec" id="method"><div class="wrap"><div class="dk"><h2>איך זה עובד — 4 צעדים</h2><p class="muted">מהפגישה הראשונה ועד העמדת הכספים או הגשת המכרז</p>
<div class="steps">${H.method.map(([t, x]) => `<div class="step"><h3>${e(t)}</h3><p>${e(x)}</p></div>`).join('')}</div>
<div class="fee"><div><b>${e(d.fee.text)}</b><p class="muted">${e(d.fee.note)} · פגישה במשרד, פארק אפק ראש העין<span class="tiers" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${d.fee.tiers.map(([p, w], i) => `<span style="padding:4px 10px;border-radius:999px;font-size:13px;border:1px solid rgba(200,165,95,.6);${i ? 'opacity:.75' : 'font-weight:700'}">${p} ש״ח · ${e(w)}</span>`).join('')}</span></p></div><a class="pill gold" href="${e(mainWa)}" target="_blank" rel="noopener">${ic('chat')}קביעת פגישת אבחון</a></div>
</div></div></section>

${carousel('cases', 'תיקים מהשטח', 'אתגר, מהלך ותוצאה — במספרים', H.cases.map((c, k) => `<article class="card case"><div class="ph"><img src="${e([d.img.board, d.img.skyline, d.img.glass][k])}" alt="" loading="lazy"><span class="badge">${ic('shield')}${e(c.tag)}</span></div>
<div class="cb"><h3>${e(c.title)}</h3><dl><dt>האתגר</dt><dd>${e(c.challenge)}</dd><dt>המהלך</dt><dd>${e(c.move)}</dd><dt>התוצאה</dt><dd>${e(c.result)}</dd></dl><div class="metric"><b>${e(c.metric)}</b><span>${e(c.metricLabel)}</span></div></div></article>`).join(''))}

${carousel('insights', 'תובנות ומאמרים', 'ניתוחים מקצועיים מצוות הפירמה', d.articles.map(a => `<a class="card" href="${e(d.articleUrl(a.slug))}"><div class="ph"><img src="${e(d.img[a.division] || d.img.glass)}" alt="" loading="lazy"><span class="badge">${ic(divIc[a.division] || 'layers')}${e(divName[a.division] || 'תובנה')}</span></div>
<div class="cb"><h3>${e(a.title)}</h3><p>${e(a.summary.length > 170 ? a.summary.slice(0, 170) + '…' : a.summary)}</p><div class="meta"><span>${ic('clock')}${e(a.datePublished.split('-').reverse().join('.'))}</span><span class="go">לקריאה${ic('arrow')}</span></div></div></a>`).join(''))}

<section class="sec" id="faq"><div class="wrap"><h2>שאלות נפוצות</h2>
<div class="faq">${H.faq.map(([q, a]) => `<details class="q"><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('')}</div></div></section>

${d.office ? `<section class="sec" id="office"><div class="wrap"><h2>${e(d.office.title)}</h2><p class="muted">${e(d.office.lead)}</p>
<div class="off"><div class="offh"><img src="${e(d.office.atmos)}" alt="${e(d.office.atmosCaption)}" loading="lazy"><div><span class="gtag">${ic('pin')}${e(d.location)}</span><p style="font-size:1rem;opacity:.95;line-height:1.75;margin-top:4px">${e(d.office.text)}</p><p>${e(d.office.atmosCaption)}</p></div></div>
<div class="offf">${d.office.features.map(([t, x], k) => `<div><i>${ic(['shield', 'user', 'star', 'layers'][k])}</i><h3>${e(t)}</h3><p>${e(x)}</p></div>`).join('')}</div></div>
${d.office.photos.length ? `<div class="offg">${d.office.photos.map(src => `<img src="${e(src)}" alt="Brain Embassy פארק אפק" loading="lazy">`).join('')}</div>` : ''}</div></section>` : ''}
<section class="sec" id="contact"><div class="wrap"><h2>בואו נדבר</h2><p class="muted">משאירים פרטים — וההודעה נפתחת אצלנו בוואטסאפ, מוכנה לשליחה</p>
<div class="contact" style="margin-top:22px">
<div class="info"><img src="${e(d.img.skyline)}" alt="" loading="lazy"><div>
<h3>${e(S.name)}</h3>
<p>${ic('pin')}משרד: ${e(d.location || 'פארק אפק ראש העין')}</p>
<a href="${e(d.tel)}">${ic('phone')}<span dir="ltr">${e(d.phone)}</span></a>
<a href="${e(mainWa)}" target="_blank" rel="noopener">${ic('chat')}וואטסאפ ישיר</a>
<p>${ic('clock')}${e(S.hours)}</p>
<p>${ic('coin')}פגישת אבחון: ${e(d.fee.text)} — מקוזז במלואו מעמלת ההצלחה</p>
</div></div>
<form id="lead" action="${WA}" method="get" target="_blank">
<div class="two"><label>שם מלא<input name="name" required autocomplete="name"></label>
<label>טלפון<input name="phone" type="tel" required autocomplete="tel" inputmode="tel"></label></div>
<label>נושא הפנייה<select name="topic">${d.divisions.map(v => `<option>${e(v.title)}</option>`).join('')}<option>סירוב בנקאי</option><option>אחר</option></select></label>
<label>הודעה קצרה<textarea name="msg" rows="3" placeholder="במשפט או שניים — מה המצב ומה המטרה"></textarea></label>
<input type="hidden" name="text" value="שלום, אשמח לתאם פגישת אבחון">
<button class="pill gold" type="submit">${ic('chat')}שליחה בוואטסאפ</button>
<p class="small">ללא JavaScript? <a href="${e(mainWa)}" target="_blank" rel="noopener">פתיחת וואטסאפ ישירה</a> · הפרטים לא נשמרים באתר.</p>
</form></div></div></section>
</main>
<footer><div class="wrap">${e(S.fullName)}<br>${e(d.location || S.address.street + ', ' + S.address.city)} · <a href="${e(d.tel)}">${e(d.phone)}</a>${d.credits ? `<p class="cred">צילומי ישראל: Wikimedia Commons — ${d.credits.filter(c => !/amitai/.test(c.file)).map(c => `<a href="${e(c.source)}" target="_blank" rel="noopener">${e(c.author)} (${e(c.license)})</a>`).join(' · ')}</p>` : ''}</div></footer>

<a class="bar" href="${e(mainWa)}" target="_blank" rel="noopener"><i>${ic('chat')}</i><span><b>פתיחת שיחה בוואטסאפ</b><small>פגישת אבחון · ${e(d.fee.text)}</small></span>${ic('arrow')}</a>

<script>
(()=>{const $=(s,r=document)=>[...r.querySelectorAll(s)];
$('.chip').forEach(c=>c.addEventListener('click',ev=>{ev.preventDefault();const on=!c.classList.contains('on');$('.chip').forEach(x=>x.classList.remove('on'));const f=on?c.dataset.f.split(' '):[];c.classList.toggle('on',on);
$('.dv').forEach(k=>{const m=f.includes(k.dataset.slug);k.classList.toggle('hit',on&&m);k.classList.toggle('dim',on&&!m)});document.getElementById('divisions').scrollIntoView({behavior:'smooth'})}));
$('.dv').forEach(k=>k.addEventListener('click',()=>{const t=document.getElementById('div-'+k.dataset.slug);if(t)t.open=true}));
if(location.hash.startsWith('#div-')){const t=document.querySelector(location.hash);if(t)t.open=true}
$('.arr').forEach(b=>b.addEventListener('click',()=>{const t=document.querySelector('[data-track="'+b.dataset.c+'"]');t.scrollBy({left:b.dataset.d*t.clientWidth*.8})}));
const f=document.getElementById('lead');f.addEventListener('submit',ev=>{ev.preventDefault();const v=n=>f.elements[n].value.trim();
const t='שלום, פנייה מהאתר:\\nשם: '+v('name')+'\\nטלפון: '+v('phone')+'\\nנושא: '+v('topic')+(v('msg')?'\\nהודעה: '+v('msg'):'')+'\\nאשמח לתאם פגישת אבחון.';
window.open('${WA}?text='+encodeURIComponent(t),'_blank','noopener')});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);const b=x.target,n=+b.dataset.n,s=b.innerHTML.replace(/^\\d+/,''),t0=performance.now();
const step=t=>{const p=Math.min(1,(t-t0)/900);b.innerHTML=Math.round(n*(1-Math.pow(1-p,3)))+s;p<1&&requestAnimationFrame(step)};requestAnimationFrame(step)}));$('[data-n]').forEach(b=>io.observe(b))})();
</script>
</body></html>`;
}
