// Sketch: "white & gold" — modern Swiss private banking, pearl white, champagne, midnight navy, brushed gold.
export function render(d) {
  const e = d.esc, s = d.site, h = d.home, WA = d.wa('שלום, אשמח לתאם פגישת אבחון בפירמה.');
  const pad = n => String(n + 1).padStart(2, '0');
  const ico = {
    wa: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z"/></svg>',
    tel: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    plus: '<svg class="pl" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.3"/></svg>',
    mark: '<svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="none" stroke="url(#g)" stroke-width="1"/><path d="M12 28 20 11l8 17M15.5 21h9" fill="none" stroke="#060C17" stroke-width="1.4"/><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9C08A"/><stop offset="1" stop-color="#9C7B3E"/></linearGradient></defs></svg>',
  };
  const faqs = (list, cls = '') => list.map(f => { const [q, a] = Array.isArray(f) ? f : [f.q, f.a];
    return `<details class="fq ${cls}"><summary><span>${e(q)}</span>${ico.plus}</summary><p>${e(a)}</p></details>`; }).join('');
  const divName = slug => (d.divisions.find(x => x.slug === slug) || {}).shortTitle || '';
  const date = iso => new Date(iso).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });

  const css = `
:root{--pearl:#FBFAF7;--champ:#F5F1E8;--ink:#060C17;--mute:#4A5263;--gold:#B89655;--gold2:#D9C08A;--gold3:#9C7B3E;--line:rgba(184,150,85,.35);--sh:0 30px 80px -30px rgba(6,12,23,.14),0 8px 24px -12px rgba(6,12,23,.06);--r:22px}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{font:300 17px/1.85 Heebo,system-ui,sans-serif;color:var(--ink);background:var(--pearl);overflow-x:hidden;-webkit-font-smoothing:antialiased}
img{max-width:100%;display:block}a{color:inherit;text-decoration:none}
.lat{font-family:'Plus Jakarta Sans',Heebo,sans-serif}
.wrap{width:min(1180px,100% - 40px);margin-inline:auto}
section{padding:clamp(80px,11vw,150px) 0;position:relative}
.alt{background:var(--champ)}
.eb{font:500 11px/1.6 'Plus Jakarta Sans',sans-serif;letter-spacing:.28em;color:var(--gold3);text-transform:uppercase;display:flex;align-items:center;gap:14px;margin-bottom:22px}
.eb:before{content:"";width:34px;height:1px;background:var(--gold)}
h1,h2,h3{font-weight:200;letter-spacing:-.025em;line-height:1.12}
h2.t{font-size:clamp(34px,5.4vw,62px);max-width:16ch;margin-bottom:24px}
h3{font-weight:600;font-size:19px;letter-spacing:-.005em;line-height:1.4}
.lead{color:var(--mute);max-width:60ch;font-size:18px}
.hr{height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);border:0;opacity:.6}
.u{background:linear-gradient(var(--gold),var(--gold)) 100% 100%/0 1px no-repeat;transition:background-size .5s}.u:hover{background-size:100% 1px}
.btn{display:inline-flex;align-items:center;gap:10px;padding:15px 28px;border-radius:999px;font:500 15px Heebo,sans-serif;letter-spacing:.01em;transition:transform .3s,box-shadow .3s;cursor:pointer;border:0}
.btn.g{background:linear-gradient(135deg,#CDB079,#B89655 45%,#9C7B3E);color:#fff;box-shadow:0 14px 30px -14px rgba(156,123,62,.7)}
.btn.o{border:1px solid var(--gold);color:var(--ink);background:rgba(255,255,255,.6)}
.btn:hover{transform:translateY(-2px);box-shadow:0 20px 40px -18px rgba(156,123,62,.8)}
.card{background:#fff;border-radius:var(--r);box-shadow:var(--sh);border:1px solid rgba(184,150,85,.14)}
/* nav */
.back{display:block;text-align:center;font-size:12px;color:var(--mute);padding:7px;background:var(--champ);border-bottom:1px solid var(--line)}
nav{position:sticky;top:0;z-index:50;background:rgba(251,250,247,.82);backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid rgba(184,150,85,.2)}
nav .wrap{display:flex;align-items:center;justify-content:space-between;height:74px;gap:20px}
.brand{display:flex;align-items:center;gap:12px}.brand b{font-weight:600;font-size:17px;display:block;line-height:1.1}.brand small{font:500 9.5px 'Plus Jakarta Sans';letter-spacing:.24em;color:var(--gold3)}
.links{display:none;gap:30px;font-size:15px;font-weight:400}
nav .btn{padding:10px 20px;font-size:14px}
@media(min-width:980px){.links{display:flex}}
/* hero */
.hero{padding:clamp(50px,8vw,110px) 0 clamp(70px,9vw,120px)}
.hero .wrap{display:grid;gap:56px;align-items:center}
@media(min-width:960px){.hero .wrap{grid-template-columns:1.1fr .9fr}}
.hero h1{font-size:clamp(38px,6.2vw,78px);margin-bottom:30px}
.hero h1 em{font-style:normal;background:linear-gradient(120deg,#9C7B3E,#CDB079 50%,#9C7B3E);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero .lead p+p{margin-top:10px}.hero .lead p:first-child{color:var(--ink);font-weight:400}
.ctas{display:flex;flex-wrap:wrap;gap:14px;margin-top:38px}
.frame{position:relative;border-radius:200px 200px 28px 28px;overflow:hidden;aspect-ratio:4/5;box-shadow:var(--sh);border:1px solid var(--line);max-width:480px;justify-self:center;width:100%}
.frame img{width:100%;height:100%;object-fit:cover;filter:saturate(.75) brightness(1.08)}
.frame:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(251,250,247,.15),rgba(251,250,247,0) 40%,rgba(6,12,23,.25))}
.chip{position:absolute;z-index:2;inset-inline-start:22px;bottom:22px;inset-inline-end:22px;padding:18px 20px;border-radius:16px;background:rgba(255,255,255,.88);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-size:14px;line-height:1.6;display:flex;gap:14px;align-items:center}
.chip b{font:300 30px 'Plus Jakarta Sans';color:var(--gold3);white-space:nowrap}
/* stats */
.stats{display:grid;grid-template-columns:repeat(2,1fr);border-block:1px solid var(--line)}
@media(min-width:860px){.stats{grid-template-columns:repeat(4,1fr)}}
.stat{padding:40px 22px;text-align:center}.stat+.stat{border-inline-start:1px solid var(--line)}
@media(max-width:859px){.stat:nth-child(3){border-inline-start:0}.stat:nth-child(n+3){border-top:1px solid var(--line)}}
.stat b{display:block;font:200 clamp(40px,6vw,62px)/1 'Plus Jakarta Sans';letter-spacing:-.04em;color:var(--ink)}.stat b span{font:300 16px Heebo;color:var(--gold3);letter-spacing:0;margin-inline-start:4px}
.stat small{display:block;margin-top:12px;font-size:14px;color:var(--mute);line-height:1.5}
/* pillars */
.grid4{display:grid;gap:22px;margin-top:60px}
@media(min-width:700px){.grid4{grid-template-columns:repeat(2,1fr)}}@media(min-width:1100px){.grid4{grid-template-columns:repeat(4,1fr)}}
.pil{padding:38px 30px}.pil i{font:300 13px 'Plus Jakarta Sans';color:var(--gold3);letter-spacing:.2em;font-style:normal;display:block;padding-bottom:22px;margin-bottom:22px;border-bottom:1px solid var(--line)}
.pil p{color:var(--mute);font-size:15.5px;margin-top:10px}
/* letter */
.letter{display:grid;gap:50px}@media(min-width:960px){.letter{grid-template-columns:.8fr 1.2fr}}
.letter .side{position:sticky;top:120px;align-self:start}
.letter .side img{border-radius:var(--r);aspect-ratio:4/3;object-fit:cover;margin-top:34px;filter:saturate(.7) brightness(1.06);box-shadow:var(--sh)}
.paper{padding:clamp(30px,5vw,64px)}.paper p{font-size:18px;color:#1E2533}.paper p+p{margin-top:22px}
.paper p:first-child:first-letter{font:200 64px/.9 Heebo;float:right;margin-inline-end:10px;color:var(--gold3)}
.sig{margin-top:40px;padding-top:26px;border-top:1px solid var(--line);display:flex;align-items:center;gap:18px}
.sig svg{flex:none}.sig b{font-weight:600;display:block}.sig small{color:var(--mute);font-size:14px}
/* divisions */
.divs{display:grid;gap:24px;margin-top:60px}@media(min-width:960px){.divs{grid-template-columns:repeat(3,1fr)}}
.dv{overflow:hidden;display:flex;flex-direction:column;transition:transform .5s,box-shadow .5s}.dv:hover{transform:translateY(-6px)}
.dv .im{aspect-ratio:16/10;overflow:hidden}.dv .im img{width:100%;height:100%;object-fit:cover;filter:saturate(.7) brightness(1.08);transition:transform 1.2s}.dv:hover .im img{transform:scale(1.05)}
.dv .bd{padding:30px;display:flex;flex-direction:column;flex:1}.dv .n{font:300 12px 'Plus Jakarta Sans';letter-spacing:.24em;color:var(--gold3)}
.dv h3{font-size:22px;margin:10px 0 12px}.dv p{color:var(--mute);font-size:15.5px;flex:1}
.dv .more{margin-top:24px;display:inline-flex;gap:8px;align-items:center;font-weight:500;font-size:15px;color:var(--gold3);align-self:flex-start}
.dfull{margin-top:28px}
.dfull>details{background:#fff;border-radius:var(--r);box-shadow:var(--sh);border:1px solid rgba(184,150,85,.14);margin-top:18px;scroll-margin-top:100px}
.dfull>details>summary{list-style:none;cursor:pointer;padding:28px clamp(22px,4vw,44px);display:flex;align-items:center;gap:18px}
.dfull>details>summary::-webkit-details-marker,.fq summary::-webkit-details-marker{display:none}
.dfull>details>summary .n{font:200 34px 'Plus Jakarta Sans';color:var(--gold)}.dfull>details>summary h3{flex:1;font-size:clamp(18px,2.4vw,24px);font-weight:400}
.pl{flex:none;color:var(--gold3);transition:transform .4s}details[open]>summary .pl{transform:rotate(45deg)}
.dbody{padding:0 clamp(22px,4vw,44px) 44px;border-top:1px solid var(--line)}
.dbody .dl{font-size:20px;font-weight:300;padding-top:34px;max-width:70ch}
.prose{margin-top:24px;color:#1E2533;max-width:72ch}.prose h2{font-size:clamp(24px,3vw,32px);margin:34px 0 14px}.prose h3{margin:26px 0 8px}.prose p+p{margin-top:14px}.prose ul{padding-inline-start:22px;margin:12px 0}.prose li{margin:6px 0}.prose li::marker{color:var(--gold)}
.sub{font:500 11px 'Plus Jakarta Sans';letter-spacing:.26em;color:var(--gold3);margin:46px 0 20px;text-transform:uppercase}
.svc{display:grid;gap:1px;background:var(--line);border:1px solid var(--line);border-radius:16px;overflow:hidden}@media(min-width:760px){.svc{grid-template-columns:repeat(3,1fr)}}
.svc div{background:#fff;padding:26px}.svc h4{font-weight:600;font-size:16px;margin-bottom:6px}.svc p{font-size:14.5px;color:var(--mute);line-height:1.75}
.who{list-style:none;display:grid;gap:10px}.who li{display:flex;gap:14px;align-items:baseline;font-size:16px}.who li:before{content:"";flex:none;width:18px;height:1px;background:var(--gold);transform:translateY(-5px)}
/* method */
.steps{margin-top:60px;display:grid;gap:0}
.st{display:grid;grid-template-columns:auto 1fr;gap:clamp(20px,4vw,60px);padding:40px 0;border-top:1px solid var(--line)}.st:last-child{border-bottom:1px solid var(--line)}
.st .n{font:200 clamp(54px,8vw,96px)/.9 'Plus Jakarta Sans';letter-spacing:-.05em;background:linear-gradient(180deg,#D9C08A,#9C7B3E);-webkit-background-clip:text;background-clip:text;color:transparent}
.st h3{font-size:clamp(19px,2.4vw,24px);font-weight:400;margin-bottom:10px}.st p{color:var(--mute);max-width:64ch}
.fee{margin-top:50px;padding:clamp(28px,4vw,48px);display:grid;gap:24px;align-items:center}@media(min-width:860px){.fee{grid-template-columns:auto 1fr auto}}
.fee b{font:200 clamp(38px,5vw,56px)/1 'Plus Jakarta Sans';letter-spacing:-.03em;color:var(--gold3);white-space:nowrap}.fee b small{font:300 18px Heebo;color:var(--ink)}
.fee p{color:var(--mute);font-size:15.5px}.fee p strong{color:var(--ink);font-weight:500}
/* cases */
.cases{display:grid;gap:24px;margin-top:60px}@media(min-width:1000px){.cases{grid-template-columns:repeat(3,1fr)}}
.cs{padding:36px 32px;display:flex;flex-direction:column}
.cs .tag{font-size:12.5px;color:var(--gold3);font-weight:500;letter-spacing:.04em}
.cs .m{font:200 clamp(46px,5vw,60px)/1 'Plus Jakarta Sans';letter-spacing:-.04em;margin:22px 0 6px;background:linear-gradient(135deg,#CDB079,#9C7B3E);-webkit-background-clip:text;background-clip:text;color:transparent}
.cs .ml{font-size:13.5px;color:var(--mute);padding-bottom:22px;border-bottom:1px solid var(--line)}
.cs h3{margin:22px 0 14px;font-size:18px}
.cs dl{display:grid;gap:14px;font-size:14.5px;color:var(--mute);line-height:1.75}.cs dt{font-weight:600;color:var(--ink);font-size:13px;letter-spacing:.02em}
/* insights */
.ins{margin-top:50px;border-top:1px solid var(--line)}
.in{display:grid;gap:10px;padding:32px 0;border-bottom:1px solid var(--line);transition:padding .4s}
@media(min-width:900px){.in{grid-template-columns:200px 1fr auto;gap:40px;align-items:start}}
.in:hover{padding-inline-start:12px}.in .meta{font-size:13px;color:var(--gold3)}.in .meta span{display:block;color:var(--mute);font-family:'Plus Jakarta Sans'}
.in h3{font-weight:400;font-size:clamp(18px,2.2vw,22px)}.in p{color:var(--mute);font-size:15px;margin-top:8px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.in .go{color:var(--gold3);display:none}@media(min-width:900px){.in .go{display:block;padding-top:6px}}
/* faq */
.faqw{display:grid;gap:50px}@media(min-width:960px){.faqw{grid-template-columns:.7fr 1.3fr}}
.fq{border-bottom:1px solid var(--line)}.fq:first-child{border-top:1px solid var(--line)}
.fq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:20px;align-items:center;padding:24px 0;font-size:17.5px;font-weight:400;transition:color .3s}.fq summary:hover{color:var(--gold3)}
.fq p{padding:0 0 26px;color:var(--mute);max-width:66ch}
.fq.s summary{font-size:16px;padding:18px 0}
/* contact */
.ct{display:grid;gap:30px}@media(min-width:960px){.ct{grid-template-columns:.9fr 1.1fr}}
.info{list-style:none;margin-top:36px;display:grid;gap:0}
.info li{display:flex;gap:16px;align-items:center;padding:20px 0;border-top:1px solid var(--line);font-size:16px}.info li:last-child{border-bottom:1px solid var(--line)}
.info svg{color:var(--gold3);flex:none}.info small{display:block;color:var(--mute);font-size:13px}
.info .ph{font-family:'Plus Jakarta Sans';font-weight:400;letter-spacing:.03em;direction:ltr;unicode-bidi:embed}
form{padding:clamp(28px,4vw,50px);display:grid;gap:22px}
.row{display:grid;gap:22px}@media(min-width:620px){.row{grid-template-columns:1fr 1fr}}
label{display:grid;gap:8px;font-size:13px;font-weight:500;letter-spacing:.02em}
input,select,textarea{font:300 16px Heebo,sans-serif;color:var(--ink);background:transparent;border:0;border-bottom:1px solid rgba(6,12,23,.18);padding:10px 2px;border-radius:0;outline:0;transition:border-color .3s;width:100%;appearance:none;-webkit-appearance:none}
select{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12'%3E%3Cpath d='M2 4l4 4 4-4' fill='none' stroke='%23B89655'/%3E%3C/svg%3E") no-repeat left 4px center}
input:focus,select:focus,textarea:focus{border-color:var(--gold)}textarea{resize:vertical;min-height:90px}
.fnote{font-size:13px;color:var(--mute)}
footer{padding:60px 0 110px;border-top:1px solid var(--line);font-size:14px;color:var(--mute)}
footer .wrap{display:flex;flex-wrap:wrap;gap:20px;justify-content:space-between;align-items:center}
.fab{position:fixed;bottom:20px;inset-inline-start:20px;z-index:60;display:flex;align-items:center;gap:9px;padding:12px 18px;border-radius:999px;background:#fff;border:1px solid var(--gold);color:var(--ink);font-size:14px;font-weight:500;box-shadow:0 16px 40px -16px rgba(6,12,23,.35);transition:transform .3s}.fab svg{color:var(--gold3)}.fab:hover{transform:translateY(-3px)}
.js .rv{opacity:0;transform:translateY(26px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}.js .rv.shown{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.js .rv{opacity:1;transform:none;transition:none}html{scroll-behavior:auto}}
`;

  const opts = d.divisions.map(x => `<option>${e(x.shortTitle)}</option>`).join('') + '<option>אחר</option>';

  return `<!doctype html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${e(h.title)}</title>
<meta name="description" content="${e(h.description)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@200;300;400;500;600&family=Plus+Jakarta+Sans:wght@200;300;400;500&display=swap">
<style>${css}.frame.pt{background:radial-gradient(circle at 50% 38%,#16264a,#05080F 72%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:34px 26px 30px;gap:18px;aspect-ratio:auto;border:1px solid rgba(184,150,85,.5)}
.frame.pt:after{display:none}
.frame.pt img{width:min(100%,330px);height:auto;aspect-ratio:1;border-radius:50%;object-fit:cover;object-position:top center;filter:none;box-shadow:0 0 0 2px rgba(217,192,138,.9),0 30px 60px -20px rgba(0,0,0,.6)}
.frame.pt .bar{width:64%;height:3px;border-radius:3px;background:linear-gradient(90deg,transparent,#D9C08A 20%,#B89655 50%,#D9C08A 80%,transparent)}
.frame.pt .nm{color:#fff;text-align:center;font-weight:600;letter-spacing:-.01em}.frame.pt .nm small{display:block;color:#D9C08A;font-weight:400;font-size:13px;letter-spacing:.04em;margin-top:2px}
.frame.pt .chip{position:static;margin:0}
.letter .side .ptl{margin-top:34px;display:flex;align-items:center;gap:18px;padding:18px;background:#fff;border-radius:var(--r);box-shadow:var(--sh);border:1px solid var(--line)}
.letter .side .ptl img{width:112px;height:112px;margin:0;aspect-ratio:1;border-radius:50%;object-fit:cover;object-position:top center;filter:none;box-shadow:0 0 0 2px var(--gold)}
.letter .side .ptl b{display:block;font-weight:600}.letter .side .ptl small{color:var(--gold3)}
.locm{display:none;font-size:13px;color:var(--mute);align-items:center;gap:6px;white-space:nowrap}.locm svg{width:15px;height:15px;color:var(--gold)}@media(min-width:1180px){.locm{display:inline-flex}}
.offw{display:grid;gap:26px;margin-top:50px}@media(min-width:960px){.offw{grid-template-columns:1.15fr .85fr}}
.offp{position:relative;border-radius:var(--r);overflow:hidden;min-height:340px;box-shadow:var(--sh)}
.offp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.offp figcaption{position:absolute;inset-inline:16px;bottom:16px;background:rgba(255,255,255,.9);backdrop-filter:blur(10px);border-radius:14px;padding:12px 16px;font-size:13.5px;color:var(--mute);border:1px solid var(--line)}
.offp figcaption b{display:block;color:var(--ink);font-weight:600;font-size:15px}
.offl{display:grid;gap:0;align-content:start}.offl div{padding:20px 0;border-bottom:1px solid var(--line)}.offl div:first-child{border-top:1px solid var(--line)}
.offl h3{font-weight:600;font-size:18px}.offl p{color:var(--mute);font-size:15px;margin-top:4px}
.offg{display:grid;gap:14px;margin-top:26px;grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.offg img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;box-shadow:var(--sh)}
.cred{font-size:11.5px;color:var(--mute);margin-top:14px;line-height:1.7;flex-basis:100%}.cred a{color:inherit}
.btn{white-space:nowrap}@media(max-width:520px){.brand small{display:none}}.eb.he{font:500 14px/1.7 Heebo,sans-serif;letter-spacing:0}.brand small{font:500 12px Heebo,sans-serif;letter-spacing:0}</style>
<script>document.documentElement.className='js'</script>
</head>
<body>
<a class="back" href="../">← חזרה לבחירת סקיצה</a>
<nav><div class="wrap">
  <a class="brand" href="#top">${ico.mark}<span><b>${e(s.name)}</b><small>אשראי, מימון ומכרזים</small></span></a>
  <div class="links"><a class="u" href="#divisions">חטיבות</a><a class="u" href="#method">שיטה</a><a class="u" href="#cases">מקרי בוחן</a><a class="u" href="#insights">תובנות</a><a class="u" href="#faq">שאלות</a></div>
  ${d.location ? `<span class="locm">${ico.pin}${e(d.location)}</span>` : ''}<a class="btn o" href="#contact">קביעת פגישה</a>
</div></nav>

<header class="hero" id="top"><div class="wrap">
  <div class="rv">
    <div class="eb he">${e(h.eyebrow)}</div>
    <h1>${e(h.headline).replace(/(אנחנו בונים את המסלול לאישור\.?)/, '<em>$1</em>')}</h1>
    <div class="lead">${h.sub.map(p => `<p>${e(p)}</p>`).join('')}</div>
    <div class="ctas"><a class="btn g" href="${WA}" target="_blank" rel="noopener">${ico.wa} שיחה בוואטסאפ</a><a class="btn o" href="#contact">תיאום פגישת אבחון</a></div>
  </div>
  ${d.portrait ? `<figure class="frame pt rv"><img src="${d.portrait}" alt="אמיתי לוי, מייסד וראש הפירמה" loading="eager" fetchpriority="high"><span class="bar"></span><div class="nm">אמיתי לוי<small>מייסד וראש הפירמה · ${e(d.location)}</small></div>
    <figcaption class="chip">` : `<figure class="frame rv"><img src="${d.img.glass}" alt="חזית זכוכית של מגדל משרדים" loading="eager">
    <figcaption class="chip">`}<b class="lat">${e(d.fee.text.split(' ')[0])}<small style="font-size:14px"> ₪</small></b><span>פגישת אבחון אישית ב-${e(d.location || 'פארק אפק, ראש העין')} — מקוזזת במלואה מעמלת ההצלחה.</span></figcaption></figure>
</div></header>

<div class="wrap"><div class="stats rv">${d.stats.map(([n, suf, l]) => `<div class="stat"><b data-n="${n}">${n}<span>${e(suf.trim())}</span></b><small>${e(l)}</small></div>`).join('')}</div></div>

<section id="pillars"><div class="wrap">
  <div class="rv"><div class="eb lat">WHY US</div><h2 class="t">שכבה אחת מעל. מוקד סמכות אחד.</h2><p class="lead">${e(s.tagline)}.</p></div>
  <div class="grid4">${h.pillars.map(([t, x], i) => `<article class="card pil rv"><i>${pad(i)}</i><h3>${e(t)}</h3><p>${e(x)}</p></article>`).join('')}</div>
</div></section>

<section class="alt" id="letter"><div class="wrap letter">
  <div class="side rv"><div class="eb lat">FOUNDER'S LETTER</div><h2 class="t">מכתב מהמייסד</h2><p class="lead">למה פירמת בוטיק, ולמה דווקא כך.</p>${d.portrait ? `<div class="ptl"><img src="${d.portrait}" alt="אמיתי לוי" loading="lazy"><div><b>אמיתי לוי</b><small>מייסד וראש הפירמה</small></div></div>` : `<img src="${d.img.office}" alt="משרד הפירמה" loading="lazy">`}</div>
  <article class="card paper rv">${h.letter.map(p => `<p>${e(p)}</p>`).join('')}
    <div class="sig">${ico.mark}<div><b>אמיתי לוי — מייסד וראש הפירמה</b><small>${e(s.name)} · ${e(d.location || 'פארק אפק, ראש העין')}</small></div></div></article>
</div></section>

<section id="divisions"><div class="wrap">
  <div class="rv"><div class="eb lat">THREE DIVISIONS</div><h2 class="t">שלוש חטיבות, קורת גג אחת</h2><p class="lead">כל חטיבה מאוישת במומחים ייעודיים, וכולן פועלות תחת פיקוח ישיר של אמיתי לוי.</p></div>
  <div class="divs">${d.divisions.map(x => `<article class="card dv rv"><div class="im"><img src="${d.img[x.slug]}" alt="${e(x.shortTitle)}" loading="lazy"></div><div class="bd"><span class="n">${e(x.num)} — ${e(x.eyebrow)}</span><h3>${e(x.title)}</h3><p>${e(x.cardText)}</p><a class="more u" href="#d-${x.slug}" data-open="d-${x.slug}">לפירוט החטיבה ${ico.arrow}</a></div></article>`).join('')}</div>
  <div class="dfull">${d.divisions.map(x => `<details id="d-${x.slug}" class="rv"><summary><span class="n">${e(x.num)}</span><h3>${e(x.title)}</h3>${ico.plus}</summary><div class="dbody">
    <p class="dl">${e(x.lead)}</p>
    <div class="prose">${d.body(x.bodyHtml)}</div>
    <div class="sub">שירותי החטיבה</div>
    <div class="svc">${x.services.map(v => `<div><h4>${e(v.title)}</h4><p>${e(v.text)}</p></div>`).join('')}</div>
    <div class="sub">למי זה מתאים</div>
    <ul class="who">${x.whoFor.map(w => `<li>${e(w)}</li>`).join('')}</ul>
    <div class="sub">שאלות נפוצות — ${e(x.shortTitle)}</div>
    <div>${faqs(x.faq, 's')}</div>
    <div class="ctas"><a class="btn g" href="${d.wa('שלום, אשמח לשוחח על ' + x.title)}" target="_blank" rel="noopener">${ico.wa} פנייה לחטיבה</a></div>
  </div></details>`).join('')}</div>
</div></section>

<section class="alt" id="method"><div class="wrap">
  <div class="rv"><div class="eb lat">METHODOLOGY</div><h2 class="t">ארבעה שלבים, מהלך אחד</h2><p class="lead">מהישיבה הראשונה במשרד ועד העמדת הכספים או הגשת המכרז.</p></div>
  <div class="steps">${h.method.map(([t, x], i) => `<div class="st rv"><span class="n">${pad(i)}</span><div><h3>${e(t)}</h3><p>${e(x)}</p></div></div>`).join('')}</div>
  <div class="card fee rv"><b>${e(d.fee.text.replace(' + מע״מ', ''))}<small> + מע״מ</small></b><p><strong>פגישת אבחון ופתיחת תיק בפארק אפק, ראש העין.</strong><br>${e(d.fee.note)}.<span class="tiers" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${d.fee.tiers.map(([p, w], i) => `<span style="padding:4px 10px;border-radius:999px;font-size:13px;border:1px solid rgba(184,150,85,.5);${i ? 'opacity:.75' : 'font-weight:700'}">${p} ש״ח · ${e(w)}</span>`).join('')}</span></p><a class="btn g" href="#contact">תיאום פגישה</a></div>
</div></section>

<section id="cases"><div class="wrap">
  <div class="rv"><div class="eb lat">CASE STUDIES</div><h2 class="t">מקרי בוחן</h2><p class="lead">פרטים מזהים שונו לשמירת סודיות הלקוחות.</p></div>
  <div class="cases">${h.cases.map(c => `<article class="card cs rv"><span class="tag">${e(c.tag)}</span><div class="m">${e(c.metric)}</div><div class="ml">${e(c.metricLabel)}</div><h3>${e(c.title)}</h3><dl><div><dt>האתגר</dt><dd>${e(c.challenge)}</dd></div><div><dt>המהלך</dt><dd>${e(c.move)}</dd></div><div><dt>התוצאה</dt><dd>${e(c.result)}</dd></div></dl></article>`).join('')}</div>
</div></section>

<section class="alt" id="insights"><div class="wrap">
  <div class="rv"><div class="eb lat">INSIGHTS</div><h2 class="t">תובנות ומאמרים</h2><p class="lead">ניתוחים מקצועיים מתוך העבודה היומיומית של הפירמה.</p></div>
  <div class="ins">${d.articles.map(a => `<a class="in rv" href="${d.articleUrl(a.slug)}"><div class="meta">${e(divName(a.division))}<span>${e(date(a.datePublished))}</span></div><div><h3 class="u" style="display:inline">${e(a.title)}</h3><p>${e(a.summary)}</p></div><span class="go">${ico.arrow}</span></a>`).join('')}</div>
</div></section>

<section id="faq"><div class="wrap faqw">
  <div class="rv"><div class="eb lat">FAQ</div><h2 class="t">שאלות נפוצות</h2><p class="lead">לא מצאתם תשובה? <a class="u" style="color:var(--gold3)" href="${WA}" target="_blank" rel="noopener">כתבו לנו בוואטסאפ</a>.</p></div>
  <div class="rv">${faqs(h.faq)}</div>
</div></section>

${d.office ? `<section id="office"><div class="wrap">
  <div class="rv"><div class="eb lat">OUR OFFICES</div><h2 class="t" style="max-width:22ch">${e(d.office.title)}</h2><p class="lead">${e(d.office.lead)}</p></div>
  <div class="offw"><figure class="offp rv"><img src="${d.office.atmos}" alt="${e(d.office.atmosCaption)}" loading="lazy"><figcaption><b>${e(d.location)}</b>${e(d.office.text)}</figcaption></figure>
  <div class="offl rv">${d.office.features.map(([t, x]) => `<div><h3>${e(t)}</h3><p>${e(x)}</p></div>`).join('')}</div></div>
  ${d.office.photos.length ? `<div class="offg">${d.office.photos.map(src => `<img src="${src}" alt="Brain Embassy פארק אפק" loading="lazy">`).join('')}</div>` : ''}
