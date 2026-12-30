// Propuesta 3: anuncio de Ratio con la identidad original de Dojo Evolve.
// Paleta Dojo: naranja #F57400, naranja logo #D9581C, naranja medio #EF8420, suave #FDEBDD,
// carbón #1E1E1E, negro #111111, texto #404040, gris #F4F4F4, apoyo #2A9D8F.
// Títulos Poppins ExtraBold en mayúsculas; cuerpo Montserrat. Logo: solo el torii.
// Todo el contenido vive en la zona segura (x 80-880, y 250-1420).
import React from 'react';
import { AbsoluteFill, Img, Sequence, Series, interpolate, random, staticFile } from 'remotion';
import { loadFont } from '@remotion/fonts';
import { Audio } from '@remotion/media';
import DUR from '../duraciones.json';
import { SAFE } from '../marca';
import { Avatar, Check, clamp, useT } from '../ui';

const D = {
  naranja: '#F57400', logo: '#D9581C', medio: '#EF8420', suave: '#FDEBDD',
  carbon: '#1E1E1E', negro: '#111111', texto: '#404040', gris: '#F4F4F4', apoyo: '#2A9D8F', linea: '#E2E2E2',
};
const TIT = "'Poppins', 'Montserrat', sans-serif";
const TXT = "'Montserrat', 'Inter', sans-serif";

let ok = false;
const fuentes = () => {
  if (ok) return;
  ok = true;
  const f = (family: string, file: string, weight: string) => loadFont({ family, url: staticFile(`fonts/${file}`), weight });
  f('Poppins', 'poppins-latin-700-normal.woff2', '700');
  f('Poppins', 'poppins-latin-800-normal.woff2', '800');
  f('Montserrat', 'montserrat-latin-500-normal.woff2', '500');
  f('Montserrat', 'montserrat-latin-700-normal.woff2', '700');
};
fuentes();

// Duración mínima de diseño; si la voz es más larga, la escena se alarga para que respire.
const BASE = [
  { id: 'gancho', s: 2.6 },
  { id: 'dolor', s: 3.8 },
  { id: 'giro', s: 2.4 },
  { id: 'producto', s: 4.0 },
  { id: 'b1', s: 2.0 },
  { id: 'b2', s: 2.0 },
  { id: 'b3', s: 2.0 },
  { id: 'cierre', s: 4.0 },
];
const VOZ: number[] = (DUR as Record<string, number[]>).RatioDojo;
export const ESCENAS_DOJO = BASE.map((e, i) => ({ ...e, s: Math.max(e.s, VOZ[i] + 0.45) + (i === BASE.length - 1 ? 1.2 : 0) }));

const Caja: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: 'absolute', left: SAFE.x, top: SAFE.y, width: SAFE.w, height: SAFE.h, ...style }}>{children}</div>
);

/** Torii de Dojo + "RATIO", arriba a la izquierda de la zona segura */
const Firma: React.FC<{ oscuro?: boolean; chapa?: boolean }> = ({ oscuro, chapa }) => (
  <div style={{ position: 'absolute', left: SAFE.x, top: SAFE.y, display: 'flex', alignItems: 'center', gap: 14 }}>
    {chapa ? (
      // Sobre naranja el logo se pierde: va en una chapa blanca
      <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Img src={staticFile('img/dojo-logo.png')} style={{ width: 58, height: 58 }} />
      </div>
    ) : (
      <Img src={staticFile(oscuro ? 'img/dojo-logo-claro.png' : 'img/dojo-logo.png')} style={{ width: 64, height: 64 }} />
    )}
    <div style={{ fontFamily: TIT, fontWeight: 800, fontSize: 40, letterSpacing: 2, color: oscuro ? '#fff' : D.negro }}>RATIO</div>
  </div>
);

type Linea = { t: string; c?: string };
/** Titular en mayúsculas que entra línea por línea */
const Titular: React.FC<{ lineas: Linea[]; size: number; top: number; delay?: number; color?: string; centro?: boolean }> = ({ lineas, size, top, delay = 0, color = '#fff', centro }) => {
  const { pop } = useT();
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, fontFamily: TIT, fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: -1, color, textAlign: centro ? 'center' : 'left', textTransform: 'uppercase' }}>
      {lineas.map((l, i) => {
        const k = pop(delay + i * 0.12, 13);
        return (
          <div key={i} style={{ opacity: Math.min(1, k * 1.5), translate: `0px ${(1 - k) * 50}px`, color: l.c || color }}>{l.t}</div>
        );
      })}
    </div>
  );
};

