// Sketch: "Hybrid Fintech Path": Fintech skeleton (3-click sim → ready WhatsApp), Wolt chips, white & gold spacing,
// a 4-step "path" that reveals step by step on scroll, and a personal/local presence (portrait + Brain Embassy Park Afek).
export function render(d) {
  const e = d.esc, S = d.site, H = d.home, O = d.office, F = d.fee;
  const wa = t => e(d.wa(t));
  const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>';
  const ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m6-6-6 6 6 6"/></svg>';
  const [dc, dm, dt] = ['corporate-credit', 'complex-mortgages', 'municipal-tenders'].map(s => d.divisions.find(v => v.slug === s));

  // 3-click simulator model: need → who → when. Result = a ready WhatsApp message.
  const SIM = {
    credit: { t: 'גיוס אשראי לעסק', s: 'בערבות מדינה, בנקאי או חוץ-בנקאי', div: dc.shortTitle, who: ['חברה / עסק פעיל', 'עצמאי / עוסק מורשה', 'עסק בהקמה או בצמיחה'],
      next: ['מיפוי מבנה ההון והאובליגו הקיים', 'בניית תיק אשראי והתאמת גורם המימון', 'ליווי בישיבות עד העמדת הכספים'] },
    mortgage: { t: 'איחוד הלוואות ומשכנתא', s: 'הפחתת החזר חודשי, מחזור ונטילת משכנתא', div: dm.shortTitle, who: ['לקוח פרטי', 'בעל עסק / עצמאי', 'משקיע נדל״ן'],
      next: ['ריכוז כל ההלוואות וההתחייבויות', 'בניית חיתום מראש מול הבנקים', 'ליווי עד חתימה ושחרור הכספים'] },
    tender: { t: 'ליווי במכרז', s: 'רשויות מקומיות ומשרדי ממשלה', div: dt.shortTitle, who: ['רשות מקומית / מועצה', 'משרד ממשלה', 'חברה עירונית או ממשלתית'],
      next: ['בדיקת דרישות ותנאי הסף', 'תמחור, ערבויות ובניית ההצעה', 'ליווי עד הגשת ההצעה'] },
  };
  const WHEN = ['דחוף, השבוע', 'בחודש הקרוב', 'בודק/ת אפשרויות'];

  const chips = [['הכל', '*'], ['הלוואה בערבות מדינה', 'credit'], ['הון חוזר וצמיחה', 'credit'], ['ערבות ביצוע', 'credit tender'], ['איחוד הלוואות', 'mortgage'],
    ['נטילת משכנתא', 'mortgage'], ['מחזור משכנתא', 'mortgage'], ['מכרז רשות מקומית', 'tender'], ['מכרז משרד ממשלה', 'tender']];
  const cards = [[dc, 'credit', d.img['corporate-credit'], ['עסקים', 'ערבות מדינה', 'הון חוזר']], [dm, 'mortgage', d.img['complex-mortgages'], ['פרטיים', 'עצמאים', 'נדל״ן']], [dt, 'tender', d.img['municipal-tenders'], ['רשויות', 'משרדי ממשלה', 'ערבויות']]]
    .map(([v, k, img, tags]) => `<article class="card" data-k="${k}"><div class="ci"><img src="${e(img)}" alt="" loading="lazy"><span class="no">${e(v.num)}</span></div><div class="cb"><div class="tags">${tags.map(t => `<span>${e(t)}</span>`).join('')}</div><h3>${e(v.title)}</h3><p>${e(v.description)}</p><a class="lk" href="${wa(`שלום אמיתי, אשמח לפגישת אבחון בנושא ${v.shortTitle} במשרד בראש העין`)}" target="_blank" rel="noopener">${WA_SVG} פגישת אבחון בנושא זה</a></div></article>`).join('');

  const steps = H.method.map(([t, x], i) => `<li class="st"><span class="sn">${i + 1}</span><div><span class="sk">שלב ${i + 1}</span><h3>${e(t)}</h3><p>${e(x)}</p></div></li>`).join('');
  const gal = O.gallery.map(([src, c]) => `<figure><img src="${e(src)}" alt="${e(c)} – Brain Embassy פארק אפק" loading="lazy"><figcaption>${e(c)}</figcaption></figure>`).join('');
  const feats = O.features.map(([t, x]) => `<div class="ft"><h4>${e(t)}</h4><p>${e(x)}</p></div>`).join('');
  const tiers = F.tiers.map(([p, l], i) => `<li${i ? '' : ' class="on"'}><b>${p} ש״ח</b><span>${e(l)}</span></li>`).join('');
  const faq = H.faq.map(([q, a]) => `<details><summary>${e(q)}</summary><p>${e(a)}</p></details>`).join('');
  const cases = H.cases.map(c => `<article class="cs"><span class="tg">${e(c.tag)}</span><h3>${e(c.title)}</h3><p>${e(c.result)}</p><b>${e(c.metric)}</b><small>${e(c.metricLabel)}</small></article>`).join('');
  const credits = d.credits.map(c => `<a href="${e(c.source)}" target="_blank" rel="noopener">${e(c.title)}</a> · ${e(c.author)} · ${e(c.license)}`).join(' | ');

  const css = `
:root{--nv:#070D1A;--nv2:#0D1630;--bl:#2F5BFF;--bl2:#6E8BFF;--gd:#B89655;--gd2:#E2C88E;--pr:#F8F5EF;--ink:#0E1626;--mut:#5E6A80;--wa:#1FAF5A;--r:22px;--f:Heebo,system-ui,sans-serif;--n:'Plus Jakarta Sans',Heebo,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth;scroll-padding-top:80px}
body{font-family:var(--f);background:var(--pr);color:var(--ink);line-height:1.7;overflow-x:clip;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}a{color:inherit;text-decoration:none}button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
svg{width:1.15em;height:1.15em;flex:none}:focus-visible{outline:2px solid var(--gd);outline-offset:3px;border-radius:8px}
.w{width:min(1180px,100% - 40px);margin-inline:auto}section{padding:clamp(72px,10vw,128px) 0}
.eb{display:inline-block;font-weight:600;font-size:.82rem;letter-spacing:.04em;color:var(--gd)}
h2{font-size:clamp(1.9rem,4.2vw,3rem);line-height:1.15;letter-spacing:-.02em;margin:.4rem 0 1rem;font-weight:800}
.ld{color:var(--mut);font-size:1.08rem;max-width:62ch}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;padding:.85rem 1.4rem;border-radius:999px;font-weight:700;white-space:nowrap;transition:transform .2s,box-shadow .2s}
.btn:hover{transform:translateY(-2px)}.bwa{background:var(--wa);color:#fff;box-shadow:0 12px 30px -12px rgba(31,175,90,.7)}.bbl{background:var(--bl);color:#fff}.bgh{border:1px solid rgba(255,255,255,.2);color:#fff}
/* header */
.hd{position:sticky;top:0;z-index:50;background:rgba(7,13,26,.86);backdrop-filter:blur(14px);color:#fff;border-bottom:1px solid rgba(255,255,255,.07)}
.hd .w{display:flex;align-items:center;justify-content:space-between;gap:1rem;height:68px}
.br b{display:block;font-size:1.12rem;font-weight:800}.br small{color:var(--gd2);font-size:.78rem}
.hd nav{display:flex;gap:1.4rem;font-size:.95rem;color:#C9D2E3}.hd nav a:hover{color:#fff}.hd .btn{padding:.6rem 1.05rem;font-size:.92rem}
.hd .tel{color:#C9D2E3;font-family:var(--n);font-size:.92rem;direction:ltr}
/* hero */
.hero{background:radial-gradient(900px 600px at 85% -10%,rgba(47,91,255,.35),transparent 60%),radial-gradient(700px 500px at 0% 110%,rgba(184,150,85,.22),transparent 60%),var(--nv);color:#EEF2FA;padding:clamp(48px,7vw,96px) 0 clamp(64px,8vw,110px)}
.hg{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(28px,4vw,56px);align-items:center}
.hero .eb{color:var(--gd2);line-height:1.8}.hero h1{font-size:clamp(2.3rem,5.4vw,4rem);line-height:1.05;letter-spacing:-.03em;font-weight:800;margin:.8rem 0 .4rem}
.hero h1 small{display:block;font-size:.42em;font-weight:600;color:var(--bl2);letter-spacing:0;margin-top:.5rem}
.hero .ld{color:#AEB9CF;margin:1.1rem 0 1.6rem}.cta{display:flex;gap:.7rem;flex-wrap:wrap}
.fc{display:flex;align-items:center;gap:.9rem;margin-top:1.8rem;padding:.7rem 1rem .7rem .7rem;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);width:fit-content;max-width:100%}
.fc img{width:58px;height:58px;border-radius:50%;object-fit:cover;object-position:top center;border:2px solid var(--gd)}.fc b{display:block}.fc span{color:#9AA6BE;font-size:.88rem}
/* sim */
.sim{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:28px;padding:clamp(20px,3vw,30px);box-shadow:0 40px 120px -40px rgba(47,91,255,.6);backdrop-filter:blur(10px)}
.sh{display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:1.1rem}.sh h2{font-size:1.25rem;margin:0}
.dots{display:flex;gap:6px}.dots i{width:26px;height:5px;border-radius:9px;background:rgba(255,255,255,.15);transition:background .3s}.dots i.on{background:linear-gradient(90deg,var(--bl),var(--bl2))}
.pn{display:none}.pn.on{display:block;animation:pi .35s ease}@keyframes pi{from{opacity:0;transform:translateX(-12px)}}
.pn h3{font-size:1.05rem;margin-bottom:.8rem;color:#fff}
.op{display:grid;gap:.6rem}.op button{display:flex;align-items:center;justify-content:space-between;gap:.8rem;text-align:start;padding:.95rem 1.1rem;border-radius:16px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);transition:border-color .2s,background .2s}
.op button:hover{border-color:var(--bl2);background:rgba(47,91,255,.14)}.op b{display:block;color:#fff}.op small{color:#9AA6BE;font-size:.86rem}.op svg{color:var(--bl2)}
.res{background:linear-gradient(160deg,rgba(47,91,255,.22),rgba(184,150,85,.12));border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:1.1rem 1.2rem}
.res h4{font-size:1.15rem;color:#fff;margin:.2rem 0 .5rem}.res ol{padding-inline-start:1.2rem;color:#C9D2E3;font-size:.95rem;margin-bottom:1rem}
.res .btn{width:100%}.sm{display:flex;justify-content:space-between;align-items:center;margin-top:.8rem;font-size:.85rem;color:#9AA6BE;gap:.6rem}.sm button{color:var(--bl2);text-decoration:underline}
/* chips + cards */
.chips{display:flex;gap:.55rem;flex-wrap:wrap;margin:1.6rem 0 2.4rem}
.chips button{padding:.6rem 1.1rem;border-radius:999px;background:#fff;border:1px solid #E6DED0;font-weight:600;font-size:.93rem;white-space:nowrap;transition:all .2s}
.chips button:hover{border-color:var(--gd)}.chips button[aria-pressed=true]{background:var(--ink);color:#fff;border-color:var(--ink)}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.card{background:#fff;border-radius:var(--r);overflow:hidden;box-shadow:0 20px 50px -30px rgba(14,22,38,.35);display:flex;flex-direction:column;transition:opacity .3s,transform .3s}
.card.dim{opacity:.35;transform:scale(.98)}.ci{position:relative;aspect-ratio:16/10}.ci img{width:100%;height:100%;object-fit:cover}
.ci .no{position:absolute;top:14px;inset-inline-start:14px;background:rgba(7,13,26,.75);color:var(--gd2);font:700 .85rem var(--n);padding:.3rem .7rem;border-radius:999px}
.cb{padding:1.4rem 1.5rem 1.6rem;display:flex;flex-direction:column;gap:.6rem;flex:1}.cb h3{font-size:1.2rem;line-height:1.35}.cb p{color:var(--mut);font-size:.96rem;flex:1}
.tags{display:flex;gap:.4rem;flex-wrap:wrap}.tags span{font-size:.78rem;font-weight:600;padding:.2rem .65rem;border-radius:999px;background:#F2ECE1;color:#7A6232}
.lk{display:inline-flex;align-items:center;gap:.45rem;color:var(--wa);font-weight:700;margin-top:.4rem}
/* path */
.path{background:#fff}.ph{display:flex;justify-content:space-between;align-items:end;gap:2rem;flex-wrap:wrap}
.steps{isolation:isolate;list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:3rem;position:relative}
.steps::before{content:"";z-index:-1;position:absolute;top:27px;inset-inline:28px;height:3px;background:#EFE8DA;border-radius:3px}
.steps::after{content:"";z-index:-1;position:absolute;top:27px;inset-inline-start:28px;width:calc(100% - 56px);height:3px;background:linear-gradient(90deg,var(--gd),var(--bl));border-radius:3px;transform-origin:right;transform:scaleX(var(--p,1));transition:transform 1.6s cubic-bezier(.3,.7,.2,1)}
.st{position:relative;display:flex;flex-direction:column;gap:1rem}
.sn{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--nv);color:var(--gd2);font:800 1.3rem var(--n);position:relative;z-index:1;box-shadow:0 0 0 8px #fff}
.st div{background:var(--pr);border:1px solid #EFE8DA;border-radius:var(--r);padding:1.3rem 1.3rem 1.5rem;flex:1}
.sk{font-size:.8rem;font-weight:700;color:var(--gd)}.st h3{font-size:1.08rem;line-height:1.4;margin:.3rem 0 .5rem}.st p{color:var(--mut);font-size:.93rem}
.anim .steps{--p:0}.anim .steps.go{--p:1}
.anim .st{opacity:0;transform:translateY(34px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.1,1)}.anim .st.in{opacity:1;transform:none}
.anim .st .sn{transform:scale(.6);transition:transform .5s cubic-bezier(.3,1.6,.5,1) .15s}.anim .st.in .sn{transform:none}
/* founder + office */
.fg{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(28px,5vw,72px);align-items:center}
.pt{position:relative;text-align:center}.pt img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;object-position:top center;border-radius:50%;background:#000;box-shadow:0 40px 80px -30px rgba(14,22,38,.55)}
.pt figcaption{display:inline-block;margin-top:-28px;position:relative;background:#fff;border:1px solid #EFE8DA;border-radius:16px;padding:.7rem 1.4rem;font-size:.92rem;box-shadow:0 14px 30px -18px rgba(14,22,38,.4)}.pt figcaption b{display:block}
.fq{font-size:1.15rem;line-height:1.75;border-inline-start:3px solid var(--gd);padding-inline-start:1.2rem;margin:1.2rem 0}
.of{margin-top:clamp(64px,8vw,104px);display:grid;grid-template-columns:1.1fr .9fr;gap:28px;align-items:stretch}
.of>img{width:100%;height:100%;min-height:320px;object-fit:cover;border-radius:28px}
.fts{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:1.4rem}.ft{background:#fff;border-radius:18px;padding:1rem 1.1rem;border:1px solid #EFE8DA}.ft h4{font-size:1rem}.ft p{color:var(--mut);font-size:.88rem;line-height:1.55}
.gal{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:28px}.gal figure{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:3/2}
.gal img{width:100%;height:100%;object-fit:cover;transition:transform .6s}.gal figure:hover img{transform:scale(1.05)}
.gal figcaption{position:absolute;bottom:10px;inset-inline-start:10px;background:rgba(7,13,26,.72);color:#fff;font-size:.82rem;font-weight:600;padding:.25rem .7rem;border-radius:999px}
.aer{margin-top:14px;position:relative;border-radius:20px;overflow:hidden}.aer img{width:100%;height:220px;object-fit:cover}.aer span{position:absolute;bottom:12px;inset-inline-start:12px;background:#fff;font-size:.85rem;font-weight:600;padding:.3rem .8rem;border-radius:999px}
/* fee */
.fee{background:var(--nv);color:#EEF2FA}.fb{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,5vw,64px);align-items:center}
.fee .ld{color:#AEB9CF}.big{font:800 clamp(3rem,8vw,5.4rem)/1 var(--n);color:#fff}.big small{font:600 1.1rem var(--f);color:var(--gd2)}
.tr{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:1.4rem}.tr li{border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:.8rem;text-align:center}
.tr li.on{border-color:var(--gd);background:rgba(184,150,85,.14)}.tr b{display:block;font-family:var(--n);font-size:1.15rem;color:#fff}.tr span{font-size:.78rem;color:#9AA6BE;line-height:1.4;display:block}
/* cases + faq */
.css3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:2.4rem}.cs{background:#fff;border-radius:var(--r);padding:1.6rem;border:1px solid #EFE8DA;display:flex;flex-direction:column;gap:.5rem}
.cs .tg{font-size:.78rem;font-weight:700;color:var(--gd)}.cs h3{font-size:1.1rem;line-height:1.4}.cs p{color:var(--mut);font-size:.93rem;flex:1}.cs b{font:800 2rem var(--n);color:var(--bl)}.cs small{color:var(--mut)}
.fqg{display:grid;grid-template-columns:.8fr 1.2fr;gap:clamp(28px,5vw,64px)}
details{border-bottom:1px solid #E6DED0;padding:1.1rem 0}summary{cursor:pointer;font-weight:700;list-style:none;display:flex;justify-content:space-between;gap:1rem}summary::-webkit-details-marker{display:none}
summary::after{content:"+";color:var(--gd);font-size:1.4rem;line-height:1}details[open] summary::after{content:"–"}details p{color:var(--mut);margin-top:.6rem}
/* contact */
.ct{background:radial-gradient(700px 400px at 100% 0,rgba(31,175,90,.18),transparent 60%),var(--nv);color:#EEF2FA;text-align:center}
.ct .ld{color:#AEB9CF;margin:0 auto 1.8rem}.ct .cta{justify-content:center}.ct dl{display:flex;justify-content:center;gap:2.4rem;flex-wrap:wrap;margin-top:2.4rem;color:#AEB9CF;font-size:.95rem}.ct dt{color:var(--gd2);font-weight:700}
footer{background:#04080F;color:#6F7B92;font-size:.82rem;padding:28px 0 96px}footer .w{display:flex;flex-direction:column;gap:.4rem}footer a{text-decoration:underline}
.fab{position:fixed;bottom:20px;inset-inline-start:20px;z-index:60;width:60px;height:60px;border-radius:50%;background:var(--wa);color:#fff;display:grid;place-items:center;box-shadow:0 14px 34px -10px rgba(31,175,90,.8)}.fab svg{width:30px;height:30px}
.fab::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--wa);animation:pu 2.2s infinite}@keyframes pu{to{transform:scale(1.5);opacity:0}}
.rv{opacity:1}.anim .rv{opacity:0;transform:translateY(24px);transition:opacity .8s,transform .8s}.anim .rv.in{opacity:1;transform:none}
@media(max-width:980px){.hd nav{display:none}.hg,.fg,.of,.fb,.fqg{grid-template-columns:1fr}.cards,.css3{grid-template-columns:1fr}
.steps{grid-template-columns:1fr;gap:18px}.steps::before,.steps::after{top:28px;bottom:28px;inset-inline-start:26px;inset-inline-end:auto;width:3px;height:auto}.steps::after{transform-origin:top;transform:scaleY(var(--p,1))}
.st{flex-direction:row;align-items:flex-start}.pt{max-width:380px;margin-inline:auto}}
@media(max-width:600px){.w{width:calc(100% - 32px)}.hd .tel,.br small{display:none}.chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:-16px;padding-inline:16px}.chips::-webkit-scrollbar{display:none}
.gal{grid-template-columns:1fr 1fr}.fts{grid-template-columns:1fr}.tr{grid-template-columns:1fr 1fr}.cta .btn{flex:1}.fab{width:54px;height:54px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;

  const js = String.raw`(function(){
var R=document.documentElement;R.classList.remove('nojs');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)R.classList.add('anim');
var M=JSON.parse(document.getElementById('simData').textContent);
function $(s,c){return (c||document).querySelector(s)}function $$(s,c){return [].slice.call((c||document).querySelectorAll(s))}
var IO='IntersectionObserver' in window;
// generic reveal
var io=IO&&new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
$$('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
// the 4-step path: 1 → 2 → 3 → 4
var ol=$('#steps'),st=$$('.st',ol),q=0,last=0;
function show(s){var now=Date.now();q=Math.max(now,last+420);last=q;setTimeout(function(){s.classList.add('in')},q-now)}
if(IO){var po=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){ol.classList.add('go');show(x.target);po.unobserve(x.target)}})},{rootMargin:'0px 0px -12% 0px'});st.forEach(function(s){po.observe(s)})}else{ol.classList.add('go');st.forEach(show)}
// chips filter (Wolt style)
$$('.chips button').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k;$$('.chips button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
$$('.card').forEach(function(c){c.classList.toggle('dim',k!=='*'&&k.split(' ').indexOf(c.dataset.k)<0)})})});
// 3-click simulator → ready WhatsApp message
var s={},pn=$$('.pn'),dots=$$('.dots i');
function go(n){pn.forEach(function(p,i){p.classList.toggle('on',i===n)});dots.forEach(function(d,i){d.classList.toggle('on',i<=n)});$('#sst').textContent='שלב '+Math.min(n+1,3)+' מתוך 3';var h=pn[n].querySelector('h3');h&&h.focus({preventScroll:true})}
function opt(list,key){return list.map(function(t,i){return '<button type="button" data-'+key+'="'+i+'"><b>'+t+'</b>'+'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="m15 6-6 6 6 6"/></svg></button>'}).join('')}
$$('[data-need]').forEach(function(b){b.addEventListener('click',function(){s.need=b.dataset.need;var n=M.sim[s.need];$('#q2').textContent=n.t+': למי הליווי?';$('#o2').innerHTML=opt(n.who,'who');
$$('[data-who]').forEach(function(x){x.addEventListener('click',function(){s.who=n.who[x.dataset.who];go(2)})});go(1)})});
$('#o3').innerHTML=opt(M.when,'when');
$$('[data-when]').forEach(function(x){x.addEventListener('click',function(){s.when=M.when[x.dataset.when];var n=M.sim[s.need];
$('#rT').textContent=n.div;$('#rL').innerHTML=n.next.map(function(t){return '<li>'+t+'</li>'}).join('');
var msg='שלום אמיתי, הגעתי מהאתר.\nהצורך: '+n.t+'\nלמי: '+s.who+'\nמתי: '+s.when+'\nאשמח לתאם פגישת אבחון במשרד בראש העין ('+M.fee+').';
$('#rWa').href='https://wa.me/'+M.wa+'?text='+encodeURIComponent(msg);$('#rMsg').textContent=msg;go(3)})});
$$('[data-back]').forEach(function(b){b.addEventListener('click',function(){go(Math.max(0,pn.findIndex(function(p){return p.classList.contains('on')})-1))})});
$$('[data-reset]').forEach(function(b){b.addEventListener('click',function(){s={};go(0)})});
})();`;

  const simData = JSON.stringify({ sim: SIM, when: WHEN, wa: S.whatsapp, fee: F.text }).replace(/</g, '\\u003c');
  const sim = `<div class="sim" id="sim" aria-labelledby="simT">
