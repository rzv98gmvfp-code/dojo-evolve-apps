// Propuesta de anuncio "marketero" para Ratio (reel 1080x1920, ~22 s).
// Estructura: gancho → dolor → giro → producto → 3 beneficios → cierre con logo.
// Todo el contenido vive dentro de la zona segura (x 80-880, y 250-1420).
import React from 'react';
import { AbsoluteFill, Img, Series, interpolate, random, staticFile } from 'remotion';
import { C, SAFE, SANS, SERIF, cargarFuentes } from '../marca';
import { Avatar, Badge, Check, clamp, useT } from '../ui';

cargarFuentes();

export const ESCENAS_MKT = [
  { id: 'gancho', s: 2.2 },
  { id: 'dolor', s: 3.6 },
  { id: 'giro', s: 2.8 },
  { id: 'producto', s: 4.0 },
  { id: 'b1', s: 2.0 },
  { id: 'b2', s: 2.0 },
  { id: 'b3', s: 2.0 },
  { id: 'cierre', s: 4.0 },
];

const Caja: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: 'absolute', left: SAFE.x, top: SAFE.y, width: SAFE.w, height: SAFE.h, ...style }}>{children}</div>
);

/** Torii (logo de Dojo, sin texto) + "Ratio", siempre dentro de la zona segura */
const Firma: React.FC<{ claro?: boolean }> = ({ claro }) => (
  <div style={{ position: 'absolute', left: SAFE.x, top: SAFE.y, display: 'flex', alignItems: 'center', gap: 14 }}>
    <Img src={staticFile(claro ? 'img/torii-color.png' : 'img/torii-blanco.png')} style={{ width: 70, height: 70 }} />
    <div style={{ fontFamily: SERIF, fontSize: 52, color: claro ? C.navy : '#fff' }}>Ratio</div>
  </div>
);

/** Texto grande con entrada por palabra y "golpe" de escala */
const Golpe: React.FC<{ lineas: { t: string; c?: string; i?: boolean }[]; size: number; top: number; delay?: number; color?: string; centro?: boolean }> = ({ lineas, size, top, delay = 0, color = '#fff', centro }) => {
  const { pop } = useT();
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top, fontFamily: SERIF, fontSize: size, lineHeight: 1.02, color, textAlign: centro ? 'center' : 'left' }}>
      {lineas.map((l, i) => {
        const k = pop(delay + i * 0.14, 12);
        return (
          <div key={i} style={{ opacity: Math.min(1, k * 1.4), scale: `${0.7 + 0.3 * k}`, transformOrigin: centro ? 'center' : 'left center', color: l.c || color, fontStyle: l.i ? 'italic' : 'normal' }}>{l.t}</div>
        );
      })}
    </div>
  );
};

/* 1. GANCHO — fondo naranja, pregunta que detiene el scroll */
const Gancho: React.FC = () => {
  const { s, ease } = useT();
  const tacha = ease(1.3, 1.7);
  return (
    <AbsoluteFill style={{ background: C.orange }}>
      <Caja>
        <div style={{ position: 'absolute', top: 60, fontSize: 40, fontWeight: 800, color: C.navy, letterSpacing: 3, opacity: ease(0, 0.3) }}>LUNES, 9:00 A.M.</div>
        <Golpe size={128} top={170} color="#fff" lineas={[{ t: '¿Otra' }, { t: 'junta', c: C.navy }, { t: 'para saber' }, { t: 'cómo vamos?' }]} />
        <div style={{ position: 'absolute', left: 0, top: 170 + 131 + 62, height: 14, width: 330 * tacha, background: C.navy, rotate: '-4deg', borderRadius: 8 }} />
        <div style={{ position: 'absolute', right: 0, bottom: 40, fontSize: 120, rotate: `${Math.sin(s * 6) * 6}deg`, opacity: ease(1.5, 1.8) }}>😩</div>
      </Caja>
    </AbsoluteFill>
  );
};

