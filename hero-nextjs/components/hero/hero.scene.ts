/**
 * ikram Hero — 3D scene (three.js r128).
 * Two phones (Apple Wallet + Google Wallet) whose screens are painted on a 2D canvas,
 * floating gold "ik" coins, gold stars, rising gold dust, a stamp-by-stamp animation,
 * a celebration when the card is full and a confetti burst. The scene follows the pointer.
 *
 * Browser-only: call it from useEffect (HeroSection.tsx does this).
 */
import * as THREE from 'three';
import { HERO_ASSETS, HERO_CARD, HERO_COPY, HERO_TIMING, type HeroLocale } from './hero.data';

export interface HeroFonts {
  /** CSS font-family string for Arabic text (Readex Pro) */
  arabic: string;
  /** CSS font-family string for Latin text (Montserrat) */
  latin: string;
}

export interface HeroSceneHandle {
  setLocale: (locale: HeroLocale) => void;
  destroy: () => void;
}

type Ctx = CanvasRenderingContext2D;
interface Imgs { wm: HTMLImageElement | null; ik: HTMLImageElement | null }
interface PhoneSpec { w: number; h: number; r: number; inset: number; side: number }

const loadImg = (src: string) =>
  new Promise<HTMLImageElement | null>(resolve => {
    const i = new Image();
    i.onload = () => resolve(i);
    i.onerror = () => resolve(null);
    i.src = src;
  });

const rr = (c: Ctx, x: number, y: number, w: number, h: number, r: number) => {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
};

/** Decorative QR pattern (seeded, so it is the same on every render) */
function qr(c: Ctx, x: number, y: number, s: number) {
  c.fillStyle = '#fff';
  rr(c, x, y, s, s, 16);
  c.fill();
  const n = 21, p = 12, u = (s - 2 * p) / n;
  let seed = 11;
  const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  c.fillStyle = '#111';
  const fin = (a: number, b: number) => {
    c.fillRect(x + p + a * u, y + p + b * u, 7 * u, 7 * u);
    c.fillStyle = '#fff';
    c.fillRect(x + p + (a + 1) * u, y + p + (b + 1) * u, 5 * u, 5 * u);
    c.fillStyle = '#111';
    c.fillRect(x + p + (a + 2) * u, y + p + (b + 2) * u, 3 * u, 3 * u);
  };
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const f = (i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9);
      if (!f && rnd() > 0.52) c.fillRect(x + p + i * u, y + p + j * u, u + 0.5, u + 0.5);
    }
  fin(0, 0);
  fin(n - 7, 0);
  fin(0, n - 7);
}

function stampDraw(c: Ctx, cx: number, cy: number, r: number, on: boolean, ik: HTMLImageElement | null) {
  c.beginPath();
  c.arc(cx, cy, r, 0, 7);
  if (on) {
    c.fillStyle = '#fff';
    c.fill();
  }
  c.lineWidth = r * 0.09;
  c.strokeStyle = '#DC9851';
  c.stroke();
  if (on && ik) {
    const w = r * 1.12, h = (w * 496) / 480;
    c.drawImage(ik, cx - w / 2 + r * 0.03, cy - h / 2, w, h);
  }
}

type Align = 'start' | 'end' | 'center';
function painter(c: Ctx, W: number, rtl: boolean) {
  const X = (x: number) => (rtl ? W - x : x);
  return (s: string, x: number, y: number, font: string, color: string, al: Align = 'start') => {
    c.font = font;
    c.fillStyle = color;
    c.direction = rtl ? 'rtl' : 'ltr';
    c.textAlign = al === 'center' ? 'center' : (al === 'start') !== rtl ? 'left' : 'right';
    c.fillText(s, al === 'center' ? x : X(x), y);
  };
}

function plumFill(c: Ctx, x: number, y: number, w: number, h: number) {
  const g = c.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, '#6A2443');
  g.addColorStop(0.55, '#4A1830');
  g.addColorStop(1, '#2E0F1D');
  c.fillStyle = g;
}

