'use client';

/**
 * ikram Hero section — Next.js App Router component.
 *
 * Usage:
 *   import HeroSection from '@/components/hero/HeroSection';
 *   <HeroSection locale="ar" primaryHref="/signup" secondaryHref="#how-it-works" />
 */
import { useEffect, useRef, type CSSProperties, type MouseEventHandler } from 'react';
import Link from 'next/link';
import { Montserrat, Readex_Pro } from 'next/font/google';
import { HERO_COPY, HERO_DEFAULT_LINKS, type HeroCopy, type HeroLocale } from './hero.data';
import type { HeroSceneHandle } from './hero.scene';
import './hero.css';

const readex = Readex_Pro({
  subsets: ['arabic', 'latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--ikh-font-ar',
});
const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['500', '600', '700', '800'],
  display: 'swap',
  variable: '--ikh-font-la',
});

export interface HeroSectionProps {
  /** Language of the hero and of the text painted on the phones. Default: 'ar' */
  locale?: HeroLocale;
  /** 'dark' (default, like the site) or 'light' */
  theme?: 'dark' | 'light';
  /** Gold button link (e.g. sign-up / demo request). Default: '/demo' */
  primaryHref?: string;
  /** Ghost button link (e.g. how it works / log in). Default: '#how-it-works' */
  secondaryHref?: string;
  /** Override the button labels (otherwise taken from hero.data.ts) */
  primaryLabel?: string;
  secondaryLabel?: string;
  /** Optional click handlers (analytics, opening a modal…) */
  onPrimaryClick?: MouseEventHandler<HTMLAnchorElement>;
  onSecondaryClick?: MouseEventHandler<HTMLAnchorElement>;
  /** Override any text for the chosen locale */
  copy?: Partial<HeroCopy>;
  /** Color the bottom of the hero fades into (the background of the next section) */
  fadeTo?: string;
  /** Extra id / class on the <section> */
  id?: string;
  className?: string;
}

export default function HeroSection({
  locale = 'ar',
  theme = 'dark',
  primaryHref = HERO_DEFAULT_LINKS.primaryHref,
  secondaryHref = HERO_DEFAULT_LINKS.secondaryHref,
  primaryLabel,
  secondaryLabel,
  onPrimaryClick,
  onSecondaryClick,
  copy,
  fadeTo,
  id = 'top',
  className,
}: HeroSectionProps) {
  const t: HeroCopy = { ...HERO_COPY[locale], ...copy };
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HeroSceneHandle | null>(null);
  const localeRef = useRef(locale);
  localeRef.current = locale;

  // start the 3D scene once (three.js is loaded on the client only)
  useEffect(() => {
    let cancelled = false;
    const stage = stageRef.current, canvas = canvasRef.current;
    if (!stage || !canvas) return;
    import('./hero.scene').then(({ initHeroScene }) => {
      if (cancelled) return;
      const css = getComputedStyle(stage);
      sceneRef.current = initHeroScene(stage, canvas, localeRef.current, {
        arabic: css.getPropertyValue('--ikh-font-ar').trim() || "'Readex Pro', sans-serif",
        latin: css.getPropertyValue('--ikh-font-la').trim() || 'Montserrat, sans-serif',
      });
    });
    return () => {
      cancelled = true;
      sceneRef.current?.destroy();
      sceneRef.current = null;
    };
  }, []);

  // repaint the phone screens when the language changes
  useEffect(() => {
    sceneRef.current?.setLocale(locale);
  }, [locale]);

  const style = fadeTo ? ({ '--ikh-after': fadeTo } as CSSProperties) : undefined;
  const classes = ['ikh', theme === 'light' && 'ikh--light', readex.variable, montserrat.variable, className].filter(Boolean).join(' ');

  return (
    <section
      id={id}
      className={classes}
      dir={t.dir}
      lang={locale}
      data-script={locale === 'tr' || locale === 'en' ? 'latin' : 'arabic'}
      style={style}
    >
      <div className="ikh-wrap ikh-grid">
        <div>
          <h1 className="ikh-title">{t.title}</h1>
          <p className="ikh-lead">{t.subtitle}</p>
          <div className="ikh-ctas">
            <Link className="ikh-btn ikh-btn--gold" href={primaryHref} onClick={onPrimaryClick}>
              {primaryLabel ?? t.primaryLabel}
            </Link>
            <Link className="ikh-btn ikh-btn--ghost" href={secondaryHref} onClick={onSecondaryClick}>
              {secondaryLabel ?? t.secondaryLabel}
            </Link>
          </div>
          <ul className="ikh-chips">
            {t.chips.map(chip => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
          <p className="ikh-hint">{t.hint}</p>
        </div>
        <div className="ikh-stage" ref={stageRef} aria-hidden="true">
          <canvas ref={canvasRef} />
        </div>
      </div>
    </section>
  );
}