/** Arcos naranjas que evocan el círculo del logo */
const Arcos: React.FC<{ x: number; y: number; r: number; op?: number }> = ({ x, y, r, op = 1 }) => {
  const { s } = useT();
  return (
    <svg style={{ position: 'absolute', left: x - r, top: y - r, opacity: op }} width={r * 2} height={r * 2} viewBox="-100 -100 200 200">
      <g transform={`rotate(${s * 12})`}>
        <circle r="92" fill="none" stroke={D.naranja} strokeWidth="6" strokeDasharray="420 158" strokeLinecap="round" />
        <circle r="74" fill="none" stroke={D.logo} strokeWidth="3" strokeDasharray="200 265" strokeLinecap="round" transform="rotate(140)" />
      </g>
    </svg>
  );
};

/* 1. GANCHO — naranja Dojo total */
const Gancho: React.FC = () => {
  const { ease } = useT();
  return (
    <AbsoluteFill style={{ background: D.naranja }}>
      <Caja>
        <Titular size={118} top={150} color="#fff" lineas={[{ t: 'Tu equipo' }, { t: 'trabaja' }, { t: 'mucho.' }]} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 560, opacity: ease(1.0, 1.25) }}>
          <Titular size={150} top={0} delay={1.0} color={D.negro} lineas={[{ t: '¿Pero' }, { t: 'en qué?' }]} />
        </div>
      </Caja>
    </AbsoluteFill>
  );
};

