/**
 * ikram Hero — texts and data (7 languages).
 * Edit the copy here; HeroSection.tsx and hero.scene.ts read everything from this file.
 */

export type HeroLocale = 'ar' | 'tr' | 'en' | 'es' | 'az' | 'ru' | 'fr';
export type HeroDir = 'rtl' | 'ltr';

export interface HeroCopy {
  dir: HeroDir;
  /** Main heading (h1) */
  title: string;
  /** Paragraph under the heading */
  subtitle: string;
  /** Primary (gold) button label */
  primaryLabel: string;
  /** Secondary (ghost) button label */
  secondaryLabel: string;
  /** Chips under the buttons */
  chips: [string, string, string];
  /** Small hint under the chips */
  hint: string;
}

/** Text painted on the two 3D phone screens */
export interface HeroCardCopy {
  /** Small label above the stamp counter */
  label: string;
  /** Reward label + value */
  rewardLabel: string;
  rewardValue: string;
  /** Member label + value */
  memberLabel: string;
  memberValue: string;
  /** Apple Wallet screen title */
  walletTitle: string;
  /** Google Wallet card title */
  cardTitle: string;
  /** Avatar letter in Google Wallet */
  avatar: string;
  /** Celebration texts shown when the card is full */
  congrats: string;
  gift: string;
  /** Message under the stamps, by number of filled stamps (0..8) */
  stampsLeft: (filled: number) => string;
  /** 'latin' uses Montserrat for the card label/message; 'arabic' uses Readex Pro */
  script: 'latin' | 'arabic';
}

export const HERO_COPY: Record<HeroLocale, HeroCopy> = {
  ar: {
    dir: 'rtl',
    title: 'بطاقة إكرام مقهاك، في محفظة كل زبون',
    subtitle:
      'خلّي كل زبون يرجعلك. بطاقة أختام رقمية بجواله، بتذكّره فيك بإشعار وين ما كان. بدون تطبيق، وبدون ما تغيّر نظام الدفع.',
    primaryLabel: 'اطلب عرضاً',
    secondaryLabel: 'كيف يعمل',
    chips: ['Apple Wallet', 'Google Wallet', 'بدون تطبيق'],
    hint: 'حرّك المؤشر فوق الجوالين لتشوف البطاقة بـ Apple Wallet و Google Wallet',
  },
  tr: {
    dir: 'ltr',
    title: 'Kafenizin sadakat kartı, her müşterinin cüzdanında',
    subtitle:
      'Her müşteri size geri dönsün. Telefonundaki dijital damga kartı, nerede olursa olsun ona bir bildirimle sizi hatırlatır. Uygulama yok, ödeme sisteminiz değişmez.',
    primaryLabel: 'Demo iste',
    secondaryLabel: 'Nasıl çalışır',
    chips: ['Apple Wallet', 'Google Wallet', 'Uygulama yok'],
    hint: 'Kartı Apple Wallet ve Google Wallet’ta görmek için imleci telefonların üzerinde gezdirin',
  },
  en: {
    dir: 'ltr',
    title: 'Your café’s loyalty card, in every customer’s wallet',
    subtitle:
      'Turn every customer into a regular. A digital stamp card on their phone that reminds them of you with a notification, wherever they are. No app, no change to your payment system.',
    primaryLabel: 'Book a demo',
    secondaryLabel: 'How it works',
    chips: ['Apple Wallet', 'Google Wallet', 'No app'],
    hint: 'Move your pointer over the phones to see the card in Apple Wallet and Google Wallet',
  },
  es: {
    dir: 'ltr',
    title: 'La tarjeta de fidelidad de tu negocio, en el móvil de cada cliente',
    subtitle:
      'Haz que cada cliente vuelva. Una tarjeta de sellos digital en su móvil que le recuerda tu negocio con un aviso, esté donde esté. Sin app y sin cambiar tu sistema de pago.',
    primaryLabel: 'Pide una demo',
    secondaryLabel: 'Cómo funciona',
    chips: ['Apple Wallet', 'Google Wallet', 'Sin app'],
    hint: 'Pasa el cursor sobre los móviles para ver la tarjeta en Apple Wallet y Google Wallet',
  },
  az: {
    dir: 'ltr',
    title: 'Biznesinizin sadiqlik kartı hər müştərinin telefonunda',
    subtitle:
      'Hər müştəri sizə geri qayıtsın. Telefonundakı rəqəmsal möhür kartı, harada olursa olsun, bildirişlə sizi ona xatırladır. Tətbiq yoxdur, ödəniş sisteminiz dəyişmir.',
    primaryLabel: 'Demo istə',
    secondaryLabel: 'Necə işləyir',
    chips: ['Apple Wallet', 'Google Wallet', 'Tətbiqsiz'],
    hint: 'Kartı Apple Wallet və Google Wallet-də görmək üçün kursoru telefonların üzərində gəzdirin',
  },
  ru: {
    dir: 'ltr',
    title: 'Карта лояльности вашего заведения — в телефоне каждого клиента',
    subtitle:
      'Пусть каждый клиент возвращается к вам. Цифровая карта со штампами в его телефоне напомнит о вас уведомлением, где бы он ни был. Без приложения и без смены кассы.',
    primaryLabel: 'Запросить демо',
    secondaryLabel: 'Как это работает',
    chips: ['Apple Wallet', 'Google Wallet', 'Без приложения'],
    hint: 'Наведите курсор на телефоны, чтобы увидеть карту в Apple Wallet и Google Wallet',
  },
  fr: {
    dir: 'ltr',
    title: 'La carte de fidélité de votre commerce, dans le téléphone de chaque client',
    subtitle:
      'Faites revenir chaque client. Une carte à tampons numérique dans son téléphone, qui lui rappelle votre commerce par une notification, où qu’il soit. Sans appli, sans changer de caisse.',
    primaryLabel: 'Demander une démo',
    secondaryLabel: 'Fonctionnement',
    chips: ['Apple Wallet', 'Google Wallet', 'Sans appli'],
    hint: 'Survolez les téléphones pour voir la carte dans Apple Wallet et Google Wallet',
  },
};