/* 2. DOLOR — inundación de mensajes */
const MENSAJES = ['¿Quién tiene el presupuesto?', '¿Ya quedó la landing?', '¿Para cuándo era?', '¿Alguien vio mi correo?', '¿Eso no lo hacía Luis?', '¿Cómo vamos con el curso?', '¿Me pasan el avance?'];
const Dolor: React.FC = () => {
  const { s, ease, fps } = useT();
  const n = Math.round(interpolate(s, [0.2, 3.2], [3, 47], clamp));
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Caja>
        {MENSAJES.map((m, i) => {
          const t0 = 0.15 + i * 0.32;
          const k = ease(t0, t0 + 0.25);
          const der = i % 2 === 1;
          const sube = Math.max(0, s - t0) * 30;
          return (
            <div key={i} style={{
              position: 'absolute', top: 60 + i * 124 - Math.min(sube, 40) * 0.6, [der ? 'right' : 'left']: 10 + random(`m${i}`) * 50,
              background: der ? '#DCF8C6' : '#fff', color: C.text, padding: '24px 30px', borderRadius: 30,
              fontSize: 34, fontWeight: 600, maxWidth: 660, opacity: k, scale: `${0.8 + 0.2 * k}`,
              boxShadow: '0 10px 30px rgba(0,0,0,.35)', display: 'flex', alignItems: 'center', gap: 16,
            }}>
              <Avatar ini={['AM', 'JG', 'LR', 'SC', 'DP', 'AM', 'JG'][i]} color={[C.blue, C.orange, C.ok, '#8B5CF6', C.bad, C.blue, C.orange][i]} size={52} />{m}
            </div>
          );
        })}
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 20, textAlign: 'center', fontFamily: SERIF, fontSize: 130, color: C.orange,
          textShadow: '0 8px 30px rgba(0,0,0,.6)', scale: `${1 + (Math.floor(s * fps) % 6 === 0 ? 0.04 : 0)}`,
        }}>+{n} mensajes</div>
      </Caja>
    </AbsoluteFill>
  );
};

/* 3. GIRO — fondo crema, la frase que cambia el chip */
const Giro: React.FC = () => {
  const { ease } = useT();
  return (
    <AbsoluteFill style={{ background: C.cream }}>
      <Firma claro />
      <Caja>
        <Golpe size={110} top={200} color={C.navy} lineas={[{ t: 'Tu equipo no' }, { t: 'necesita más' }, { t: 'juntas.' }]} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 620, opacity: ease(1.1, 1.4) }}>
          <Golpe size={124} top={0} delay={1.1} color={C.orange} lineas={[{ t: 'Necesita', i: true }, { t: 'ver el trabajo.', i: true }]} />
        </div>
      </Caja>
    </AbsoluteFill>
  );
};

/* 4. PRODUCTO — Ratio en un celular, una tarea llega a Hecho */
const Celular: React.FC<{ children: React.ReactNode; k: number }> = ({ children, k }) => (
  <div style={{
    position: 'absolute', left: SAFE.x + (SAFE.w - 520) / 2, top: SAFE.y + 210, width: 520, height: 950, borderRadius: 70,
    background: '#0A0F1A', padding: 18, boxSizing: 'border-box', boxShadow: `0 40px 100px rgba(0,0,0,.55), 0 0 0 3px ${C.navy3}`,
    translate: `0px ${(1 - k) * 300}px`, rotate: `${(1 - k) * 8}deg`,
  }}>
    <div style={{ width: '100%', height: '100%', borderRadius: 54, background: C.cream, overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 14, left: '50%', marginLeft: -60, width: 120, height: 32, borderRadius: 20, background: '#0A0F1A', zIndex: 5 }} />
      {children}
    </div>
  </div>
);

