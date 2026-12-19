# دليل إضافة موقع ikram لمشروعك (مع Antigravity)

هالملف للمبرمج اللي رح يضيف موقع ikram لمشروعه. الهدف إنه يضل التصميم والأنيميشن والحركات وكل شي **متل ما هو بالضبط**.

> **القاعدة الأهم:** الموقع جاهز ومُختبر. لا تعيد كتابته، لا تفكّكه لكومبوننتات، ولا تعدّل التصميم. انسخه متل ما هو، وخلي مشروعك يعرضه.

---

## 1. شو هو الموقع

| | |
|---|---|
| الملفات | `website/index.html` (ملف واحد) + `website/assets/` (11 صورة) |
| النوع | HTML + CSS + JavaScript عادي. ما في build، ولا npm، ولا framework |
| جوّا `index.html` | كل الـ CSS (بلوك `<style>` واحد) وكل الـ JavaScript وكل النصوص بالـ 7 لغات |
| اللغات | ar, tr, en, es, az, ru, fr |
| الوضع | داكن وفاتح |

**الأشياء اللي بيحمّلها من الإنترنت:**

| شو | الرابط |
|---|---|
| three.js r128 (الجوالات الـ 3D بالهيرو) | `https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js` |
| الخطوط Readex Pro و Montserrat | `https://fonts.googleapis.com/css2?...` |

**بيحفظ بالمتصفح (localStorage):** `ikram-lang` (اللغة) و `ikram-theme` (داكن/فاتح).

**روابط خارجية بالموقع:** واتساب `wa.me/905350843486` (فورم الطلب وزر التواصل)، وإنستغرام `@ikramwolet`.

**كل مسارات الصور نسبية** (`assets/...`)، فلازم يضل `index.html` و `assets/` بنفس المجلد، جنب بعض.

---

## 2. الطريقة الصح لإضافته (اختار حسب مشروعك)

### أ) مشروع Next.js (الأشيع)

1. انسخ محتوى `website/` لـ `public/ikram/`:
   ```
   public/
     ikram/
       index.html
       assets/
         ik.png
         sq-plum.png
         wm-color.png
         wm-reverse.png
         clients/...
   ```
2. الموقع بيصير شغّال على: `/ikram/index.html`
3. إذا بدك ياه على الصفحة الرئيسية `/`، ضيف بـ `next.config.js` (أو `next.config.ts`):
   ```js
   async redirects() {
     return [
       { source: '/', destination: '/ikram/index.html', permanent: false },
     ];
   },
   ```
   - استعمل **redirect** مش **rewrite**. الـ rewrite بيخلي الرابط `/`، فالمسارات النسبية `assets/...` بتصير `/assets/...` والصور بتنكسر.
   - إذا عندك `app/page.tsx` على `/`، الـ redirect بيسبقه.

### ب) مشروع React / Vite / Vue / Angular

نفس الفكرة: انسخ `website/` لـ `public/ikram/`، والموقع بيصير على `/ikram/index.html`.

### ج) بدك تعرضه جوّا صفحة من صفحات مشروعك (مع هيدر أو فوتر تبعك)

استعمل iframe. هيك الـ CSS تبع مشروعك ما بيلمس الموقع، والـ CSS تبع الموقع ما بيلمس مشروعك:

```tsx
export default function IkramPage() {
  return (
    <iframe
      src="/ikram/index.html"
      title="ikram"
      style={{ width: '100%', height: '100vh', border: 0, display: 'block' }}
    />
  );
}
```

### د) سيرفر عادي (Nginx, Apache, Netlify, Vercel static, cPanel)

ارفع محتوى `website/` متل ما هو. خلص.

---

## 3. ممنوعات (هي اللي بتخرّب التصميم)

| لا تعمل | ليش |
|---|---|
| لا تلزق محتوى `index.html` جوّا JSX أو كومبوننت | الـ CSS العام والـ JavaScript بيتعارضوا مع مشروعك، والأنيميشن بيوقف |
| لا تحط CSS الموقع بـ `globals.css` | بيأثر على مشروعك، و Tailwind preflight بيصفّر ستايلات الموقع |
| لا تدمجه بصفحة فيها Tailwind أو CSS عام بدون iframe | نفس السبب |
| لا تشغّل Prettier أو minifier أو formatter على `index.html` | ممكن يغيّر نصوص RTL أو الـ template strings |
| لا تغيّر أسماء الصور أو تنقلها من `assets/` | المسارات مكتوبة بالكود |
| لا تحدّث three.js لإصدار أحدث | الإضاءة والألوان بتتغيّر. الموقع مضبوط على r128 |
| لا تستعمل rewrite لـ `/` | الصور بتنكسر (شوف 2-أ) |
| لا تخلي الـ AI "يحسّن" أو "ينظّف" الكود | أي إعادة كتابة = تصميم مختلف |

