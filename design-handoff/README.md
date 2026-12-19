# ikram · حزمة الهوية البصرية (الإصدار 2.0)

**التاريخ:** ديسمبر 2026 · **اللغات:** العربية والتركية

هذه الحزمة فيها كل ملفات هوية ikram الجاهزة للمبرمج والمطبعة.

**الشعارات والأيقونات هي ملفات المصمم الأصلية فقط.** كل المقاسات مأخوذة منها، وكل التصاميم مبنية عليها:

- الستاند
- بطاقة المحفظة
- الموكب
- صورة المشاركة
- ورقة الهوية
- الـ UI Kit
- الدليل

**ختم البطاقة:** شعار ik الأصلي داخل دائرة بيضاء بإطار ذهبي.

كل ملف مخصص للعرض موجود بنسختين: مجلد `AR` للعربي، ومجلد `TR` للتركي.

---

## محتويات المجلدات

| المجلد | ماذا فيه | الاستخدام |
|---|---|---|
| `01-Logo/` | ملفات الشعار الأصلية بصيغة `svg/` و`png/`، ومعها نسخ مقصوصة بأكثر من مقاس | الموقع، الطباعة، السوشال |
| `02-App-Icons/` | الأيقونة بكل المقاسات: iOS وAndroid والويب والسوشال | المتاجر، التطبيق، المتصفح |
| `03-QR-Table-Tent/AR` و `TR` | ستاند الكاشير | المطبعة، وتعديل شعار المقهى والـ QR لكل تاجر |
| `04-Apple-Wallet-Mockup/AR` و `TR` | بطاقة الولاء وموكب الآيفون | الصفحة الرئيسية والعرض على التجار |
| `05-OG-Image/AR` و `TR` | صورة مشاركة الرابط وأكواد `meta` | معاينة رابط ikram على واتساب |
| `06-Brand-Sheet/AR` و `TR` | ورقة الهوية من صفحة A4 وحدة (PDF وPNG) | مطابقة الألوان والخطوط بالكود |
| `07-UI-Kit/` | عناصر الواجهة بكل حالاتها | لوحة التحكم وتطبيق الكاشير |
| `08-Design-Tokens/` | جدول الـ Design Tokens | الكود وFigma |
| `09-Brand-Guidelines/` | دليل الهوية الكامل بالعربي والتركي (PDF) | الجميع |

### `01-Logo/`: الشعار

المجلد فيه صيغتين: `svg/` و`png/`.

| الملف | النسخة | الملف الأصلي عند المصمم |
|---|---|---|
| `ikram-logo-color` | الأساسي، لون عنابي، للخلفيات الفاتحة | PNG: `logo-horizontal png 1`<br>SVG: `logo-horizontal svg 2` |
| `ikram-logo-reverse` | المعكوس، لون أبيض، للخلفيات الغامقة | PNG: `logo-horizontal png 2`<br>SVG: `logo-horizontal svg 1` |
| `ikram-logo-white` | أبيض بالكامل | `logo-white` |
| `ikram-logo-black` | أسود بالكامل | `logo-black` |
| `ikram-logo-square-light` | ik بخلفية بيضاء | `logo-square 1` |
| `ikram-logo-square-plum` | ik بخلفية عنابية | `logo-square 2` |

**الأسماء الجديدة فقط للتوضيح، والمحتوى نفسه بدون أي تعديل.**

انتبه لملفات الشعار الأفقي: بملفات المصمم ترقيم الـ SVG معكوس عن ترقيم الـ PNG، وتصحّح بالأسماء الجديدة.

**`png-trimmed/`:** نسخ PNG مأخوذة من نفس الملفات الأصلية، بس مقصوصة على حدود الشعار بالضبط، بدون الفراغ الكبير حواليه.

| الشعار | المقاسات (العرض بالبكسل) |
|---|---|
| الأفقي: color وreverse وwhite وblack | 600 و1200 و2400 |
| المربع: light وplum | 512 و1024 و2048 |