const TARJ = [
  { t: 'Landing de inscripción', b: ['Vence hoy', 'bad'] as const, av: ['JG', C.orange] as const },
  { t: 'Preparar presupuesto', b: ['Vence mañana', 'warn'] as const, av: ['AM', C.blue] as const },
  { t: 'Agendar retrospectiva', av: ['LR', C.ok] as const },
];
const Producto: React.FC = () => {
  const { s, ease, pop } = useT();
  const k = pop(0.05, 15);
  const swipe = ease(1.6, 2.3);
  const hecho = ease(2.2, 2.6);
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Firma />
      <Caja>
        <div style={{ position: 'absolute', top: 100, left: 0, right: 0, textAlign: 'center', fontFamily: SERIF, fontSize: 84, color: '#fff', opacity: ease(0, 0.3) }}>
          Así se ve con <span style={{ color: C.orange }}>Ratio</span>
        </div>
      </Caja>
      <Celular k={k}>
        <div style={{ padding: '70px 26px 0', fontFamily: SANS }}>
          <div style={{ fontFamily: SERIF, fontSize: 44, color: C.navy }}>Lanzamiento Q1</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
            {['Por hacer', 'En curso', 'Hecho'].map((c, i) => (
              <div key={i} style={{ fontSize: 22, fontWeight: 800, padding: '10px 16px', borderRadius: 99, background: i === 1 ? C.orange : '#EEE9E4', color: i === 1 ? '#fff' : C.text }}>{c}</div>
            ))}
          </div>
          <div style={{ position: 'relative', marginTop: 24 }}>
            {TARJ.map((t, i) => {
              const mueve = i === 0;
              const y = i * 150 - (i > 0 ? swipe * 150 : 0);
              return (
                <div key={i} style={{
                  position: 'absolute', left: 0, right: 0, top: y, height: 132, background: '#fff', borderRadius: 20, padding: 20, boxSizing: 'border-box',
                  border: `1px solid ${C.line}`, boxShadow: mueve && swipe > 0 ? `0 20px 40px rgba(11,22,40,.25)` : '0 2px 6px rgba(11,22,40,.06)',
                  translate: mueve ? `${swipe * 560}px ${-Math.sin(Math.PI * swipe) * 20}px` : undefined, rotate: mueve ? `${swipe * 10}deg` : undefined,
                  opacity: pop(0.4 + i * 0.12),
                }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: C.text }}>{t.t}</div>
                  <div style={{ display: 'flex', alignItems: 'center', marginTop: 16, gap: 10 }}>
                    {t.b ? <Badge texto={t.b[0]} tono={t.b[1]} size={20} /> : null}
                    <Avatar ini={t.av[0]} color={t.av[1]} size={44} style={{ marginLeft: 'auto' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ position: 'absolute', left: 26, right: 26, bottom: 40, background: C.okSoft, borderRadius: 22, padding: 20, display: 'flex', alignItems: 'center', gap: 16, opacity: hecho, scale: `${0.8 + 0.2 * hecho}` }}>
          <Check size={52} on={hecho} />
          <div style={{ fontSize: 26, fontWeight: 800, color: C.ok }}>Landing de inscripción<br /><span style={{ fontWeight: 600 }}>movida a Hecho</span></div>
        </div>
      </Celular>
      <div style={{ display: 'none' }}>{s}</div>
    </AbsoluteFill>
  );
};

/* 5. BENEFICIOS — tres golpes rápidos */
const Beneficio: React.FC<{ n: string; lineas: { t: string; c?: string; i?: boolean }[]; fondo: string; texto: string; visual: React.ReactNode }> = ({ n, lineas, fondo, texto, visual }) => {
  const { ease } = useT();
  return (
    <AbsoluteFill style={{ background: fondo }}>
      <Firma claro={fondo === C.cream} />
      <Caja>
        <div style={{ position: 'absolute', top: 120, fontFamily: SERIF, fontSize: 64, color: C.orange, opacity: ease(0, 0.2) }}>{n}</div>
        <Golpe size={112} top={200} color={texto} lineas={lineas} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 620, opacity: ease(0.35, 0.65), translate: `0px ${ease(0.35, 0.8, 60, 0)}px` }}>{visual}</div>
      </Caja>
    </AbsoluteFill>
  );
};

const B1: React.FC = () => (
  <Beneficio n="01" fondo={C.navy} texto="#fff" lineas={[{ t: 'Cada quien' }, { t: 'sabe qué', c: C.orange }, { t: 'sigue.', c: C.orange }]}
    visual={
      <div style={{ background: C.cream, borderRadius: 28, padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><Avatar ini="LR" color={C.ok} size={60} /><div style={{ fontFamily: SERIF, fontSize: 50, color: C.navy }}>Mis tareas</div></div>
        {['Landing de inscripción', 'Preparar presupuesto', 'Revisar temario'].map((t, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 16, padding: '20px 22px', marginTop: 14, fontSize: 32, fontWeight: 700, color: C.text, border: `1px solid ${C.line}` }}>{t}</div>
        ))}
      </div>
    } />
);

