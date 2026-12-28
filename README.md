# workbuddy-proxy · Free-First — Landing Site

سایت معرفی نسخه‌ی **Free-First** پروژه‌ی `workbuddy-proxy` — دوزبانه (فارسی/انگلیسی با چیدمان راست‌به‌چپ)، سریع و کاملاً ایستا (Static)، بدون هیچ مرحله‌ی build.

- مخزن اصلی پروژه: https://github.com/Esmail-sarhadi/workbuddy-proxy
- سایت زنده: https://workbuddy-proxy-free-first.vercel.app

## امکانات صفحه

- شبیه‌ساز زنده‌ی زنجیره‌ی جایگزین (`fallbackChain`) برای مقایسه‌ی نسخه‌ی Free-First با نسخه‌ی ۱.۰.۱۷ و حالت `free`
- نمودار تعاملی چرخش اکانت‌ها (LRU) در برابر انتخاب `primary` قدیمی
- دیاگرام معماری `Claude Code → anthropic-shim (:3021) → proxy (:3020)`
- کدهای راه‌اندازی سریع با دکمه‌ی کپی و پرسش‌های پرتکرار

## اجرای محلی

هر وب‌سرور ساده‌ای کافی است:

```bash
npx serve .
# یا
python -m http.server 8080
```

## دیپلوی روی Vercel

پروژه بدون framework و بدون build step است:

```bash
npx vercel --prod
```

یا در داشبورد Vercel گزینه‌ی **Add New → Project** را بزنید، این مخزن را import کنید و همان تنظیمات پیش‌فرض (`Framework Preset: Other`, `Root Directory: ./`) را ذخیره کنید.
