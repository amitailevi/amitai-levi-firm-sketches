// Shared content for all sketches (copied read-only from the main site's content).
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, home } from './content/site.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const json = f => JSON.parse(readFileSync(f, 'utf8'));
const divisions = readdirSync(join(ROOT, 'content/divisions')).map(f => json(join(ROOT, 'content/divisions', f))).sort((a, b) => a.num.localeCompare(b.num));
const articles = json(join(ROOT, 'content/articles.json'));

const IMG = (id, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
export const MAIN = 'https://amitailevi.github.io/amitai-levi-firm';
const PHONE = '052-389-8467', WA = '972523898467';

export const data = {
  site: { ...site, phone: PHONE, whatsapp: WA },
  home, divisions, articles,
  phone: PHONE, tel: 'tel:+972523898467',
  wa: (text = 'שלום, אבקש לתאם פגישת אבחון במשרד בפארק אפק.') => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`,
  fee: site.fee, // { amount:500, text:'500 ש״ח + מע״מ', note:'...' }
  img: {
    hero: IMG('1486406146926-c627a92ad1ab', 2000), board: IMG('1431540015161-0bf868a2d407'), office: IMG('1497366216548-37526070297c'),
    glass: IMG('1554469384-e58fac16e23a'), skyline: IMG('1477959858617-67f85cf4f1df'),
    'corporate-credit': IMG('1560179707-f14e90ef3623'), 'complex-mortgages': IMG('1600585154340-be6161a56a0c'), 'municipal-tenders': IMG('1480714378408-67cf0d13bc1b'),
  },
  stats: [[5, ' שנים', 'חוזים מוניציפליים רב-שנתיים'], [48, '%', 'הפחתה בהחזר החודשי בתיק איחוד הלוואות'], [12, ' ימים', 'מפתיחת תיק ועד ערבות ביצוע'], [3, '', 'חטיבות תחת קורת גג אחת']],
  articleUrl: slug => `${MAIN}/insights/${slug}/`,
  esc: s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]),
  // division bodyHtml contains root-relative links to the main site; point them there.
  body: html => String(html).replace(/href=(["'])\/(?!\/)/g, `href=$1${MAIN}/`),
};
