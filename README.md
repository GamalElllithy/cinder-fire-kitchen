# CINDER — A Contemporary Fire Kitchen

موقع CINDER: مطبخ نار معاصر (فحم، خشب، جمر، دخان) — إنجليزي افتراضي مع تبديل عربي RTL كامل.

- **الموقع الجاهز** في جذر الريبو: `index.html` و `assets/` و `images/` و `404.html`. ده اللي جيت هاب بيدوّر عليه.
- **`_source/`** كود المشروع (React + Vite + TypeScript + Tailwind) لو حد هيعدّل التصميم أو النصوص.

## إعادة البناء

```bash
cd _source
npm install
npm run build     # فاليديشن الأصول + type-check + build + خطوة postbuild بتظبط مسارات جيت هاب
```

خطوة `postbuild` (`_source/scripts/pages-postbuild.mjs`) بتضيف بادئة `/cinder-fire-kitchen` لمسارات الصور اللي بتتحمّل وقت التشغيل، وبتنسخ `index.html` إلى `404.html` علشان الروابط الداخلية تشتغل على GitHub Pages.

## ملاحظات

- الحجز بيخلص في المتصفح، مفيش باك إند.
- مفيش أي عناوين أو أسماء أماكن حقيقية: المواعيد والتليفون بس.
