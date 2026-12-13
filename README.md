# MiniScan 📄

یک اسکنر سند خیلی کم‌حجم (شبیه CamScanner) — بدون هیچ کتابخانهٔ سنگینی.
A tiny CamScanner-style document scanner (PWA + Android APK).

- ✂️ برش با ۴ گوشه · 🎨 فیلتر (جادویی، سیاه‌وسفید، خاکستری، روشن) · 🔄 چرخش
- 📷 اسکن تکی و دسته‌ای · 🖼 ورود از گالری
- 📑 خروجی PDF (با نویسندهٔ PDF دست‌نویس، بدون lib)
- 💾 ذخیره روی خود گوشی (IndexedDB) · 🌐 فارسی / English · 🌙 دارک‌مود
- حجم: وب‌اپ زیر ~۷۰ کیلوبایت، APK حدود ۴–۶ مگابایت

## راه‌اندازی روی GitHub Pages

1. یک ریپو بساز (مثلاً `MiniScan`) و همهٔ فایل‌ها را روی شاخهٔ `main` پوش کن.
2. در ریپو: **Settings → Pages → Source: GitHub Actions**
3. با هر push، workflow ساخته و منتشر می‌شود:
   `https://USERNAME.github.io/MiniScan/`
4. روی گوشی لینک را در Chrome باز کن → **Add to Home screen** تا مثل اپ نصب شود.

## گرفتن APK

بعد از اجرای workflow به **Actions → آخرین run → Artifacts → MiniScan-apk** برو و `app-debug.apk` را دانلود کن.

## اجرای لوکال

```bash
npm install
npm run dev      # http://localhost:5173 (دوربین فقط روی https یا localhost کار می‌کند)
npm run build
```

## ساختار

```
src/main.js   منطق اپ (صفحه‌ها، دوربین، ادیتور، PDF)
src/style.css ظاهر
sw.js         آفلاین
```