### `02-App-Icons/`: الأيقونات بكل المقاسات

كل الأيقونات مأخوذة من الأيقونة العنابية الأصلية (`logo-square 2`)، بدون أي تغيير بالتصميم.

**الأصلية:** `ikram-app-icon.png` و`ikram-favicon.png`، متل ما سلّمهم المصمم.

**`ios/`: لتطبيق الآيفون**

- `ikram-app-store-1024.png`: للـ App Store. مربع كامل، بدون زوايا مدوّرة وبدون شفافية.
- `AppIcon.appiconset/`: مجلد جاهز ينحط بـ Xcode متل ما هو.
  - فيه كل مقاسات الآيفون والآيباد، من 20 لـ 1024.
  - ومعهم ملف `Contents.json`.

**`android/`: لتطبيق Android**

- `ikram-google-play-512.png`: للـ Google Play.
- `res/`: مجلد جاهز ينحط بمشروع Android Studio، فيه:
  - مجلدات `mipmap-mdpi` لحد `mipmap-xxxhdpi`، بكل الكثافات.
  - `ic_launcher`: الأيقونة العادية.
  - `ic_launcher_round`: الأيقونة الدائرية.
  - `ic_launcher_foreground`: طبقة الـ ik للأيقونة التكيّفية (Adaptive).
  - `ic_launcher_monochrome`: نسخة بلون واحد للأيقونات الملوّنة بثيم الجوال، من Android 13 وطالع.
  - `mipmap-anydpi-v26/`: ملفات XML للأيقونة التكيّفية.
  - `values/ic_launcher_background.xml`: لون خلفية الأيقونة `#571D35`.

**`web/`: للموقع**

- `favicon.ico`: بمقاسات 16 و32 و48 جوّا ملف واحد.
- `favicon.svg`: هو ملف الـ Vector الأصلي للمربع العنابي.
- `favicon-16x16.png` و`favicon-32x32.png` و`favicon-48x48.png`.
- `apple-touch-icon.png`: مقاس 180، للآيفون لما الزبون يضيف الموقع للشاشة الرئيسية.
- `android-chrome-192x192.png` و`android-chrome-512x512.png`.
- `maskable-icon-512x512.png`: لتطبيق الويب (PWA).
- `mstile-150x150.png`: لـ Windows.
- `site.webmanifest`: ملف إعدادات تطبيق الويب.
- `head-snippet.html`: الأكواد جاهزة. انسخ كل ملفات المجلد لجذر الموقع، والصق الأكواد بالـ `<head>`.

**`social/`: صور البروفايل للسوشال**

- `ikram-profile-picture-400.png` و`ikram-profile-picture-1080.png`: عنابي.
- `ikram-profile-picture-light-1080.png`: فاتح.

### `03-QR-Table-Tent/`: ستاند الكاشير

لكل لغة:

- `A6.pdf` و`A5.pdf`: للمعاينة، بدون هامش.
- `A6-print-bleed3mm.pdf` و`A5-print-bleed3mm.pdf`: للمطبعة، فيهم هامش قص 3mm.
- `A6-editable.svg`: ملف قابل للتعديل، بيفتح على Figma أو Illustrator. فيه طبقات بأسماء واضحة: `cafe-logo-placeholder` و`qr-placeholder` و`ikram-logo`.
- `preview.png`: صورة معاينة.

**لكل تاجر:**

1. حط شعار المقهى مكان الدائرة المنقطة.
2. احذف نص الـ QR وحط رمز المتجر مكانه.

### `04-Apple-Wallet-Mockup/`: البطاقة والموكب

- `wallet-card.png`: بطاقة الولاء وحدها، بخلفية شفافة.
- `wallet-mockup.png`: الآيفون بخلفية بيضاء.
- `wallet-mockup-transparent.png`: الآيفون بخلفية شفافة.

**الأختام:** الختم المكتمل هو ik الأصلي داخل دائرة بيضاء بإطار ذهبي، والفارغ إطار ذهبي فقط.