/** n filled stamps; the newest pops in with scale p (0..1) */
function stampsGrid(c: Ctx, x: number, y: number, w: number, h: number, r: number, ik: HTMLImageElement | null, n: number, p: number, rtl: boolean) {
  const gx = w / 4, gy = h / 2;
  for (let i = 0; i < 8; i++) {
    const col = rtl ? 3 - (i % 4) : i % 4;
    const cx = x + gx * (col + 0.5), cy = y + gy * (Math.floor(i / 4) + 0.5);
    stampDraw(c, cx, cy, r, false, ik);
    if (i < n) {
      const s = i === n - 1 ? p : 1;
      if (s <= 0) continue;
      const k = s < 1 ? 1 + Math.sin(s * Math.PI) * 0.25 : 1;
      c.save();
      c.globalAlpha = Math.min(1, s * 1.6);
      c.translate(cx, cy);
      c.scale(s * k, s * k);
      stampDraw(c, 0, 0, r, true, ik);
      c.restore();
    }
  }
}

function statusBar(c: Ctx, W: number, y: number, F: HeroFonts) {
  c.fillStyle = '#fff';
  c.font = `600 28px ${F.latin}`;
  c.textAlign = 'left';
  c.direction = 'ltr';
  c.fillText('9:41', 58, y);
  c.fillRect(W - 128, y - 20, 36, 18);
  c.fillRect(W - 82, y - 21, 40, 20);
  c.fillStyle = '#fff';
  c.fillRect(W - 41, y - 15, 4, 8);
}