/* 2. DOLOR — las tareas viven en 5 lugares distintos */
const LUGARES = [
  { i: '💬', n: 'WhatsApp', t: '"¿Quién hace la landing?"' },
  { i: '✉️', n: 'Correo', t: 'RE: RE: RE: presupuesto' },
  { i: '📊', n: 'Excel', t: 'pendientes_v7_FINAL.xlsx' },
  { i: '📒', n: 'Libreta', t: 'Llamar a proveedor (¿?)' },
  { i: '🧠', n: 'Tu memoria', t: '"Creo que era para el viernes"' },
];
const Dolor: React.FC = () => {
  const { ease, pop } = useT();
  return (
    <AbsoluteFill style={{ background: D.carbon }}>
      <Caja>
        <div style={{ position: 'absolute', top: 40, fontFamily: TXT, fontWeight: 700, fontSize: 34, letterSpacing: 4, color: D.medio, opacity: ease(0, 0.3) }}>LAS TAREAS VIVEN EN…</div>
        {LUGARES.map((l, i) => {
          const k = pop(0.3 + i * 0.72, 12);
          const rot = (random(`r${i}`) - 0.5) * 6;
          return (
            <div key={i} style={{
              position: 'absolute', top: 120 + i * 140, left: i % 2 ? 90 : 0, width: 700, height: 118, boxSizing: 'border-box',
              background: '#fff', borderRadius: 22, padding: '0 28px', display: 'flex', alignItems: 'center', gap: 22,
              rotate: `${rot}deg`, opacity: Math.min(1, k * 1.5), scale: `${0.6 + 0.4 * k}`, boxShadow: '0 14px 30px rgba(0,0,0,.4)',
            }}>
              <div style={{ fontSize: 56 }}>{l.i}</div>
              <div>
                <div style={{ fontFamily: TIT, fontWeight: 800, fontSize: 32, color: D.negro, textTransform: 'uppercase' }}>{l.n}</div>
                <div style={{ fontFamily: TXT, fontWeight: 500, fontSize: 28, color: D.texto }}>{l.t}</div>
              </div>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 860, opacity: ease(4.1, 4.4) }}>
          <Titular size={104} top={0} delay={4.1} color="#fff" lineas={[{ t: '5 lugares.' }, { t: '0 claridad.', c: D.naranja }]} />
        </div>
      </Caja>
    </AbsoluteFill>
  );
};

/* 3. GIRO — gris claro, todo se junta en un solo lugar */
const Giro: React.FC = () => {
  const { ease } = useT();
  const junta = ease(0.9, 1.6);
  return (
    <AbsoluteFill style={{ background: D.gris }}>
      <Firma />
      <Caja>
        <Titular size={112} top={140} color={D.negro} lineas={[{ t: 'Ponlo todo' }, { t: 'en un solo' }, { t: 'lugar.', c: D.naranja }]} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 620, height: 420 }}>
          {LUGARES.map((l, i) => {
            const a = (i / LUGARES.length) * Math.PI * 2;
            const x = 400 + Math.cos(a) * 300 * (1 - junta) - 50;
            const y = 210 + Math.sin(a) * 170 * (1 - junta) - 50;
            return <div key={i} style={{ position: 'absolute', left: x, top: y, width: 100, height: 100, fontSize: 70, textAlign: 'center', opacity: 1 - junta }}>{l.i}</div>;
          })}
          <div style={{
            position: 'absolute', left: 400 - 150, top: 210 - 150, width: 300, height: 300, borderRadius: 60, background: D.carbon,
            display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${junta}`, boxShadow: `0 24px 60px ${D.naranja}55`,
          }}>
            <Img src={staticFile('img/dojo-logo-claro.png')} style={{ width: 190, height: 190 }} />
          </div>
        </div>
      </Caja>
    </AbsoluteFill>
  );
};

/* 4. PRODUCTO — Ratio en un celular */
const TARJ = [
  { t: 'Landing de inscripción', b: 'VENCE HOY', bc: D.logo, av: ['JG', D.naranja] },
  { t: 'Preparar presupuesto', b: 'VENCE MAÑANA', bc: D.medio, av: ['AM', D.carbon] },
  { t: 'Llamar a proveedor', b: 'ESTA SEMANA', bc: D.apoyo, av: ['LR', D.apoyo] },
];
const Producto: React.FC = () => {
  const { ease, pop } = useT();
  const k = pop(0.05, 15);
  const swipe = ease(1.6, 2.3);
  const hecho = ease(2.2, 2.6);
  return (
    <AbsoluteFill style={{ background: D.gris }}>
      <Arcos x={880} y={1050} r={330} op={0.5} />
      <Firma />
      <Caja>
        <div style={{ position: 'absolute', top: 100, left: 0, right: 0, opacity: ease(0, 0.3) }}>
          <Titular size={74} top={0} centro color={D.negro} lineas={[{ t: 'Así se ve con ' }]} />
          <Titular size={74} top={78} centro delay={0.1} color={D.naranja} lineas={[{ t: 'Ratio' }]} />
        </div>
      </Caja>
      <div style={{
        position: 'absolute', left: SAFE.x + (SAFE.w - 470) / 2, top: SAFE.y + 290, width: 470, height: 830, borderRadius: 62,
        background: D.negro, padding: 16, boxSizing: 'border-box', boxShadow: '0 40px 90px rgba(0,0,0,.35)',
        translate: `0px ${(1 - k) * 300}px`, rotate: `${(1 - k) * 8}deg`,
      }}>
        <div style={{ width: '100%', height: '100%', borderRadius: 52, background: '#fff', overflow: 'hidden', position: 'relative', fontFamily: TXT }}>
          <div style={{ position: 'absolute', top: 14, left: '50%', marginLeft: -56, width: 112, height: 30, borderRadius: 20, background: D.negro }} />
          <div style={{ padding: '66px 24px 0' }}>
            <div style={{ fontFamily: TIT, fontWeight: 800, fontSize: 36, color: D.negro, textTransform: 'uppercase' }}>Lanzamiento Q1</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              {['Por hacer', 'En curso', 'Hecho'].map((c, i) => (
                <div key={i} style={{ fontSize: 21, fontWeight: 700, padding: '9px 14px', borderRadius: 99, background: i === 1 ? D.naranja : D.gris, color: i === 1 ? '#fff' : D.texto }}>{c}</div>
              ))}
            </div>
            <div style={{ position: 'relative', marginTop: 22 }}>
              {TARJ.map((t, i) => {
                const mueve = i === 0;
                const y = i * 146 - (i > 0 ? swipe * 146 : 0);
                return (
                  <div key={i} style={{
                    position: 'absolute', left: 0, right: 0, top: y, height: 128, background: '#fff', borderRadius: 18, padding: 18, boxSizing: 'border-box',
                    border: `2px solid ${D.linea}`, borderLeft: `8px solid ${t.bc}`,
                    boxShadow: mueve && swipe > 0 ? '0 20px 40px rgba(0,0,0,.2)' : 'none',
                    translate: mueve ? `${swipe * 560}px ${-Math.sin(Math.PI * swipe) * 20}px` : undefined, rotate: mueve ? `${swipe * 10}deg` : undefined,
                    opacity: pop(0.4 + i * 0.12),
                  }}>
                    <div style={{ fontSize: 25, fontWeight: 700, color: D.negro }}>{t.t}</div>
                    <div style={{ display: 'flex', alignItems: 'center', marginTop: 14 }}>
                      <span style={{ fontSize: 18, fontWeight: 700, color: t.bc, letterSpacing: 1 }}>{t.b}</span>
                      <Avatar ini={t.av[0]} color={t.av[1]} size={42} style={{ marginLeft: 'auto' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ position: 'absolute', left: 24, right: 24, bottom: 36, background: D.suave, borderRadius: 20, padding: 18, display: 'flex', alignItems: 'center', gap: 14, opacity: hecho, scale: `${0.8 + 0.2 * hecho}` }}>
            <Check size={50} on={hecho} color={D.apoyo} />
            <div style={{ fontSize: 24, fontWeight: 700, color: D.negro }}>Landing de inscripción<br /><span style={{ color: D.logo }}>movida a Hecho</span></div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 5-7. BENEFICIOS */
const Beneficio: React.FC<{ n: string; lineas: Linea[]; fondo: string; texto: string; numero: string; oscuro?: boolean; visual: React.ReactNode }> = ({ n, lineas, fondo, texto, numero, oscuro, visual }) => {
  const { ease } = useT();
  return (
    <AbsoluteFill style={{ background: fondo }}>
      <Firma oscuro={oscuro} chapa={fondo === D.naranja} />
      <Caja>
        <div style={{ position: 'absolute', top: 110, fontFamily: TIT, fontWeight: 800, fontSize: 60, color: numero, opacity: ease(0, 0.2) }}>{n}</div>
        <Titular size={104} top={190} color={texto} lineas={lineas} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 640, opacity: ease(0.35, 0.65), translate: `0px ${ease(0.35, 0.8, 60, 0)}px` }}>{visual}</div>
      </Caja>
    </AbsoluteFill>
  );
};

const B1: React.FC = () => (
  <Beneficio n="01" fondo={D.carbon} texto="#fff" numero={D.naranja} oscuro lineas={[{ t: 'Cada quien' }, { t: 'sabe qué', c: D.naranja }, { t: 'sigue.', c: D.naranja }]}
    visual={
      <div style={{ background: '#fff', borderRadius: 26, padding: 28, fontFamily: TXT }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Avatar ini="LR" color={D.apoyo} size={58} /><div style={{ fontFamily: TIT, fontWeight: 800, fontSize: 40, color: D.negro }}>MIS TAREAS</div></div>
        {['Landing de inscripción', 'Preparar presupuesto', 'Llamar a proveedor'].map((t, i) => (
          <div key={i} style={{ background: D.gris, borderRadius: 14, padding: '18px 22px', marginTop: 12, fontSize: 30, fontWeight: 700, color: D.negro }}>{t}</div>
        ))}
      </div>
    } />
);

const B2: React.FC = () => {
  const { ease } = useT();
  const a = ease(0.5, 1.6, 0, 0.86);
  return (
    <Beneficio n="02" fondo={D.naranja} texto="#fff" numero={D.negro} oscuro lineas={[{ t: 'El avance,' }, { t: 'a la vista.', c: D.negro }]}
      visual={
        <div style={{ background: '#fff', borderRadius: 26, padding: 32, fontFamily: TXT, boxShadow: '0 20px 50px rgba(0,0,0,.18)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: D.negro }}>Lanzamiento Q1</div>
            <div style={{ fontFamily: TIT, fontWeight: 800, fontSize: 104, color: D.naranja, lineHeight: 1 }}>{Math.round(a * 100)}%</div>
          </div>
          <div style={{ height: 26, background: D.gris, borderRadius: 99, marginTop: 18, overflow: 'hidden' }}>
            <div style={{ width: `${a * 100}%`, height: '100%', background: D.naranja, borderRadius: 99 }} />
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 22, fontSize: 28, fontWeight: 700 }}>
            <span style={{ color: D.apoyo }}>● 12 hechas</span><span style={{ color: D.logo }}>● 2 en curso</span>
          </div>
        </div>
      } />
  );
};

const B3: React.FC = () => {
  const { pop } = useT();
  const k = pop(0.45, 9);
  return (
    <Beneficio n="03" fondo={D.gris} texto={D.negro} numero={D.naranja} lineas={[{ t: 'Lo importante,' }, { t: 'terminado.', c: D.naranja }]}
      visual={
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 400, height: 400, borderRadius: '50%', border: `14px solid ${D.naranja}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            fontFamily: TIT, fontWeight: 800, fontSize: 60, letterSpacing: 4, color: D.naranja, background: '#fff',
            scale: `${0.4 + 0.6 * k}`, rotate: `${(1 - k) * -30 - 8}deg`, opacity: Math.min(1, k * 2),
          }}>
            <Check size={140} on={k} color={D.naranja} />
            <div style={{ marginTop: 6 }}>HECHO</div>
          </div>
        </div>
      } />
  );
};