</div></section>` : ''}
<section class="alt" id="contact"><div class="wrap ct">
  <div class="rv"><div class="eb lat">CONTACT</div><h2 class="t">נקבע ישיבת עבודה</h2><p class="lead">השאירו פרטים והודעה תיפתח בוואטסאפ, מוכנה לשליחה. נחזור אליכם לתיאום פגישת האבחון.</p>
    <ul class="info">
      <li>${ico.pin}<div>${e(d.location || s.address.street + ', ' + s.address.city)}<small>המשרד — פגישות בתיאום מראש</small></div></li>
      <li>${ico.tel}<a class="u ph" href="${d.tel}">${e(d.phone)}</a></li>
      <li>${ico.wa}<a class="u" href="${WA}" target="_blank" rel="noopener">וואטסאפ ישיר</a></li>
      <li>${ico.clock}<div>${e(s.hours)}<small>${e(d.fee.text)} · ${e(d.fee.note)}</small></div></li>
    </ul></div>
  <form class="card rv" id="lead" action="https://wa.me/972523898467" method="get" target="_blank">
    <div class="row"><label>שם מלא<input name="name" required autocomplete="name"></label><label>טלפון<input name="phone" type="tel" required autocomplete="tel" inputmode="tel"></label></div>
    <label>נושא הפנייה<select name="topic">${opts}</select></label>
    <label>הודעה קצרה<textarea name="msg" rows="3"></textarea></label>
    <div class="ctas" style="margin-top:6px;align-items:center"><button class="btn g" type="submit">${ico.wa} שליחה בוואטסאפ</button><a class="fnote u" href="${WA}" target="_blank" rel="noopener">או פתחו שיחה ישירה</a></div>
    <p class="fnote">הפרטים אינם נשמרים באתר; הם מועברים רק להודעת הוואטסאפ שתפתח אצלכם.</p>
  </form>
</div></section>

<footer><div class="wrap"><div class="brand">${ico.mark}<span><b>${e(s.name)}</b><small>${e(s.address.street)} · ${e(s.address.city)}</small></span></div>
  <div><a class="u ph" href="${d.tel}">${e(d.phone)}</a> · <a class="u" href="../">← חזרה לבחירת סקיצה</a></div>${d.credits ? `<p class="cred">צילומי ישראל: Wikimedia Commons — ${d.credits.map(c => `<a href="${c.source}" target="_blank" rel="noopener">${e(c.author)} (${e(c.license)})</a>`).join(' · ')}</p>` : ''}</div></footer>

<a class="fab" href="${WA}" target="_blank" rel="noopener" aria-label="וואטסאפ">${ico.wa}<span>וואטסאפ</span></a>

<script>
(()=>{const io='IntersectionObserver'in window&&new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('shown');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('shown'));
document.querySelectorAll('[data-open]').forEach(a=>a.addEventListener('click',()=>{const t=document.getElementById(a.dataset.open);if(t)t.open=true}));
if(location.hash.startsWith('#d-')){const t=document.querySelector(location.hash);if(t)t.open=true}
document.getElementById('lead').addEventListener('submit',ev=>{ev.preventDefault();const f=new FormData(ev.target),g=k=>(f.get(k)||'').trim();
const t='שלום, פנייה מהאתר:\\nשם: '+g('name')+'\\nטלפון: '+g('phone')+'\\nנושא: '+g('topic')+(g('msg')?'\\nהודעה: '+g('msg'):'');
window.open('https://wa.me/972523898467?text='+encodeURIComponent(t),'_blank','noopener')})})();
</script>
</body>
</html>`;
}
