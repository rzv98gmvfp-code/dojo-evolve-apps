import React from 'react';
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { C, SAFE, SANS, SERIF, SUB_TOP } from './marca';

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const suave = Easing.bezier(0.16, 1, 0.3, 1);

/** Interpola con salida suave y sin pasarse del rango. Tiempos en segundos. */
export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = f / fps;
  const ease = (a: number, b: number, x = 0, y = 1) =>
    interpolate(s, [a, b], [x, y], { ...clamp, easing: suave });
  const pop = (delay: number, damping = 14) =>
    spring({ frame: f - delay * fps, fps, config: { damping, mass: 0.7 } });
  return { f, s, fps, ease, pop };
};

export const Fondo: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { s } = useT();
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.navy, overflow: 'hidden', fontFamily: SANS }}>
      <div style={{
        position: 'absolute', width: 1300, height: 1300, borderRadius: '50%',
        left: -420 + Math.sin(s * 0.5) * 60, top: -520 + Math.cos(s * 0.4) * 40,
        background: `radial-gradient(circle, ${C.orange}38 0%, transparent 62%)`,
      }} />
      <div style={{
        position: 'absolute', width: 1100, height: 1100, borderRadius: '50%',
        right: -520, bottom: -260 + Math.sin(s * 0.35) * 50,
        background: `radial-gradient(circle, ${C.blue}26 0%, transparent 60%)`,
      }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.07,
        backgroundImage: `linear-gradient(${C.sand} 1px, transparent 1px), linear-gradient(90deg, ${C.sand} 1px, transparent 1px)`,
        backgroundSize: '72px 72px',
      }} />
      {children}
    </div>
  );
};

export const Marca: React.FC = () => (
  <div style={{ position: 'absolute', top: 104, left: 80, right: 80, display: 'flex', alignItems: 'center', gap: 22 }}>
    <Img src={staticFile('img/torii-blanco.png')} style={{ width: 92, height: 92 }} />
    <div style={{ fontFamily: SERIF, fontSize: 70, color: '#fff', lineHeight: 1 }}>Ratio</div>
    <div style={{ fontSize: 30, color: C.sand, marginTop: 10, fontWeight: 600, letterSpacing: 1 }}>· DOJO EVOLVE</div>
  </div>
);

/** Titular de la escena, con entrada palabra por palabra. Las palabras entre *asteriscos* van en naranja cursiva. */
export const Titular: React.FC<{ texto: string; size?: number; top?: number; centro?: boolean }> = ({ texto, size = 100, top = 250, centro }) => {
  const { pop } = useT();
  const palabras = texto.split(' ');
  return (
    <div style={{
      position: 'absolute', left: 80, right: 80, top, fontFamily: SERIF, fontSize: size, lineHeight: 1.08,
      color: '#fff', textAlign: centro ? 'center' : 'left', textWrap: 'balance',
    }}>
      {palabras.map((p, i) => {
        const k = pop(0.05 + i * 0.07, 16);
        const marcada = p.startsWith('*');
        const limpia = p.replace(/\*/g, '');
        return (
          <span key={i} style={{
            display: 'inline-block', marginRight: '0.24em', opacity: k,
            translate: `0px ${(1 - k) * 40}px`,
            color: marcada ? C.orange : '#fff', fontStyle: marcada ? 'italic' : 'normal',
          }}>{limpia}</span>
        );
      })}
    </div>
  );
};

/** Subtítulo de la narración: las palabras se encienden al ritmo de la voz. */
export const Subtitulo: React.FC<{ texto: string; dur: number }> = ({ texto, dur }) => {
  const { s, ease } = useT();
  const palabras = texto.replace(/ratio punto dojoevolve punto com/gi, 'ratio.dojoevolve.com').split(' ');
  const total = palabras.reduce((a, p) => a + p.length + 1, 0);
  let acum = 0;
  return (
    <div style={{
      position: 'absolute', left: SAFE.x, width: SAFE.w, top: SUB_TOP, height: SAFE.y + SAFE.h - SUB_TOP, display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
      opacity: ease(0, 0.25),
    }}>
      <div style={{
        background: 'rgba(11,22,40,.78)', border: `2px solid ${C.navy3}`, borderRadius: 24, padding: '16px 26px',
        fontSize: texto.length > 78 ? 32 : 36, lineHeight: 1.25, fontWeight: 600, textAlign: 'center', maxWidth: SAFE.w,
      }}>
        {palabras.map((p, i) => {
          const ini = (acum / total) * dur * 0.97;
          acum += p.length + 1;
          const dicha = s >= ini;
          return <span key={i} style={{ color: dicha ? '#fff' : '#ffffff55' }}>{p} </span>;
        })}
      </div>
    </div>
  );
};

export const Avatar: React.FC<{ ini: string; color: string; size?: number; style?: React.CSSProperties }> = ({ ini, color, size = 56, style }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%', background: color, color: '#fff', display: 'flex',
    alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: size * 0.38, border: '3px solid #fff',
    flexShrink: 0, ...style,
  }}>{ini}</div>
);

export const Badge: React.FC<{ texto: string; tono: 'bad' | 'warn' | 'ok' | 'blue' | 'orange'; size?: number }> = ({ texto, tono, size = 24 }) => {
  const m = {
    bad: [C.bad, C.badSoft], warn: ['#9A7400', C.warnSoft], ok: [C.ok, C.okSoft],
    blue: [C.blue, C.blueSoft], orange: [C.orange, C.orangeSoft],
  }[tono];
  return (
    <span style={{
      display: 'inline-block', background: m[1], color: m[0], fontWeight: 700, fontSize: size,
      padding: `${size * 0.25}px ${size * 0.6}px`, borderRadius: 999, whiteSpace: 'nowrap',
    }}>{texto}</span>
  );
};

export const Check: React.FC<{ size?: number; color?: string; on?: number }> = ({ size = 34, color = C.ok, on = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="11" fill={color} opacity={on} />
    <path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
      strokeDasharray="16" strokeDashoffset={16 * (1 - on)} />
  </svg>
);

/** Guía para revisar: marca en rojo las zonas que tapan las apps. */
export const GuiaZonaSegura: React.FC = () => {
  const r = 'rgba(215,38,61,.35)';
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: SAFE.y, background: r }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: SAFE.y + SAFE.h, bottom: 0, background: r }} />
      <div style={{ position: 'absolute', left: SAFE.x + SAFE.w, right: 0, top: SAFE.y, height: SAFE.h, background: r }} />
      <div style={{ position: 'absolute', left: 0, width: SAFE.x, top: SAFE.y, height: SAFE.h, background: r }} />
    </div>
  );
};