<div class="sh"><div><span class="eb">בדיקה מהירה</span><h2 id="simT">3 קליקים להודעת וואטסאפ מוכנה</h2></div><div><div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div><small id="sst" aria-live="polite" style="color:#9AA6BE">שלב 1 מתוך 3</small></div></div>
<div class="pn on"><h3 tabindex="-1">מה המטרה שלכם?</h3><div class="op">${Object.entries(SIM).map(([k, v]) => `<button type="button" data-need="${k}"><span><b>${e(v.t)}</b><small>${e(v.s)}</small></span>${ARR}</button>`).join('')}</div></div>
<div class="pn"><h3 tabindex="-1" id="q2">למי הליווי?</h3><div class="op" id="o2"></div><div class="sm"><button type="button" data-back>חזרה</button></div></div>
<div class="pn"><h3 tabindex="-1">מתי זה רלוונטי?</h3><div class="op" id="o3"></div><div class="sm"><button type="button" data-back>חזרה</button></div></div>
<div class="pn"><h3 tabindex="-1">המסלול המומלץ לבדיקה</h3><div class="res"><span class="eb">החטיבה המטפלת</span><h4 id="rT"></h4><ol id="rL"></ol><a class="btn bwa" id="rWa" href="${wa('')}" target="_blank" rel="noopener">${WA_SVG} שליחת ההודעה בוואטסאפ</a></div>
<pre id="rMsg" hidden></pre><div class="sm"><span>פגישת אבחון: ${e(F.text)}</span><button type="button" data-reset>בדיקה חדשה</button></div></div>
</div>`;

  return `<!doctype html><html lang="he" dir="rtl" class="nojs"><head><meta name="robots" content="noindex, nofollow"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(H.title)}</title><meta name="description" content="${e(S.description)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@600;800&display=swap">