---

## 4. تعديلات مسموحة (وكيف)

كل شي بملف `index.html`:

| بدك تغيّر | وين |
|---|---|
| أي نص | جوّا `const T={ar:{...}, tr:{...}, en:{...}, es:{...}, az:{...}, ru:{...}, fr:{...}}`. غيّر نفس المفتاح بكل اللغات |
| رقم الواتساب | ابحث عن `905350843486` |
| الإنستغرام | ابحث عن `ikramwolet` |
| الإيميل | ابحث عن `info@ikramkart.com` |
| لوجو عميل | بدّل الصورة بـ `assets/clients/` بنفس الاسم |

**الألوان:** plum `#571D35`، gold `#DC9851`، cream `#FFF9ED`، ink `#2A0E1A`.

---

## 5. بدون إنترنت خارجي (اختياري)

إذا بدك الموقع ما يعتمد على CDN:
1. نزّل `three.min.js` (r128) لـ `assets/vendor/three.min.js`، وبدّل رابط الـ `<script>` بـ `assets/vendor/three.min.js`.
2. نزّل الخطوط (Readex Pro و Montserrat) لـ `assets/fonts/`، وبدّل رابط Google Fonts بـ `@font-face` محلي.

---

## 6. تأكّد إنه ما خرب شي (Checklist)

افتح الموقع بعد ما تضيفه، وتأكد من كل هدول:

- [ ] Console فاضي من الأخطاء، وكل الصور بالـ Network طالعة `200`.
- [ ] الهيرو: الجوالين الـ 3D بيتحركوا مع الماوس، والأختام بتنزل لحد 8/8 وبيطلع احتفال.
- [ ] الشريط اللي فوق: لما تنزل لتحت، الخلفية بتختفي وبيضلّوا اللوجو والأزرار.
- [ ] تبديل اللغات السبعة، والعربي RTL.
- [ ] الوضع الداكن والفاتح.
- [ ] شريط لوجوهات العملاء بيتحرك.
- [ ] فيديو الجوال (الشخصية الكرتونية، مسح الكيو ار، الإضافة للمحفظة، الإشعارات).
- [ ] لوحة التحكم: الأزرار الأربعة (الرئيسية، الزبائن، تصميم البطاقة، الإشعارات) بتبدّل الشاشة.
- [ ] "صمّم بطاقتك": الألوان و Apple/Android.
- [ ] الأسعار: شهري/سنوي، وعدّاد الفروع.
- [ ] فورم الطلب بيفتح واتساب.
- [ ] الموبايل 375px: ما في شي طالع برّا الشاشة.

---

## 7. لـ Antigravity: انسخ هالبرومبت وأعطيه للـ Agent

انسخ النص اللي تحت كما هو، وحطه بـ Antigravity قبل ما يبلّش:

```text
Add the ikram marketing website to this project WITHOUT changing its design, animations or behavior.

Source: the folder `website/` from https://github.com/a3masri/ikram-website
It is a finished, tested static page: one `index.html` (all CSS, JS and 7-language texts inside) plus an `assets/` folder.

Rules (follow strictly):
1. Copy `website/index.html` and `website/assets/` byte-for-byte into `public/ikram/`. Do not edit, reformat, minify, prettify or "clean up" these files.
2. Do NOT convert the page into React/JSX components. Do NOT move its CSS into globals.css, Tailwind, or any shared stylesheet. Do NOT move its scripts.
3. Keep `index.html` and `assets/` side by side; all image paths are relative (`assets/...`).
4. Keep three.js at r128 from cdnjs. Do not upgrade it or replace it with an npm package.
5. To show it at `/`, add a REDIRECT (not a rewrite) in next.config: { source: '/', destination: '/ikram/index.html', permanent: false }.
6. If it must appear inside an existing page with this project's layout, embed it with an <iframe src="/ikram/index.html" style="width:100%;height:100vh;border:0">, never by inlining its HTML.
7. Do not run formatters or linters on files under `public/ikram/`. Add `public/ikram/` to .prettierignore and .eslintignore if they exist.
8. After adding it, open /ikram/index.html and verify: no console errors, all assets return 200, the 3D phones in the hero animate, language switcher (7 languages) and dark/light toggle work, mobile width 375px has no horizontal overflow.

Only change texts if asked, and then only inside `const T = { ar, tr, en, es, az, ru, fr }` in index.html, keeping every language in sync.
```

---

## 8. الهيرو كـ Next.js component (اختياري)

إذا بدك **بس** الهيرو كمكوّن React بمشروعك (مش كل الموقع)، هو جاهز بـ [`hero-nextjs/`](hero-nextjs/). شوف [README](hero-nextjs/README.md) تبعه. باقي الموقع ما في منه نسخة React، والطريقة الآمنة إلُه هي الطرق فوق.