### `05-OG-Image/`: صورة المشاركة

- `og-image-1200x630.png`: المقاس الأساسي.
- `og-image-2400x1260.png`: للشاشات عالية الدقة.
- `meta-tags.html`: انسخه بالـ `<head>` وغيّر `YOUR-DOMAIN` لدومين الموقع.

### `07-UI-Kit/`: عناصر الواجهة

- `ikram-ui-kit.css`: الملف الجاهز للاستخدام بالكود.
- `assets/ikram-stamp-ik.png`: صورة الختم، مقصوصة من شعار المصمم المربع.
- `AR/` و `TR/`: صفحة HTML تفاعلية، وPDF، وصورة معاينة.

العناصر الموجودة:

- الأزرار بست حالات
- الحقول
- الاختيارات
- الشارات
- الختم بخمس حالات
- الرسائل
- البطاقات والقوائم
- القائمة الجانبية
- شاشة الكاشير

### `08-Design-Tokens/`: الـ Tokens

| الملف | الاستخدام |
|---|---|
| `ikram-design-tokens-table.csv` | جدول بيفتح على Excel. فيه 72 قيمة، وجنب كل قيمة استخدامها بالعربي والتركي |
| `ikram-tokens.css` | متغيرات CSS جاهزة |
| `ikram-tokens.json` | نسخة مختصرة |
| `ikram-tokens.w3c.json` | للاستيراد على Figma عن طريق Tokens Studio |
| `tailwind.config.js` | إعدادات Tailwind |

---

## الألوان والخطوط

| الاسم | HEX |
|---|---|
| عنّابي (Plum) | `#571D35` |
| ذهبي (Gold) | `#DC9851` |
| كريمي (Cream) | `#FFF9ED` |
| حبر (Ink) | `#2A0E1A` |
| أبيض | `#FFFFFF` |

**الخطوط:**

- **Readex Pro:** لكل نصوص الواجهة، بالعربي والتركي.
- **Montserrat:** للعناوين والأرقام.

الخطين مجانيين على Google Fonts.

---

## ما تم تسليمه (قائمة الاستلام)

| # | البند | الحالة | المكان |
|---|---|---|---|
| 1 | الشعار: أفقي، مربع، أبيض، أسود (SVG + PNG) + مقاسات مقصوصة | ✅ | `01-Logo` |
| 2 | أيقونة التطبيق 1024×1024 + كل المقاسات (iOS، Android، الويب، السوشال) | ✅ | `02-App-Icons` |
| 3 | ستاند QR: ملف قابل للتعديل + PDF للطباعة | ✅ عربي وتركي | `03-QR-Table-Tent` |
| 4 | موكب آيفون Apple Wallet | ✅ عربي وتركي | `04-Apple-Wallet-Mockup` |
| 5 | ورقة الهوية (Brand Sheet) | ✅ عربي وتركي | `06-Brand-Sheet` |
| 6 | صورة OG 1200×630 | ✅ عربي وتركي | `05-OG-Image` |
| 7 | UI Kit بحالات العناصر | ✅ عربي وتركي | `07-UI-Kit` |
| 8 | جدول Design Tokens + JSON | ✅ | `08-Design-Tokens` |
| 9 | روابط Figma و Canva | ➖ لا ينطبق | التصاميم معمولة بالكود. الملفات الأصلية القابلة للتعديل هي SVG وHTML |
| 10 | كل الملفات بمجلد واحد مرتب | ✅ | هذا المجلد |
| + | دليل الهوية الكامل | ✅ عربي وتركي | `09-Brand-Guidelines` |

## ملاحظات مهمة