function celebrate(c: Ctx, x: number, y: number, w: number, h: number, q: number, l: HeroLocale, F: HeroFonts) {
  const D = HERO_CARD[l], rtl = HERO_COPY[l].dir === 'rtl';
  const e = 1 - (1 - q) ** 3, cx = x + w / 2, cy = y + h * 0.37;
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  c.globalAlpha = q;
  c.fillStyle = 'rgba(30,8,18,.82)';
  c.fillRect(x, y, w, h);
  c.translate(cx, cy);
  c.rotate(q * 0.6);
  for (let i = 0; i < 14; i++) {
    c.rotate(Math.PI / 7);
    c.fillStyle = i % 2 ? 'rgba(236,170,100,.22)' : 'rgba(236,170,100,.1)';
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(-22, -w);
    c.lineTo(22, -w);
    c.closePath();
    c.fill();
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 1;
  const r = 66 * (e + Math.sin(q * Math.PI) * 0.18);
  if (r > 1) {
    const g = c.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    g.addColorStop(0, '#FFD9A8');
    g.addColorStop(0.6, '#DC9851');
    g.addColorStop(1, '#B8763A');
    c.fillStyle = g;
    c.beginPath();
    c.arc(cx, cy, r, 0, 7);
    c.fill();
    c.lineWidth = r * 0.07;
    c.strokeStyle = '#fff';
    c.stroke();
    const s = r / 66;
    c.save();
    c.translate(cx, cy);
    c.scale(s, s);
    c.fillStyle = '#fff';
    c.beginPath();
    c.moveTo(-26, -10);
    c.lineTo(22, -10);
    c.lineTo(16, 26);
    c.quadraticCurveTo(14, 32, 8, 32);
    c.lineTo(-14, 32);
    c.quadraticCurveTo(-20, 32, -21, 26);
    c.closePath();
    c.fill();
    c.lineWidth = 6;
    c.strokeStyle = '#fff';
    c.beginPath();
    c.arc(25, 6, 9, -Math.PI / 2, Math.PI / 2);
    c.stroke();
    c.lineWidth = 4;
    c.lineCap = 'round';
    [-12, 0, 12].forEach(dx => {
      c.beginPath();
      c.moveTo(dx - 2, -18);
      c.quadraticCurveTo(dx + 4, -26, dx - 2, -34);
      c.stroke();
    });
    c.fillStyle = '#571D35';
    c.beginPath();
    c.arc(-2, 10, 7, 0, 7);
    c.fill();
    c.restore();
  }
  c.globalAlpha = Math.max(0, (q - 0.35) / 0.65);
  c.textAlign = 'center';
  c.direction = rtl ? 'rtl' : 'ltr';
  c.fillStyle = '#fff';
  c.font = `800 40px ${rtl ? F.arabic : F.latin}`;
  c.fillText(D.congrats, cx, cy + 112);
  c.fillStyle = '#EBB57B';
  c.font = `600 26px ${F.arabic}`;
  c.fillText(D.gift, cx, cy + 146);
  c.restore();
}

function drawApple(cv: HTMLCanvasElement, A: Imgs, l: HeroLocale, n: number, p: number, q: number, F: HeroFonts) {
  const c = cv.getContext('2d')!, W = cv.width, H = cv.height, D = HERO_CARD[l], rtl = HERO_COPY[l].dir === 'rtl';
  const X = (x: number) => (rtl ? W - x : x), S = painter(c, W, rtl), cardFont = D.script === 'arabic' ? F.arabic : F.latin;
  c.fillStyle = '#0B0B0C';
  c.fillRect(0, 0, W, H);
  statusBar(c, W, 64, F);
  c.fillStyle = '#000';
  rr(c, W / 2 - 74, 26, 148, 46, 23);
  c.fill();
  c.fillStyle = '#16161a';
  c.beginPath();
  c.arc(W / 2 + 46, 49, 11, 0, 7);
  c.fill();
  S(D.walletTitle, 36, 176, `700 58px ${rtl ? F.arabic : F.latin}`, '#fff');
  const bx = X(W - 66);
  c.fillStyle = '#2C2C2E';
  c.beginPath();
  c.arc(bx, 158, 32, 0, 7);
  c.fill();
  c.strokeStyle = '#fff';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(bx - 14, 158);
  c.lineTo(bx + 14, 158);
  c.moveTo(bx, 144);
  c.lineTo(bx, 172);
  c.stroke();
  ([['#3A3A3C', 222], ['#4C3B2A', 266]] as const).forEach(([col, y]) => {
    c.fillStyle = col;
    rr(c, 28, y, W - 56, 200, 24);
    c.fill();
  });
  const x = 28, y = 310, w = W - 56, h = 850, P = 30;
  c.save();
  c.shadowColor = 'rgba(0,0,0,.6)';
  c.shadowBlur = 30;
  c.shadowOffsetY = -6;
  plumFill(c, x, y, w, h);
  rr(c, x, y, w, h, 24);
  c.fill();
  c.restore();
  c.save();
  rr(c, x, y, w, h, 24);
  c.clip();
  const lw = 190, lh = (lw * 591) / 1400;
  if (A.wm) c.drawImage(A.wm, rtl ? x + w - P - lw : x + P, y + 34, lw, lh);
  S(D.label, x + w - P, y + 60, `600 20px ${cardFont}`, '#C7A9B5', 'end');
  S(`${n}/8`, x + w - P, y + 108, `800 46px ${F.latin}`, '#fff', 'end');
  c.fillStyle = 'rgba(0,0,0,.22)';
  c.fillRect(x, y + 140, w, 300);
  stampsGrid(c, x + 18, y + 150, w - 36, 280, 52, A.ik, n, p, rtl);
  if (q > 0) celebrate(c, x, y + 140, w, 300, q, l, F);
  S(D.stampsLeft(n), W / 2, y + 494, `700 30px ${cardFont}`, n === 8 ? '#FFD9A8' : '#E2A15E', 'center');
  S(D.rewardLabel, x + P, y + 556, `500 20px ${F.arabic}`, '#C7A9B5');
  S(D.rewardValue, x + P, y + 594, `600 28px ${F.arabic}`, '#fff');
  S(D.memberLabel, x + w - P, y + 556, `500 20px ${F.arabic}`, '#C7A9B5', 'end');
  S(D.memberValue, x + w - P, y + 594, `600 28px ${F.arabic}`, '#fff', 'end');
  qr(c, W / 2 - 105, y + 622, 210);
  c.restore();
  c.fillStyle = 'rgba(255,255,255,.45)';
  rr(c, W / 2 - 100, H - 26, 200, 8, 4);
  c.fill();
}

function drawGoogle(cv: HTMLCanvasElement, A: Imgs, l: HeroLocale, n: number, p: number, q: number, F: HeroFonts) {
  const c = cv.getContext('2d')!, W = cv.width, H = cv.height, D = HERO_CARD[l], rtl = HERO_COPY[l].dir === 'rtl';
  const X = (x: number) => (rtl ? W - x : x), S = painter(c, W, rtl), cardFont = D.script === 'arabic' ? F.arabic : F.latin;
  c.fillStyle = '#131314';
  c.fillRect(0, 0, W, H);
  statusBar(c, W, 50, F);
  c.fillStyle = '#000';
  c.beginPath();
  c.arc(W / 2, 40, 13, 0, 7);
  c.fill();
  c.fillStyle = '#1c1c24';
  c.beginPath();
  c.arc(W / 2, 40, 6, 0, 7);
  c.fill();
  S('Google Wallet', 34, 140, `500 38px ${F.latin}`, '#E3E3E3');
  c.fillStyle = '#DC9851';
  c.beginPath();
  c.arc(X(W - 58), 128, 26, 0, 7);
  c.fill();
  S(D.avatar, X(W - 58), 138, `700 24px ${F.arabic}`, '#2A0E1A', 'center');
  const x = 24, y = 186, w = W - 48, h = 1050, P = 34;
  c.save();
  plumFill(c, x, y, w, h);
  rr(c, x, y, w, h, 34);
  c.fill();
  rr(c, x, y, w, h, 34);
  c.clip();
  const lx = X(x + P + 34);
  c.fillStyle = '#fff';
  c.beginPath();
  c.arc(lx, y + 70, 34, 0, 7);
  c.fill();
  if (A.ik) c.drawImage(A.ik, lx - 22, y + 47, 44, 46);
  S('ikram', x + P + 84, y + 82, `600 30px ${F.latin}`, '#fff');
  c.fillStyle = 'rgba(255,255,255,.18)';
  c.fillRect(x, y + 128, w, 2);
  S(D.cardTitle, x + P, y + 200, `700 40px ${rtl ? F.arabic : F.latin}`, '#fff');
  S(D.label, x + P, y + 262, `500 20px ${cardFont}`, '#C7A9B5');
  S(`${n}/8`, x + P, y + 302, `700 32px ${F.latin}`, '#fff');
  S(D.rewardLabel, x + w - P, y + 262, `500 20px ${F.arabic}`, '#C7A9B5', 'end');
  S(D.rewardValue, x + w - P, y + 302, `600 26px ${F.arabic}`, '#fff', 'end');
  c.fillStyle = '#fff';
  rr(c, W / 2 - 130, y + 340, 260, 300, 24);
  c.fill();
  qr(c, W / 2 - 110, y + 356, 220);
  S(D.memberValue, W / 2, y + 616, `500 22px ${F.arabic}`, '#444', 'center');
  S(D.stampsLeft(n), W / 2, y + 700, `700 28px ${cardFont}`, n === 8 ? '#FFD9A8' : '#E2A15E', 'center');
  c.fillStyle = 'rgba(0,0,0,.25)';
  c.fillRect(x, y + 740, w, h - 740);
  stampsGrid(c, x + 18, y + 752, w - 36, 286, 52, A.ik, n, p, rtl);
  if (q > 0) celebrate(c, x, y + 740, w, h - 740, q, l, F);
  c.restore();
  c.fillStyle = 'rgba(255,255,255,.4)';
  rr(c, W / 2 - 80, H - 22, 160, 7, 4);
  c.fill();
}

function drawCoin(cv: HTMLCanvasElement, A: Imgs) {
  const c = cv.getContext('2d')!, s = cv.width;
  c.fillStyle = '#DC9851';
  c.fillRect(0, 0, s, s);
  stampDraw(c, s / 2, s / 2, s * 0.44, true, A.ik);
}

/**
 * Start the 3D hero scene inside `stage` (a positioned element) using `canvas`.
 * Returns a handle to change language and to clean up on unmount.
 */
export function initHeroScene(stage: HTMLElement, canvas: HTMLCanvasElement, locale: HeroLocale, fonts: HeroFonts): HeroSceneHandle {
  let lang: HeroLocale = locale;
  let disposed = false;
  let onLang: () => void = () => {};
  const cleanups: Array<() => void> = [];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  (async () => {
    await document.fonts?.ready.catch(() => undefined);
    const A: Imgs = { wm: await loadImg(HERO_ASSETS.wordmark), ik: await loadImg(HERO_ASSETS.stampMark) };
    if (disposed) return;

    // phone specs: iPhone Pro style and Ultra style
    const IP: PhoneSpec = { w: 1.86, h: 3.96, r: 0.34, inset: 0.055, side: 0x8e877c };
    const SU: PhoneSpec = { w: 1.92, h: 4.02, r: 0.13, inset: 0.045, side: 0x3c3d40 };
    const mk = (s: PhoneSpec) => {
      const v = document.createElement('canvas');
      v.width = 600;
      v.height = Math.round((600 * (s.h - 2 * s.inset)) / (s.w - 2 * s.inset));
      return v;
    };
    const aC = mk(IP), gC = mk(SU);
    let N = reduce ? 7 : 0, P = 1, Q = 0;
    const paint = () => {
      drawApple(aC, A, lang, N, P, Q, fonts);
      drawGoogle(gC, A, lang, N, P, Q, fonts);
    };
    paint();

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      renderer = null;
    }

    // Fallback without WebGL: show the two painted screens as flat images
    if (!renderer) {
      N = 7;
      paint();
      canvas.style.display = 'none';
      const fb = document.createElement('div');
      fb.className = 'ikh-fb';
      fb.append(aC, gC);
      stage.appendChild(fb);
      onLang = () => paint();
      cleanups.push(() => {
        fb.remove();
        canvas.style.display = '';
      });
      return;
    }
    const R = renderer;

    const coinC = document.createElement('canvas');
    coinC.width = coinC.height = 256;
    drawCoin(coinC, A);
    R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    R.outputEncoding = THREE.sRGBEncoding;
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    cam.position.set(0, 0, 10);
    const tex = (cv: HTMLCanvasElement) => {
      const t = new THREE.CanvasTexture(cv);
      t.encoding = THREE.sRGBEncoding;
      t.anisotropy = R.capabilities.getMaxAnisotropy();
      return t;
    };
    const gold = new THREE.MeshStandardMaterial({ color: 0xdc9851, metalness: 0.75, roughness: 0.28, emissive: 0x3a1a08, emissiveIntensity: 0.35 });
    scene.add(new THREE.AmbientLight(0xffe9d6, 0.5));
    const key = new THREE.DirectionalLight(0xfff1e0, 1.3);
    key.position.set(-4, 5, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0xe7a867, 2.4, 20);
    rim.position.set(4, -2, 3);
    scene.add(rim);
    const back = new THREE.PointLight(0xffd2a0, 1.6, 12);
    back.position.set(0, 1.5, -3);
    scene.add(back);
    const top = new THREE.PointLight(0xffffff, 0.9, 20);
    top.position.set(0, 4, 4);
    scene.add(top);

    // phones
    const rshape = (w: number, h: number, r: number) => {
      const s = new THREE.Shape();
      s.moveTo(-w / 2 + r, -h / 2);
      s.lineTo(w / 2 - r, -h / 2);
      s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
      s.lineTo(w / 2, h / 2 - r);
      s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      s.lineTo(-w / 2 + r, h / 2);
      s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
      s.lineTo(-w / 2, -h / 2 + r);
      s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      return s;
    };
    const phone = (cv: HTMLCanvasElement, s: PhoneSpec, buttons: Array<[number, number, number]>) => {
      const g = new THREE.Group(), d = 0.15;
      const metal = new THREE.MeshStandardMaterial({ color: s.side, metalness: 0.95, roughness: 0.26 });
      const body = new THREE.ExtrudeGeometry(rshape(s.w, s.h, s.r), { depth: d, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 5, curveSegments: 20 });
      body.translate(0, 0, -d / 2);
      g.add(new THREE.Mesh(body, [new THREE.MeshStandardMaterial({ color: 0x030303, roughness: 0.2, metalness: 0.4 }), metal]));
      buttons.forEach(([side, y, len]) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(0.035, len, 0.07), metal);
        b.position.set(side * (s.w / 2 + 0.03), y, 0);
        g.add(b);
      });
      const sw = s.w - s.inset * 2, sh = s.h - s.inset * 2;
      const sg = new THREE.ShapeGeometry(rshape(sw, sh, Math.max(0.04, s.r - s.inset)), 20);
      const uv = sg.attributes.uv as THREE.BufferAttribute, pos = sg.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + sw / 2) / sw, (pos.getY(i) + sh / 2) / sh);
      const t = tex(cv);
      const sc = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: t }));
      sc.position.z = d / 2 + 0.026;
      g.add(sc);
      const glass = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.05, roughness: 0.08, metalness: 1 }));
      glass.position.z = d / 2 + 0.028;
      g.add(glass);
      g.userData.t = t;
      return g;
    };
    const iph = phone(aC, IP, [[-1, 1.25, 0.2], [-1, 0.85, 0.38], [-1, 0.38, 0.38], [1, 0.95, 0.55], [1, -0.35, 0.4]]);
    const adr = phone(gC, SU, [[1, 1.05, 0.6], [1, 0.3, 0.28]]);
    iph.position.set(-1.03, 0.05, 0.35);
    adr.position.set(1.03, -0.05, -0.35);
    const devices = new THREE.Group();
    devices.add(iph, adr);
    scene.add(devices);

    // soft contact shadow under the phones
    const shC = document.createElement('canvas');
    shC.width = 512;
    shC.height = 128;
    {
      const c = shC.getContext('2d')!, g = c.createRadialGradient(256, 64, 4, 256, 64, 250);
      g.addColorStop(0, 'rgba(0,0,0,.55)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      c.setTransform(1, 0, 0, 0.25, 0, 48);
      c.fillStyle = g;
      c.fillRect(0, 0, 512, 512);
    }
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.4), new THREE.MeshBasicMaterial({ map: tex(shC), transparent: true, depthWrite: false }));
    shadow.position.set(0, -2.35, -0.4);
    scene.add(shadow);

    // coins = the ik stamp
    const coinFace = new THREE.MeshStandardMaterial({ map: tex(coinC), roughness: 0.35, metalness: 0.1 });
    const coinGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.07, 56);
    const coins = ([[-2.5, 1.3, -0.8], [2.45, -1.25, 0.3], [2.3, 1.85, -1.3]] as const).map(([x, y, z], i) => {
      const m = new THREE.Mesh(coinGeo, [gold, coinFace, coinFace]);
      m.rotation.x = Math.PI / 2;
      const g = new THREE.Group();
      g.add(m);
      g.position.set(x, y, z);
      g.userData = { y, s: 0.6 + i * 0.2, p: i * 1.3 };
      scene.add(g);
      return g;
    });

    // stars from the logo
    const star = new THREE.Shape(), SR = 0.5, k = 0.146 * SR;
    star.moveTo(0, SR);
    star.quadraticCurveTo(k, k, SR, 0);
    star.quadraticCurveTo(k, -k, 0, -SR);
    star.quadraticCurveTo(-k, -k, -SR, 0);
    star.quadraticCurveTo(-k, k, 0, SR);
    const starGeo = new THREE.ExtrudeGeometry(star, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 2, curveSegments: 10 });
    starGeo.center();
    const stars = ([[-2.35, 2.05, 0.2, 0.3], [2.35, -2.15, 0.6, 0.24], [-2.9, -1.2, -0.5, 0.2]] as const).map(([x, y, z, s], i) => {
      const m = new THREE.Mesh(starGeo, gold);
      m.position.set(x, y, z);
      m.scale.setScalar(s);
      m.userData = { p: i };
      scene.add(m);
      return m;
    });

    // gold dust
    const DN = 90, dp = new Float32Array(DN * 3), dv: number[] = [];
    for (let i = 0; i < DN; i++) {
      dp[i * 3] = (Math.random() - 0.5) * 7;
      dp[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      dp[i * 3 + 2] = -2 + Math.random() * 2.5;
      dv.push(0.05 + Math.random() * 0.12);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    const dot = document.createElement('canvas');
    dot.width = dot.height = 64;
    {
      const c = dot.getContext('2d')!, g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,220,170,1)');
      g.addColorStop(1, 'rgba(255,220,170,0)');
      c.fillStyle = g;
      c.fillRect(0, 0, 64, 64);
    }
    const dust = new THREE.Points(dg, new THREE.PointsMaterial({ size: 0.07, map: tex(dot), transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }));
    scene.add(dust);

    // confetti for the full card
    const CN = 140, cGeo = new THREE.PlaneGeometry(0.06, 0.11);
    const cMats = [0xdc9851, 0xffd9a8, 0xfff9ed, 0xb8763a, 0x8a3358].map(col => new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
    const conf = Array.from({ length: CN }, (_, i) => {
      const m = new THREE.Mesh(cGeo, cMats[i % cMats.length]);
      m.visible = false;
      m.userData = { v: new THREE.Vector3(), w: new THREE.Vector3() };
      scene.add(m);
      return m;
    });
    const burst = () => {
      conf.forEach((m, i) => {
        const ph = i % 2 ? adr : iph, o = new THREE.Vector3();
        ph.getWorldPosition(o);
        m.position.set(o.x + (Math.random() - 0.5) * 1.2, o.y + 0.2 + Math.random() * 0.6, o.z + 0.4);
        (m.userData.v as THREE.Vector3).set((Math.random() - 0.5) * 3.2, 2.2 + Math.random() * 2.6, (Math.random() - 0.2) * 1.6);
        (m.userData.w as THREE.Vector3).set(Math.random() * 8, Math.random() * 8, Math.random() * 8);
        m.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        m.visible = true;
      });
    };

    const refresh = () => {
      paint();
      (iph.userData.t as THREE.Texture).needsUpdate = true;
      (adr.userData.t as THREE.Texture).needsUpdate = true;
    };
    onLang = refresh;

    // pointer follow
    let px = 0, py = 0, tx = 0, ty = 0, vis = true, raf = 0, last = 0, clock = 0;
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    const size = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      R.setSize(w, h, false);
      cam.aspect = w / h;
      cam.position.z = Math.max(4.8 / 0.536, 4.6 / (0.536 * cam.aspect));
      cam.updateProjectionMatrix();
    };

    // stamp cycle: one stamp every STEP s, hold the full card, then start again
    const { step: STEP, pop: POP, hold: HOLD, lead: LEAD, pointerEase: EASE } = HERO_TIMING;
    const CYCLE = 8 * STEP + HOLD + LEAD;
    const frame = (ms: number) => {
      const t = ms / 1000, dt = Math.min(0.05, t - last);
      last = t;
      px += (tx - px) * EASE;
      py += (ty - py) * EASE;
      devices.rotation.y = px * 0.45 + (reduce ? 0 : Math.sin(t * 0.4) * 0.08);
      devices.rotation.x = 0.06 + py * 0.22;
      iph.rotation.y = 0.3;
      adr.rotation.y = -0.3;
      iph.position.y = 0.05 + (reduce ? 0 : Math.sin(t * 0.8) * 0.05);
      adr.position.y = -0.05 + (reduce ? 0 : Math.sin(t * 0.8 + 1.6) * 0.05);
      if (!reduce) {
        clock = (clock + dt) % CYCLE;
        const tt = clock - LEAD;
        const n = tt < 0 ? 0 : Math.min(8, Math.floor(tt / STEP) + 1);
        const p = n === 0 ? 1 : Math.min(1, (tt - (n - 1) * STEP) / POP);
        const tf = n === 8 ? tt - 7 * STEP - POP : -1;
        const q = tf < 0 ? 0 : Math.min(1, tf / 0.7);
        if (n === 8 && N !== 8) burst();
        if (n !== N || p !== P || q !== Q) {
          N = n;
          P = p;
          Q = q;
          refresh();
        }
        back.intensity = 1.6 + (tf >= 0 ? Math.max(0, 1 - tf / 1.4) * 5 : 0);
        conf.forEach(m => {
          if (!m.visible) return;
          const v = m.userData.v as THREE.Vector3, w = m.userData.w as THREE.Vector3;
          v.y -= 4.2 * dt;
          v.multiplyScalar(0.992);
          m.position.addScaledVector(v, dt);
          m.rotation.x += w.x * dt;
          m.rotation.y += w.y * dt;
          m.rotation.z += w.z * dt;
          if (m.position.y < -3.4) m.visible = false;
        });
        for (let i = 0; i < DN; i++) {
          dp[i * 3 + 1] += dv[i] * dt;
          if (dp[i * 3 + 1] > 2.8) dp[i * 3 + 1] = -2.8;
        }
        (dg.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      }
      coins.forEach(g => {
        const u = g.userData as { y: number; s: number; p: number };
        g.rotation.y = reduce ? 0.4 : t * u.s + u.p;
        g.position.y = u.y + (reduce ? 0 : Math.sin(t + u.p) * 0.12);
      });
      stars.forEach(m => {
        const pp = (m.userData as { p: number }).p;
        m.rotation.z = reduce ? 0.2 : t * 0.3 + pp;
        m.rotation.y = reduce ? 0 : Math.sin(t * 0.7 + pp) * 0.6;
      });
      R.render(scene, cam);
      if (!reduce && vis && !disposed) raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      size();
      if (reduce) frame(0);
    });
    ro.observe(stage);
    size();

    // pause when the hero is off-screen
    const io = new IntersectionObserver(es => {
      vis = es[0].isIntersecting;
      if (vis && !reduce && !disposed) {
        cancelAnimationFrame(raf);
        last = performance.now() / 1000;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(stage);
    if (reduce) {
      onLang = () => {
        refresh();
        frame(0);
      };
      frame(0);
    }

    cleanups.push(() => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      scene.traverse(o => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach(mm => {
          const map = (mm as THREE.MeshBasicMaterial).map;
          if (map) map.dispose();
          mm.dispose();
        });
      });
      R.dispose();
    });
  })();

  return {
    setLocale(l) {
      lang = l;
      onLang();
    },
    destroy() {
      disposed = true;
      cleanups.forEach(f => f());
    },
  };
}
