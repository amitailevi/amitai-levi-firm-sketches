// Builds the sketch selector + 3 design sketches into docs/. Every page is noindex.
import { writeFileSync, mkdirSync, rmSync, existsSync, readFileSync, readdirSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { data, MAIN } from './data.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url)), OUT = join(ROOT, 'docs');
const SKETCHES = [
  ['wolt', '01', 'Wolt 2026', 'חוויית אפליקציה צעירה', 'צ׳יפים לסינון, כרטיסיות מעוגלות עם תמונות, קרוסלות ובר וואטסאפ צף במובייל.', data.img['complex-mortgages'], '#060C17'],
  ['madrid-white', '02', 'White & Gold', 'לבן-פנינה וזהב מוברש', 'בנקאות פרטית שוויצרית: בהיר, נקי, מאוורר, כרטיסיות לבנות מרחפות.', data.img.glass, '#B89655'],
  ['fintech-ultra', '03', 'Fintech Ultra', 'פינטק אינטראקטיבי', 'סימולטור היתכנות ב-3 קליקים, Bento נועז, כרטיסי תלת-ממד והמרה מהירה.', data.img['corporate-credit'], '#1B3A8A'],
  ['hybrid-fintech-path', '04', 'Hybrid Fintech Path', 'הסקיצה המשולבת', 'שלד Fintech עם סימולטור לוואטסאפ, צ׳יפים לפי מטרה, 4 שלבים בגלילה ונוכחות אישית במשרד בפארק אפק.', 'assets/img/be-park-afek/Park_Afek_Meeting_Room.jpg', '#B89655'],
];
const NOINDEX = '<meta name="robots" content="noindex, nofollow">';
const write = (p, html) => {
  if (!html.includes(NOINDEX)) html = html.replace(/<head>/i, `<head>${NOINDEX}`);
  const f = join(OUT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, html);
};

rmSync(OUT, { recursive: true, force: true });

// Israel edition (Wolt + white & gold only): local Israeli photos, portrait, Brain Embassy office section.
const A = f => `../assets/img/${f}`, BE = join(ROOT, 'assets/img/brain-embassy');
const credits = JSON.parse(readFileSync(join(ROOT, 'assets/img/credits.json'), 'utf8'));
const dataIL = { ...data,
  img: { ...data.img, hero: A('tlv-skyline.jpg'), glass: A('kirya-towers.jpg'), skyline: A('azrieli-toha.jpg'), 'corporate-credit': A('azrieli.jpg'), 'complex-mortgages': A('petah-tikva.jpg'), 'municipal-tenders': A('sarona.jpg') },
  portrait: A('amitai-levi.jpg'), location: 'Brain Embassy, פארק אפק ראש העין', credits: credits.filter(c => c.file !== 'park-afek-aerial.jpg'),
  office: {
    title: 'המשרדים ומרכז הפגישות שלנו – Brain Embassy, פארק אפק ראש העין',
    lead: 'משרדי הפירמה פועלים מתוך מספר חדרים פרטיים במתחם העסקים המוביל Brain Embassy בפארק אפק, ראש העין – סביבת עבודה מודרנית, שקטה ודיסקרטית בלב ציר גוש דן.',
    text: 'לרשות הפירמה ולקוחותיה עומדים חדרי ישיבות ההנהלה של המתחם, מתחמי האירוח ולאונג׳ העסקים, ואולמות ההדרכה וההכשרות. כך מתקיימות תחת קורת גג אחת פגישות האבחון הדיסקרטיות, ישיבות העבודה של צוות המומחים וההכשרות המקצועיות – עם חניה זמינה וגישה נוחה מכבישים 5 ו-6.',
    features: [['חדרים פרטיים לפירמה', 'עבודה שוטפת של צוות הפירמה בסביבה שקטה ומאובטחת.'], ['חדרי ישיבות הנהלה', 'פגישות אבחון וישיבות עבודה בדיסקרטיות מלאה.'], ['לאונג׳ ומתחמי אירוח', 'קבלת לקוחות, שותפים וגורמים מממנים ברמה הגבוהה ביותר.'], ['אולמות הדרכה והכשרה', 'הכשרות מקצועיות, סדנאות וימי עבודה לצוותים.']],
    atmos: A('petah-tikva.jpg'), atmosCaption: 'גוש דן מכיוון פתח תקווה – הסביבה העסקית של פארק אפק',
    photos: existsSync(BE) ? readdirSync(BE).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).map(f => A('brain-embassy/' + f)) : [],
  },
};
// Fintech edition: real Brain Embassy Park Afek photos (supplied by the firm: its own office) + portrait.
const P = f => A('be-park-afek/Park_Afek_' + f + '.jpg');
const dataFT = { ...data,
  img: { ...data.img, board: P('Open_Space'), glass: P('Open_Space2'), 'corporate-credit': P('Meeting_Room'), 'complex-mortgages': P('Company_Unit'), 'municipal-tenders': P('Open_Space_workstations'), office: A('amitai-levi.jpg'), skyline: P('Location_Benefits') },
  portrait: A('amitai-levi.jpg'), location: 'Brain Embassy, פארק אפק ראש העין',
  credits: credits.filter(c => c.file === 'park-afek-aerial.jpg'),
  office: {
    title: 'המשרדים ומרכז הפגישות שלנו – Brain Embassy, פארק אפק ראש העין',
    lead: 'הפירמה יושבת במתחם Brain Embassy בפארק אפק, ראש העין, ומחזיקה בו מספר חדרים פרטיים לעבודת הצוות השוטפת.',
    text: 'מעבר לחדרי הפירמה, אנחנו משתמשים במתחם לישיבות צוות, להכשרות וללימודים מקצועיים, ולפגישות האבחון עם לקוחות – בחדרי ישיבות שקטים ודיסקרטיים, עם חניה וגישה נוחה מכבישים 5 ו-6.',
    features: [['חדרי הפירמה', 'מספר חדרים פרטיים לעבודה שוטפת של צוות הפירמה.'], ['ישיבות צוות', 'חדרי ישיבות לעבודה משותפת על התיקים ולקבלת החלטות.'], ['הכשרות ולימודים', 'אולם הדרכות להכשרות מקצועיות, סדנאות וימי למידה.'], ['פגישות אבחון', `פגישה אישית במשרד – ${data.fee.text}, מקוזז במלואו מעמלת ההצלחה.`]],
    gallery: [['Company_Unit', 'חדרי הפירמה'], ['Meeting_Room', 'חדר ישיבות'], ['event_space', 'אולם הדרכות והכשרות'], ['Open_Space_workstations', 'עמדות עבודה'], ['Open_Space2', 'לאונג׳ ואירוח'], ['Kitchen', 'מטבח ופינת קפה']].map(([f, c]) => [P(f), c]),
    building: P('Location_Benefits'), aerial: A('park-afek-aerial.jpg'),
  },
};
const ISRAEL = new Set(['wolt', 'madrid-white']);
for (const [slug] of SKETCHES) {
  const f = join(ROOT, 'sketches', `${slug}.mjs`);
  if (!existsSync(f)) { console.warn(`skip ${slug} (not written yet)`); continue; }
  const { render } = await import(pathToFileURL(f).href + '?t=' + Date.now());
  write(`${slug}/index.html`, render(ISRAEL.has(slug) ? dataIL : (slug === 'fintech-ultra' || slug === 'hybrid-fintech-path') ? dataFT : data));
}