- **ملفات SVG للشعار الأفقي والأبيض والأسود:** هي ملفات المصمم كما هي، ومن جوّا هي صور PNG محطوطة بملف SVG، مش Vector. ملفات الشعار المربع Vector حقيقي. إذا لزم Vector حقيقي لكل النسخ، اطلبه من المصمم.
- **أيقونات المتاجر:**
  - الأيقونة الأصلية زواياها مدوّرة وحواليها هامش.
  - بنسخ App Store وGoogle Play وiOS، الزوايا انعبّت بنفس اللون العنابي `#571D35` لتصير مربع كامل، متل ما بتطلب المتاجر.
  - التصميم نفسه ما تغيّر.
- **صورة الختم:** ملف `07-UI-Kit/assets/ikram-stamp-ik.png` هو الـ ik مقصوص من ملف المصمم `logo-square 1`.
- **رمز QR بالموكب للشكل بس وما بينقرأ.** والأسماء والأرقام بالأمثلة توضيحية.
- **ألوان CMYK تحويل تقريبي:** اطلب بروفة من المطبعة قبل ما تطبع كمية كبيرة.

---

# ikram · Kurumsal Kimlik Paketi (Sürüm 2.0) — Türkçe özet

**Tarih:** Aralık 2026 · **Diller:** Arapça (`AR`) ve Türkçe (`TR`)

**Logolar ve ikonlar yalnızca tasarımcının orijinal dosyalarıdır.** Tüm boyutlar bu dosyalardan üretildi ve tüm tasarımlar bunlarla hazırlandı.

**Kart damgası:** Beyaz daire içinde, altın çerçeveli orijinal ik logosu.

| Klasör | İçerik |
|---|---|
| `01-Logo/` | Orijinal logolar, `svg/` ve `png/` (ana, ters, beyaz, siyah, açık ve bordo kare). Yalnızca dosya adları netleştirildi. `png-trimmed/`: kenarlarından kırpılmış 600, 1200, 2400 ve kare 512, 1024, 2048 sürümleri |
| `02-App-Icons/` | Orijinal ikonun tüm boyutları: `ios/` (Xcode AppIcon.appiconset + App Store 1024), `android/` (Google Play 512 + `res/` mipmap, yuvarlak, uyarlanabilir ve monokrom), `web/` (favicon.ico, favicon.svg, apple-touch-icon, manifest, head-snippet), `social/` profil fotoğrafları |
| `03-QR-Table-Tent/` | A6 ve A5 kasa standı: taşmasız PDF, 3mm taşmalı baskı PDF'i ve düzenlenebilir SVG |
| `04-Apple-Wallet-Mockup/` | Cüzdan kartı ve iPhone maketi, beyaz ve şeffaf zeminli |
| `05-OG-Image/` | 1200×630 ve 2400×1260 paylaşım görseli + `meta-tags.html` |
| `06-Brand-Sheet/` | Tek sayfalık A4 marka kartı (PDF ve PNG) |
| `07-UI-Kit/` | Tüm durumlarıyla arayüz öğeleri. Kodda kullanmak için `ikram-ui-kit.css` |
| `08-Design-Tokens/` | CSV tablosu, CSS, JSON, W3C JSON (Figma Tokens Studio) ve Tailwind |
| `09-Brand-Guidelines/` | Tam kimlik rehberi (PDF) |

**Renkler:**

| Ad | HEX |
|---|---|
| Bordo | `#571D35` |
| Altın | `#DC9851` |
| Krem | `#FFF9ED` |
| Mürekkep | `#2A0E1A` |
| Beyaz | `#FFFFFF` |

**Yazı tipleri:**

- **Readex Pro:** Tüm arayüz metinleri için.
- **Montserrat:** Başlıklar ve rakamlar için.

İki yazı tipi de Google Fonts'ta ücretsiz.

**Notlar:**

- Yatay, beyaz ve siyah logonun SVG dosyaları vektör değil, içine PNG gömülü dosyalardır. Kare logolar gerçek vektördür.
- Mağaza ikonlarında köşeler aynı bordo (`#571D35`) ile dolduruldu ve tam kare yapıldı. Tasarım değişmedi.
- Maketteki QR kod yalnızca görseldir. İsimler ve rakamlar örnektir.
