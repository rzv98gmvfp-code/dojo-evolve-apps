import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

// Colores y tipografía tomados de ratio.dojoevolve.com (css/app.css)
export const C = {
  navy: '#0B1628',
  navy2: '#13233D',
  navy3: '#26385A',
  orange: '#F57400',
  orange2: '#FFA377',
  orangeSoft: '#FFF1E6',
  cream: '#F7F4F1',
  sand: '#CDC2BC',
  line: '#E5E0DB',
  muted: '#6E7480',
  text: '#1D2433',
  ok: '#1E9E6A',
  okSoft: '#E6F6EF',
  bad: '#D7263D',
  badSoft: '#FDECEE',
  warn: '#E0A800',
  warnSoft: '#FFF7DB',
  blue: '#1F6FD1',
  blueSoft: '#E8F1FC',
};

export const SERIF = "'DM Serif Display', Georgia, serif";
export const SANS = "'Inter', system-ui, sans-serif";

export const FPS = 30;
export const TRANS = 10; // cuadros de transición entre escenas
export const PAD = 0.55; // segundos de aire después de cada frase

// Zona segura común de Reels, TikTok y YouTube Shorts (1080x1920):
// arriba la barra de la app, abajo la descripción y botones, a la derecha likes/comentarios/compartir.
export const SAFE = { x: 80, y: 250, w: 800, h: 1170 }; // x 80-880, y 250-1420
export const SUB_TOP = 1272; // los subtítulos ocupan y 1272-1420
const ORIG = { x: 60, y: 104, w: 960, h: 1296 }; // área que usan las escenas en su diseño original
const sc = Math.min(SAFE.w / ORIG.w, (SUB_TOP - 12 - SAFE.y) / ORIG.h);
export const ESCENA = { sc, tx: SAFE.x + (SAFE.w - ORIG.w * sc) / 2 - ORIG.x * sc, ty: SAFE.y - ORIG.y * sc };

let cargadas = false;
export const cargarFuentes = () => {
  if (cargadas) return;
  cargadas = true;
  const f = (family: string, file: string, weight: string, style = 'normal') =>
    loadFont({ family, url: staticFile(`fonts/${file}`), weight, style });
  f('Inter', 'inter-latin-400-normal.woff2', '400');
  f('Inter', 'inter-latin-600-normal.woff2', '600');
  f('Inter', 'inter-latin-800-normal.woff2', '800');
  f('DM Serif Display', 'dm-serif-display-latin-400-normal.woff2', '400');
  f('DM Serif Display', 'dm-serif-display-latin-400-italic.woff2', '400', 'italic');
};