/* 8. CIERRE — torii de Dojo, marca y llamada a la acción */
const Cierre: React.FC = () => {
  const { s, ease, pop } = useT();
  const k = pop(0.05, 12);
  const b = pop(0.7, 10);
  return (
    <AbsoluteFill style={{ background: D.carbon }}>
      <Caja style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 170, boxSizing: 'border-box' }}>
        <Img src={staticFile('img/dojo-logo-claro.png')} style={{ width: 330, height: 330, scale: `${k}`, opacity: k, rotate: `${(1 - k) * -90}deg` }} />
        <div style={{ fontFamily: TIT, fontWeight: 800, fontSize: 150, letterSpacing: 6, color: '#fff', lineHeight: 1, marginTop: 40, opacity: ease(0.2, 0.5) }}>RATIO</div>
        <div style={{ fontFamily: TXT, fontWeight: 700, fontSize: 32, letterSpacing: 3, color: '#BDBDBD', marginTop: 14, opacity: ease(0.35, 0.65) }}>TABLEROS KANBAN · DOJO EVOLVE</div>
        <div style={{
          marginTop: 70, background: D.naranja, color: '#fff', fontFamily: TIT, fontWeight: 800, fontSize: 50, padding: '28px 48px', borderRadius: 999,
          scale: `${b * (1 + Math.max(0, Math.sin((s - 1.4) * 5)) * 0.04)}`, boxShadow: `0 18px 50px ${D.naranja}66`,
        }}>ratio.dojoevolve.com</div>
        <div style={{ fontFamily: TXT, fontWeight: 700, fontSize: 36, color: '#fff', marginTop: 34, opacity: interpolate(s, [1.0, 1.3], [0, 1], clamp) }}>Pruébalo hoy, sin registro</div>
      </Caja>
    </AbsoluteFill>
  );
};

const COMP: Record<string, React.FC> = { gancho: Gancho, dolor: Dolor, giro: Giro, producto: Producto, b1: B1, b2: B2, b3: B3, cierre: Cierre };

export const duracionDojo = () => ESCENAS_DOJO.reduce((a, e) => a + Math.round(e.s * 30), 0);

export const RatioDojo: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: TXT, background: D.carbon }}>
    <Series>
      {ESCENAS_DOJO.map((e, i) => {
        const Comp = COMP[e.id];
        return (
          <Series.Sequence key={e.id} durationInFrames={Math.round(e.s * 30)}>
            <Comp />
            <Sequence from={i === 0 ? 0 : 3}><Audio src={staticFile(`audio/RatioDojo-${i}.mp3`)} /></Sequence>
          </Series.Sequence>
        );
      })}
    </Series>
  </AbsoluteFill>
);