export const HERO_CARD: Record<HeroLocale, HeroCardCopy> = {
  ar: {
    label: 'الأختام', rewardLabel: 'مكافأتك', rewardValue: 'اشترِ 8 والتاسع مجاناً', memberLabel: 'العضو', memberValue: 'سارة',
    walletTitle: 'المحفظة', cardTitle: 'بطاقة الولاء', avatar: 'س', congrats: 'مبروك!', gift: 'مكافأتك جاهزة', script: 'arabic',
    stampsLeft: n => (n === 8 ? 'مشروبك المجاني جاهز' : n === 7 ? 'باقي ختم واحد' : n === 6 ? 'باقي ختمين' : `باقي ${8 - n} أختام`),
  },
  tr: {
    label: 'DAMGALAR', rewardLabel: 'ÖDÜLÜNÜZ', rewardValue: '8 al, 1 bedava', memberLabel: 'ÜYE', memberValue: 'Selin',
    walletTitle: 'Cüzdan', cardTitle: 'Sadakat kartı', avatar: 'S', congrats: 'Tebrikler!', gift: 'Ödülün hazır', script: 'latin',
    stampsLeft: n => (n === 8 ? 'Bedava içeceğin hazır' : n === 7 ? 'Son bir damga kaldı' : `${8 - n} damga kaldı`),
  },
  en: {
    label: 'STAMPS', rewardLabel: 'YOUR REWARD', rewardValue: 'Buy 8, get 1 free', memberLabel: 'MEMBER', memberValue: 'Sarah',
    walletTitle: 'Wallet', cardTitle: 'Loyalty card', avatar: 'S', congrats: 'Congrats!', gift: 'Reward unlocked', script: 'latin',
    stampsLeft: n => (n === 8 ? 'Your free drink is ready' : n === 7 ? 'One stamp to go' : `${8 - n} stamps to go`),
  },
  es: {
    label: 'SELLOS', rewardLabel: 'TU PREMIO', rewardValue: 'Compra 8, llévate 1 gratis', memberLabel: 'MIEMBRO', memberValue: 'Sara',
    walletTitle: 'Cartera', cardTitle: 'Tarjeta de fidelidad', avatar: 'S', congrats: '¡Enhorabuena!', gift: 'Premio listo', script: 'latin',
    stampsLeft: n => (n === 8 ? 'Tu bebida gratis está lista' : n === 7 ? 'Te falta un sello' : `Te faltan ${8 - n} sellos`),
  },
  az: {
    label: 'MÖHÜRLƏR', rewardLabel: 'HƏDİYYƏN', rewardValue: '8 al, 1 pulsuz', memberLabel: 'ÜZV', memberValue: 'Leyla',
    walletTitle: 'Cüzdan', cardTitle: 'Sadiqlik kartı', avatar: 'S', congrats: 'Təbriklər!', gift: 'Hədiyyən hazırdır', script: 'latin',
    stampsLeft: n => (n === 8 ? 'Pulsuz içkin hazırdır' : n === 7 ? 'Bir möhür qaldı' : `${8 - n} möhür qaldı`),
  },
  ru: {
    label: 'ШТАМПЫ', rewardLabel: 'НАГРАДА', rewardValue: 'Купи 8, получи 1 бесплатно', memberLabel: 'УЧАСТНИК', memberValue: 'Анна',
    walletTitle: 'Кошелёк', cardTitle: 'Карта лояльности', avatar: 'S', congrats: 'Поздравляем!', gift: 'Награда ваша', script: 'latin',
    stampsLeft: n => (n === 8 ? 'Ваш бесплатный напиток готов' : n === 7 ? 'Остался один штамп' : `Осталось штампов: ${8 - n}`),
  },
  fr: {
    label: 'TAMPONS', rewardLabel: 'RÉCOMPENSE', rewardValue: '8 achetés, 1 offert', memberLabel: 'MEMBRE', memberValue: 'Sarah',
    walletTitle: 'Cartes', cardTitle: 'Carte de fidélité', avatar: 'S', congrats: 'Bravo !', gift: 'Récompense débloquée', script: 'latin',
    stampsLeft: n => (n === 8 ? 'Votre boisson offerte est prête' : n === 7 ? 'Plus qu’un tampon' : `Encore ${8 - n} tampons`),
  },
};

/** Image files used by the 3D scene (put them in /public/hero/) */
export const HERO_ASSETS = {
  /** White ikram wordmark, drawn on the Apple Wallet card */
  wordmark: '/hero/wm-reverse.png',
  /** "ik" stamp mark, drawn inside each stamp and on the 3D gold coins */
  stampMark: '/hero/ik.png',
} as const;

/** Default CTA targets (override them with HeroSection props) */
export const HERO_DEFAULT_LINKS = {
  primaryHref: '/demo',
  secondaryHref: '#how-it-works',
} as const;

/** Animation timing of the stamp cycle on the phones (seconds) */
export const HERO_TIMING = {
  /** One new stamp every STEP seconds */
  step: 0.75,
  /** Pop-in duration of a new stamp */
  pop: 0.35,
  /** How long the full card + celebration stays before restarting */
  hold: 3.6,
  /** Delay before the first stamp */
  lead: 0.6,
  /** Pointer smoothing (0..1, higher = faster follow) */
  pointerEase: 0.06,
} as const;