<style>${css}</style></head><body>
<header class="hd"><div class="w"><a class="br" href="#top"><b>${e(S.name)}</b><small>אשראי, מימון ומכרזים</small></a>
<nav aria-label="ניווט ראשי"><a href="#needs">לפי מטרה</a><a href="#path">הדרך</a><a href="#office">המשרד</a><a href="#fee">פגישת אבחון</a><a href="#faq">שאלות</a></nav>
<div class="cta"><a class="tel" href="${d.tel}">${e(d.phone)}</a><a class="btn bwa" href="${wa('שלום אמיתי, אשמח לתאם פגישת אבחון במשרד בראש העין')}" target="_blank" rel="noopener">${WA_SVG} וואטסאפ</a></div></div></header>
<main id="top">
<section class="hero"><div class="w hg"><div>
<span class="eb">${e(S.tagline)}</span>
<h1>${e(S.name)}<small>אשראי, מימון ומכרזים</small></h1>
<p class="ld">${e(S.description)}</p>
<div class="cta"><a class="btn bbl" href="#sim">לבדיקה ב-3 קליקים ${ARR}</a><a class="btn bwa" href="${wa('שלום אמיתי, אשמח לתאם פגישת אבחון במשרד בראש העין')}" target="_blank" rel="noopener">${WA_SVG} ${e(d.phone)}</a></div>
<div class="fc"><img src="${e(d.portrait)}" alt="אמיתי לוי" width="58" height="58"><div><b>אמיתי לוי • מייסד וראש הפירמה</b><span>${e(d.location)}</span></div></div>
</div>${sim}</div></section>

