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