const B2: React.FC = () => {
  const { ease } = useT();
  const a = ease(0.5, 1.6, 0, 0.86);
  return (
    <Beneficio n="02" fondo={C.cream} texto={C.navy} lineas={[{ t: 'El avance,' }, { t: 'a la vista.', c: C.orange, i: true }]}
      visual={
        <div style={{ background: '#fff', borderRadius: 28, padding: 34, boxShadow: '0 20px 50px rgba(11,22,40,.12)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 34, fontWeight: 800, color: C.text }}>Lanzamiento Q1</div>
            <div style={{ fontFamily: SERIF, fontSize: 110, color: C.ok, lineHeight: 1 }}>{Math.round(a * 100)}%</div>
          </div>
          <div style={{ height: 26, background: C.line, borderRadius: 99, marginTop: 20, overflow: 'hidden' }}>
            <div style={{ width: `${a * 100}%`, height: '100%', background: C.ok, borderRadius: 99 }} />
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <Badge texto="12 hechas" tono="ok" size={26} /><Badge texto="2 en curso" tono="orange" size={26} />
          </div>
        </div>
      } />
  );
};

const B3: React.FC = () => {
  const { pop } = useT();
  const k = pop(0.45, 9);
  return (
    <Beneficio n="03" fondo={C.navy} texto="#fff" lineas={[{ t: 'Lo importante,' }, { t: 'terminado.', c: C.orange, i: true }]}
      visual={
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: 420, height: 420, borderRadius: '50%', border: `14px solid ${C.ok}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            color: C.ok, fontWeight: 800, fontSize: 64, letterSpacing: 4, scale: `${0.4 + 0.6 * k}`, rotate: `${(1 - k) * -30 - 8}deg`, opacity: Math.min(1, k * 2), background: '#0B1628',
          }}>
            <Check size={150} on={k} />
            <div style={{ marginTop: 10 }}>HECHO</div>
          </div>
        </div>
      } />
  );
};

/* 6. CIERRE — logo del torii, marca y llamada a la acción */
const Cierre: React.FC = () => {
  const { s, ease, pop } = useT();
  const k = pop(0.05, 12);
  const b = pop(0.7, 10);
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <div style={{ position: 'absolute', left: -300, top: 200, width: 1700, height: 1700, borderRadius: '50%', background: `radial-gradient(circle, ${C.orange}40 0%, transparent 60%)` }} />
      <Caja style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26 }}>
        <Img src={staticFile('img/torii-blanco.png')} style={{ width: 260, height: 260, scale: `${k}`, opacity: k }} />
        <div style={{ fontFamily: SERIF, fontSize: 170, color: '#fff', lineHeight: 0.9, opacity: ease(0.2, 0.5) }}>Ratio</div>
        <div style={{ fontSize: 40, fontWeight: 600, color: C.sand, opacity: ease(0.35, 0.65) }}>Tableros Kanban por Dojo Evolve</div>
        <div style={{
          marginTop: 40, background: C.orange, color: '#fff', fontWeight: 800, fontSize: 54, padding: '30px 50px', borderRadius: 999,
          scale: `${b * (1 + Math.max(0, Math.sin((s - 1.4) * 5)) * 0.04)}`, boxShadow: `0 18px 50px ${C.orange}77`,
        }}>ratio.dojoevolve.com</div>
        <div style={{ fontSize: 38, fontWeight: 700, color: '#fff', opacity: ease(1.0, 1.3) }}>Pruébalo hoy, sin registro</div>
      </Caja>
    </AbsoluteFill>
  );
};

const COMP: Record<string, React.FC> = { gancho: Gancho, dolor: Dolor, giro: Giro, producto: Producto, b1: B1, b2: B2, b3: B3, cierre: Cierre };

export const duracionMkt = () => ESCENAS_MKT.reduce((a, e) => a + Math.round(e.s * 30), 0);

export const RatioMarketing: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: SANS, background: C.navy }}>
    <Series>
      {ESCENAS_MKT.map((e) => {
        const Comp = COMP[e.id];
        return <Series.Sequence key={e.id} durationInFrames={Math.round(e.s * 30)}><Comp /></Series.Sequence>;
      })}
    </Series>
  </AbsoluteFill>
);
