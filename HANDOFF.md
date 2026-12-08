# HANDOFF — amitai-levi-firm-sketches

3 סקיצות עיצוב להשוואה, בריפו נפרד לגמרי מהאתר הראשי (amitai-levi-firm לא נגעו בו).
- כתובת: https://amitailevi.github.io/amitai-levi-firm-sketches/ (בורר) → /wolt/ · /madrid-white/ · /fintech-ultra/
- כל העמודים noindex,nofollow + robots.txt Disallow.
- התוכן מועתק (קריאה בלבד) מהאתר הראשי ל-content/; data.mjs מרכז אותו. טלפון 052-389-8467, וואטסאפ 972523898467.
- sketches/<name>.mjs → render(data) מחזיר HTML מלא. build.mjs → docs/. פריסה: .github/workflows/pages.yml.
- הצעד הבא: אמיתי בוחר סקיצה → מיישמים אותה באתר הראשי (בשיחה נפרדת ובאישור מפורש).

## עדכון 7.12.2026 — גרסת ישראל (רק wolt + madrid-white)
- דיוקן אמיתי (`assets/img/amitai-levi.jpg`, עותק קריאה-בלבד מהתיקייה המקומית של amitailevi.com) בהירו ובמכתב המייסד.
- תמונות תל אביב/עזריאלי/שרונה/גוש דן מ-Wikimedia Commons (רישיונות + קרדיט בפוטר, `assets/img/credits.json`) במקום תמונות חו"ל.
- סקשן "המשרדים ומרכז הפגישות – Brain Embassy, פארק אפק ראש העין" + תגית מיקום בהדר וביצירת קשר.
- תמונות Brain Embassy: לא הועתקו (זכויות יוצרים). להוסיף קבצים ל-`assets/img/brain-embassy/` → מופיעים אוטומטית בגלריה.
- Fintech לא שונה (פלט זהה בייט-לבייט). נבדק בדסקטופ וב-390px: 0 תמונות שבורות, 0 גלילה הצידה.

## סקיצה 04 – Hybrid Fintech Path (/hybrid-fintech-path/)
- קובץ: `sketches/hybrid-fintech-path.mjs`, משתמש ב-`dataFT` (תמונות Brain Embassy פארק אפק + פורטרט).
- סימולטור 3 קליקים (מטרה → למי → מתי) → הודעת וואטסאפ מוכנה; צ׳יפים לפי מטרה שמסננים את 3 החטיבות; "הדרך" ב-4 שלבים שנכנסים בגלילה בזה אחר זה; פורטרט עגול (התמונה המקורית עגולה); מחיר 180 + מדרגות.
- deploy: push-runs נכשלים ב-startup_failure → `gh workflow run pages.yml --ref main`.

**החלטה (8.12.2026):** אמיתי בחר בסקיצה 5 – Hybrid Fintech Path כעיצוב הסופי. הצעד הבא: העברה לאתר הראשי (ממתין לאישור התוכנית).