write('index.html', `<!doctype html><html lang="he" dir="rtl"><head>${NOINDEX}<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>סקיצות עיצוב | אמיתי לוי ושות׳</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;600;800&family=Plus+Jakarta+Sans:wght@600;700&display=swap">
<style>
*{box-sizing:border-box;margin:0}body{font-family:Heebo,system-ui,sans-serif;background:#060C17;color:#E6EAF2;min-height:100vh;padding:72px 20px 56px;position:relative;overflow-x:hidden}
body::before{content:"";position:fixed;width:900px;height:900px;top:-420px;inset-inline-end:-300px;background:radial-gradient(circle,rgba(184,150,85,.22),transparent 65%);filter:blur(40px);z-index:-1}
.w{max-width:1180px;margin:0 auto}.e{font:600 12px 'Plus Jakarta Sans';letter-spacing:.2em;color:#B89655;direction:ltr;display:inline-block}
h1{font-size:clamp(34px,5vw,58px);font-weight:800;letter-spacing:-.03em;line-height:1.1;margin:14px 0 12px}p.l{color:#97A3B8;font-size:18px;max-width:640px}
.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;margin-top:48px}
a.c{display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);text-decoration:none;color:inherit;transition:transform .35s cubic-bezier(.2,.7,.1,1),border-color .3s,box-shadow .35s}
a.c:hover{transform:translateY(-8px);border-color:rgba(184,150,85,.55);box-shadow:0 30px 60px -30px #000,0 0 50px -15px rgba(184,150,85,.4)}
.i{height:220px;background-size:cover;background-position:center;position:relative}.i::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(6,12,23,.85))}
.n{position:absolute;top:16px;inset-inline-start:16px;z-index:1;font:700 13px 'Plus Jakarta Sans';padding:6px 12px;border-radius:999px;background:rgba(6,12,23,.7);backdrop-filter:blur(8px);color:#E8CF97}
.b{padding:24px 26px 28px;display:flex;flex-direction:column;gap:8px;flex:1}.t{font:700 24px 'Plus Jakarta Sans';letter-spacing:-.02em;direction:ltr;text-align:right}.s{font-weight:600;color:#E8CF97}.d{color:#97A3B8;font-size:15.5px;line-height:1.6;flex:1}
.go{margin-top:14px;align-self:flex-start;padding:12px 22px;border-radius:999px;background:linear-gradient(135deg,#EAD3A0,#B89655);color:#140F05;font-weight:700;font-size:15px}
.m{margin-top:40px;padding:20px 24px;border-radius:18px;border:1px dashed rgba(255,255,255,.15);color:#97A3B8;font-size:15px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}.m a{color:#E8CF97}
@media(max-width:900px){.g{grid-template-columns:1fr}}
</style></head><body><main class="w"><span class="e">DESIGN SKETCHES · PRIVATE PREVIEW</span><h1>ארבע סקיצות עיצוב לבחירה</h1>
<p class="l">כל סקיצה היא אתר דמו מלא עם כל התוכן: 3 החטיבות, מתודולוגיית הליווי, תיקים נבחרים, שאלות נפוצות ויצירת קשר. בחר סקיצה כדי לפתוח אותה.</p>
<div class="g">${SKETCHES.map(([slug, n, name, sub, desc, img]) => `<a class="c" href="${slug}/"><div class="i" style="background-image:url('${img}')"><span class="n">סקיצה ${n}</span></div><div class="b"><span class="t">${name}</span><span class="s">${sub}</span><span class="d">${desc}</span><span class="go">לפתיחת הסקיצה ←</span></div></a>`).join('')}</div>
<div class="m"><span>עמוד זה ותתי-העמודים אינם מאונדקסים במנועי חיפוש.</span><a href="${MAIN}/">לאתר הראשי החי ←</a></div></main></body></html>`);
cpSync(join(ROOT, 'assets'), join(OUT, 'assets'), { recursive: true });
writeFileSync(join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
writeFileSync(join(OUT, '.nojekyll'), '');
console.log('✓ built docs/:', ['index.html', ...SKETCHES.filter(([s]) => existsSync(join(OUT, s))).map(([s]) => s + '/')].join(', '));