<section id="needs"><div class="w"><span class="eb">גישה מהירה לפי צורך</span><h2>מה אתם רוצים להשיג?</h2><p class="ld">בחרו מטרה, ותראו מיד איזו חטיבה מטפלת בה.</p>
<div class="chips" role="group" aria-label="סינון לפי מטרה">${chips.map(([t, k], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${e(t)}</button>`).join('')}</div>
<div class="cards">${cards}</div></div></section>

<section class="path" id="path"><div class="w"><div class="ph"><div><span class="eb">השיטה • הדרך</span><h2>ארבעה שלבים.<br>מהפגישה במשרד ועד הביצוע.</h2></div><p class="ld">${e(H.sub[1])}</p></div>
<ol class="steps" id="steps">${steps}</ol></div></section>

<section id="office"><div class="w"><div class="fg">
<figure class="pt rv"><img src="${e(d.portrait)}" alt="אמיתי לוי, מייסד וראש הפירמה" width="1080" height="1080"><figcaption><b>אמיתי לוי</b>מייסד וראש הפירמה</figcaption></figure>
<div class="rv"><span class="eb">נוכחות אישית ומקומית</span><h2>מולכם יושב אדם אחד שאחראי על התיק.</h2><p class="fq">${e(H.sub[3])} ${e(H.sub[4])}</p><p class="ld">${e(H.letter[1])}</p></div></div>
<div class="of"><div class="rv"><span class="eb">המשרד שלנו</span><h2 style="font-size:clamp(1.6rem,3.2vw,2.3rem)">${e(O.title)}</h2><p class="ld">${e(O.lead)} ${e(O.text)}</p><div class="fts">${feats}</div></div>
<img class="rv" src="${e(O.building)}" alt="Brain Embassy פארק אפק, ראש העין" loading="lazy"></div>
<div class="gal">${gal}</div>
<div class="aer"><img src="${e(O.aerial)}" alt="פארק אפק, ראש העין, מבט מהאוויר" loading="lazy"><span>פארק אפק, ראש העין • גישה מכבישים 5 ו-6</span></div>
</div></section>

<section class="fee" id="fee"><div class="w fb"><div class="rv"><span class="eb" style="color:var(--gd2)">פגישת אבחון במשרד בראש העין</span><div class="big">${F.amount} <small>ש״ח + מע״מ</small></div><p class="ld" style="margin-top:1rem">${e(F.note)}.</p></div>
<div class="rv"><p class="ld">${e(F.tiersText)}</p><ul class="tr">${tiers}</ul><div class="cta" style="margin-top:1.6rem"><a class="btn bwa" href="${wa(`שלום אמיתי, אשמח לתאם פגישת אבחון במשרד בראש העין (${F.text})`)}" target="_blank" rel="noopener">${WA_SVG} תיאום פגישת אבחון</a></div></div></div></section>

<section id="cases"><div class="w"><span class="eb">תיקים נבחרים</span><h2>תוצאות מהשטח</h2><div class="css3">${cases}</div></div></section>

<section class="path" id="faq"><div class="w fqg"><div><span class="eb">שאלות נפוצות</span><h2>לפני שנפגשים</h2><p class="ld">לא מצאתם תשובה? שלחו הודעה, ונחזור אליכם.</p></div><div>${faq}</div></div></section>

<section class="ct" id="contact"><div class="w"><span class="eb" style="color:var(--gd2)">הצעד הראשון</span><h2>פגישת אבחון אחת במשרד בראש העין.</h2><p class="ld">${e(S.tagline)}</p>
<div class="cta"><a class="btn bwa" href="${wa('שלום אמיתי, אשמח לתאם פגישת אבחון במשרד בראש העין')}" target="_blank" rel="noopener">${WA_SVG} וואטסאפ: ${e(d.phone)}</a><a class="btn bgh" href="${d.tel}">חיוג: ${e(d.phone)}</a></div>
<dl><div><dt>כתובת</dt><dd>${e(d.location)}</dd></div><div><dt>שעות</dt><dd>${e(S.hours)}</dd></div><div><dt>פגישת אבחון</dt><dd>${e(F.text)}</dd></div></dl></div></section>
</main>
<footer><div class="w"><span>© ${new Date().getFullYear()} ${e(S.fullName)} · סקיצת עיצוב פרטית (לא מאונדקסת)</span><span>צילומי המשרד: Brain Embassy פארק אפק${credits ? ' | ' + credits : ''}</span></div></footer>
<a class="fab" href="${wa('שלום אמיתי, אשמח לתאם פגישת אבחון במשרד בראש העין')}" target="_blank" rel="noopener" aria-label="וואטסאפ ${e(d.phone)}">${WA_SVG}</a>
<script type="application/json" id="simData">${simData}</script><script>${js}</script></body></html>`;
}
