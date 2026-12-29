import React from 'react';
import { Img, interpolate, random, staticFile } from 'remotion';
import { C, SANS, SERIF } from './marca';
import { Estado, INICIAL, Tablero } from './tablero';
import { Avatar, Badge, Check, clamp, Titular, useT } from './ui';

type P = { texto: string; dur: number };

/* ---------- Gancho: notas sueltas que se ordenan ---------- */
const NOTAS = ['Presupuesto', 'Retro', '¿Quién lo tiene?', 'Urgente', 'Landing', 'Correo pendiente', 'Temario', 'Kickoff'];
export const Gancho: React.FC<P> = ({ texto }) => {
  const { s, ease } = useT();
  return (
    <>
      {NOTAS.map((n, i) => {
        const x = 60 + (i % 2) * 430 + random(`x${i}`) * 140, y = 760 + Math.floor(i / 2) * 150 + random(`y${i}`) * 60;
        const r = (random(`r${i}`) - 0.5) * 30;
        const flota = Math.sin(s * 2 + i) * 10;
        const col = [C.orangeSoft, C.warnSoft, C.blueSoft, '#fff'][i % 4];
        return (
          <div key={i} style={{
            position: 'absolute', left: x, top: y + flota, padding: '22px 28px', background: col, borderRadius: 14,
            fontSize: 34, fontWeight: 700, color: C.text, rotate: `${r + Math.sin(s * 1.5 + i) * 3}deg`,
            boxShadow: '0 14px 30px rgba(0,0,0,.3)', opacity: ease(0.1 + i * 0.06, 0.4 + i * 0.06) * 0.9,
            scale: `${ease(0.1 + i * 0.06, 0.5 + i * 0.06, 0.6, 1)}`,
          }}>{n}</div>
        );
      })}
      <Titular texto={texto} size={104} top={330} />
    </>
  );
};

/* ---------- Tablero que aparece ---------- */
export const TableroEscena: React.FC<P> = ({ texto }) => (
  <>
    <Titular texto={texto} />
    <Tablero top={560} />
  </>
);

/* ---------- Tarjetas que avanzan hasta Hecho ---------- */
const S1: Estado = { ...INICIAL, e: [2, 0], f: [2, 1], g: [2, 2] };
const S2: Estado = { ...S1, a: [1, 1], b: [0, 0], c: [0, 1] };
export const Mover: React.FC<P> = ({ texto }) => (
  <>
    <Titular texto={texto} />
    <Tablero top={560} entrada={false} estados={[INICIAL, S1, S2]} tiempos={[0.5, 1.9]} hechoCheck />
  </>
);

/* ---------- Lema ---------- */
export const Lema: React.FC<P> = () => {
  const { ease } = useT();
  return (
    <>
      <Img src={staticFile('img/torii-color.png')} style={{
        position: 'absolute', left: 390, top: 470, width: 300, height: 300, opacity: ease(0, 0.5), scale: `${ease(0, 0.7, 0.7, 1)}`,
      }} />
      <Titular texto="Planea, asigna y *termina* lo importante." size={118} top={830} centro />
    </>
  );
};

/* ---------- Llamada a la acción ---------- */
export const Cta: React.FC<P & { nota?: string }> = ({ texto, nota = 'Sin registro: hasta 2 tableros' }) => {
  const { s, ease, pop } = useT();
  const k = pop(0.1, 13);
  return (
    <>
      <Titular texto={texto} size={96} top={300} centro />
      <div style={{
        position: 'absolute', left: 110, right: 110, top: 560, background: C.cream, borderRadius: 40, padding: '70px 50px 60px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, scale: `${k}`, opacity: k,
        boxShadow: '0 40px 90px rgba(0,0,0,.4)',
      }}>
        <Img src={staticFile('img/torii-color.png')} style={{ width: 200, height: 200 }} />
        <div style={{ fontFamily: SERIF, fontSize: 130, color: C.navy, lineHeight: 0.9 }}>Ratio</div>
        <div style={{ fontSize: 38, color: C.muted, fontWeight: 600 }}>Tableros Kanban de Dojo Evolve</div>
        <div style={{
          marginTop: 24, background: C.orange, color: '#fff', fontWeight: 800, fontSize: 52, padding: '26px 46px', borderRadius: 999,
          scale: `${1 + Math.max(0, Math.sin((s - 0.8) * 5)) * 0.04 * ease(0.8, 1)}`, boxShadow: `0 16px 40px ${C.orange}66`,
        }}>ratio.dojoevolve.com</div>
        <div style={{ fontSize: 32, color: C.text, fontWeight: 600, opacity: ease(0.7, 1.1) }}>{nota}</div>
      </div>
    </>
  );
};

/* ---------- Plantillas ---------- */
const PLANTILLAS = [
  { t: 'Kanban', d: 'Por hacer · En curso · Hecho' },
  { t: 'Scrum', d: 'Para sprints' },
  { t: 'Proyecto', d: 'Para fases y entregables' },
  { t: 'Mi semana', d: 'Para tu día a día' },
];
export const Plantillas: React.FC<P> = ({ texto }) => {
  const { s, pop, ease } = useT();
  const sel = s < 1.2 ? -1 : Math.min(3, Math.floor((s - 1.2) / 0.45)) ;
  const elegida = s > 3.2 ? 0 : sel;
  return (
    <>
      <Titular texto={texto} />
      <div style={{ position: 'absolute', left: 80, right: 80, top: 520, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
        {PLANTILLAS.map((p, i) => {
          const k = pop(0.2 + i * 0.12);
          const on = elegida === i;
          return (
            <div key={i} style={{
              background: on ? C.orange : C.navy2, border: `3px solid ${on ? C.orange : C.navy3}`, borderRadius: 26, padding: '34px 30px',
              opacity: k, scale: `${k * (on ? 1.04 : 1)}`, color: '#fff',
            }}>
              <div style={{ fontFamily: SERIF, fontSize: 60 }}>{p.t}</div>
              <div style={{ fontSize: 28, color: on ? '#fff' : C.sand, fontWeight: 600, marginTop: 6 }}>{p.d}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: 'absolute', left: 80, right: 80, top: 1000, display: 'flex', gap: 18, opacity: ease(3.2, 3.6), translate: `0px ${ease(3.2, 3.7, 40, 0)}px` }}>
        {['Por hacer', 'En curso', '✓ Hecho'].map((c, i) => (
          <div key={i} style={{ flex: 1, background: C.cream, borderRadius: 22, padding: 20, height: 330 }}>
            <div style={{ fontWeight: 800, fontSize: 28, color: C.text, marginBottom: 16 }}>{c}</div>
            {[0, 1].map((j) => (
              <div key={j} style={{ height: 96, background: '#fff', borderRadius: 14, marginBottom: 14, border: `1px solid ${C.line}`, padding: 16, boxSizing: 'border-box' }}>
                <div style={{ height: 16, width: '80%', background: C.line, borderRadius: 8 }} />
                <div style={{ height: 16, width: '50%', background: C.line, borderRadius: 8, marginTop: 12 }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

/* ---------- Detalle de una tarea ---------- */
const SUB = ['Grabar video de bienvenida', 'Subir el temario', 'Configurar los pagos', 'Enviar invitaciones'];
export const Tarea: React.FC<P> = ({ texto }) => {
  const { ease, pop } = useT();
  const k = pop(0.1);
  const hechas = SUB.map((_, i) => ease(1.0 + i * 0.55, 1.3 + i * 0.55));
  const avance = hechas.reduce((a, b) => a + b, 0) / SUB.length;
  return (
    <>
      <Titular texto={texto} />
      <div style={{
        position: 'absolute', left: 80, right: 80, top: 530, background: '#fff', borderRadius: 32, padding: 46, fontFamily: SANS,
        boxShadow: '0 30px 80px rgba(0,0,0,.35)', opacity: k, scale: `${k}`,
      }}>
        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <Badge texto="Prioridad alta" tono="bad" size={26} />
          <Badge texto="En curso" tono="orange" size={26} />
        </div>
        <div style={{ fontFamily: SERIF, fontSize: 64, color: C.navy, lineHeight: 1.05 }}>Lanzamiento del curso</div>
        <div style={{ display: 'flex', gap: 34, marginTop: 24, fontSize: 30, color: C.muted, fontWeight: 600 }}>
          <span>📅 Inicio: <b style={{ color: C.text }}>12 ene</b></span>
          <span>⏰ Vence: <b style={{ color: C.text }}>16 ene</b></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 34 }}>
          <div style={{ fontWeight: 800, fontSize: 32, color: C.text }}>Subtareas</div>
          <div style={{ flex: 1, height: 14, background: C.line, borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${avance * 100}%`, height: '100%', background: C.ok }} />
          </div>
          <div style={{ fontWeight: 800, fontSize: 30, color: C.text }}>{Math.round(avance * SUB.length)}/{SUB.length}</div>
        </div>
        {SUB.map((t, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 22, fontSize: 34, color: hechas[i] > 0.9 ? C.muted : C.text, fontWeight: 600 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', border: `3px solid ${hechas[i] > 0.1 ? C.ok : C.sand}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {hechas[i] > 0.05 ? <Check size={44} on={hechas[i]} /> : null}
            </div>
            <span style={{ textDecoration: hechas[i] > 0.9 ? 'line-through' : 'none' }}>{t}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 34, paddingTop: 26, borderTop: `2px solid ${C.line}`, fontSize: 28, color: C.muted, fontWeight: 600 }}>
          <Avatar ini="AM" color={C.blue} size={54} /> Responsable: <b style={{ color: C.text }}>Ana M.</b>
          <span style={{ marginLeft: 'auto' }}>💬 3 comentarios</span>
        </div>
      </div>
    </>
  );
};

/* ---------- Equipo y Mis tareas ---------- */
const PERSONAS: [string, string][] = [['AM', C.blue], ['JG', C.orange], ['LR', C.ok], ['SC', '#8B5CF6'], ['DP', C.bad]];
const MIS = [
  { t: 'Landing de inscripción', b: ['Vence hoy', 'bad'] as const },
  { t: 'Preparar presupuesto', b: ['Vence mañana', 'warn'] as const },
  { t: 'Revisar temario', b: ['Esta semana', 'blue'] as const },
];
export const Equipo: React.FC<P> = ({ texto }) => {
  const { s, ease, pop } = useT();
  const correo = 'luis@tuempresa.com';
  const escrito = correo.slice(0, Math.floor(interpolate(s, [0.3, 1.4], [0, correo.length], clamp)));
  return (
    <>
      <Titular texto={texto} />
      <div style={{ position: 'absolute', left: 80, right: 80, top: 520, background: C.navy2, border: `3px solid ${C.navy3}`, borderRadius: 28, padding: 34 }}>
        <div style={{ color: C.sand, fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Invitar por correo</div>
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ flex: 1, background: '#fff', borderRadius: 16, padding: '20px 24px', fontSize: 34, color: C.text, fontWeight: 600 }}>
            {escrito}<span style={{ opacity: Math.floor(s * 2.5) % 2 ? 1 : 0, color: C.orange }}>|</span>
          </div>
          <div style={{ background: s > 1.5 ? C.ok : C.orange, color: '#fff', borderRadius: 16, padding: '20px 30px', fontSize: 32, fontWeight: 800 }}>
            {s > 1.5 ? 'Enviada ✓' : 'Invitar'}
          </div>
        </div>
        <div style={{ display: 'flex', marginTop: 28 }}>
          {PERSONAS.map(([ini, col], i) => {
            const k = i < 4 ? pop(0.2 + i * 0.1) : pop(1.6);
            return <Avatar key={i} ini={ini} color={col} size={86} style={{ marginLeft: i ? -18 : 0, scale: `${k}`, opacity: k }} />;
          })}
        </div>
      </div>
      <div style={{
        position: 'absolute', left: 80, right: 80, top: 930, background: C.cream, borderRadius: 28, padding: 34,
        opacity: ease(2.0, 2.4), translate: `0px ${ease(2.0, 2.5, 50, 0)}px`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
          <Avatar ini="LR" color={C.ok} size={64} />
          <div style={{ fontFamily: SERIF, fontSize: 56, color: C.navy }}>Mis tareas</div>
        </div>
        {MIS.map((m, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 16, background: '#fff', borderRadius: 16, padding: '22px 24px', marginTop: 16,
            border: `1px solid ${C.line}`, opacity: ease(2.4 + i * 0.25, 2.7 + i * 0.25), translate: `${ease(2.4 + i * 0.25, 2.8 + i * 0.25, 40, 0)}px 0px`,
          }}>
            <div style={{ fontSize: 32, fontWeight: 700, color: C.text }}>{m.t}</div>
            <div style={{ marginLeft: 'auto' }}><Badge texto={m.b[0]} tono={m.b[1]} size={24} /></div>
          </div>
        ))}
      </div>
    </>
  );
};

/* ---------- Planes ---------- */
const Lista: React.FC<{ items: string[]; desde: number; paso: number; claro?: boolean }> = ({ items, desde, paso, claro }) => {
  const { ease } = useT();
  return (
    <>
      {items.map((t, i) => {
        const on = ease(desde + i * paso, desde + i * paso + 0.35);
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 24, fontSize: 36, fontWeight: 600, color: claro ? '#fff' : C.text, opacity: 0.25 + on * 0.75 }}>
            <Check size={44} color={claro ? C.orange : C.ok} on={on} /><span>{t}</span>
          </div>
        );
      })}
    </>
  );
};

export const Basico: React.FC<P> = ({ texto }) => {
  const { pop } = useT();
  const k = pop(0.1);
  return (
    <>
      <Titular texto={texto} />
      <div style={{ position: 'absolute', left: 80, right: 80, top: 520, background: '#fff', borderRadius: 34, padding: 50, opacity: k, scale: `${k}`, boxShadow: '0 30px 80px rgba(0,0,0,.35)' }}>
        <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 2, color: C.navy }}>BÁSICO</div>
        <div style={{ fontFamily: SERIF, fontSize: 96, color: C.navy, lineHeight: 1.05, marginTop: 6 }}>Ratio Básico</div>
        <Lista desde={0.9} paso={0.55} items={['Hasta 2 tableros propios', 'Hasta 3 personas por tablero', 'Tareas, subtareas, fechas y responsables', 'Documentos adjuntos (10 MB por tarea)']} />
      </div>
    </>
  );
};

export const Pro: React.FC<P> = ({ texto }) => {
  const { pop } = useT();
  const k = pop(0.1);
  return (
    <>
      <Titular texto={texto} />
      <div style={{ position: 'absolute', left: 80, right: 80, top: 520, background: C.navy2, border: `4px solid ${C.orange}`, borderRadius: 34, padding: 50, opacity: k, scale: `${k}`, boxShadow: `0 30px 80px ${C.orange}33` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontFamily: SERIF, fontSize: 96, color: '#fff' }}>Pro</div>
          <Badge texto="Para equipos" tono="orange" size={28} />
        </div>
        <Lista claro desde={1.0} paso={0.85} items={['Hasta 50 tableros', 'Hasta 25 personas por tablero', 'Calendario con el avance de cada día', 'Gráfica de tareas terminadas y pendientes', 'Tableros de dirección ligados a objetivos']} />
      </div>
    </>
  );
};

/* ---------- Tableros de dirección ligados a objetivos ---------- */
const EQUIPOS = [
  { t: 'Marketing', av: 0.8, col: C.orange },
  { t: 'Ventas', av: 0.55, col: C.blue },
  { t: 'Producto', av: 0.7, col: C.ok },
];
export const Objetivos: React.FC<P> = ({ texto }) => {
  const { ease, pop } = useT();
  const total = EQUIPOS.reduce((a, e) => a + e.av, 0) / EQUIPOS.length;
  const llena = ease(1.2, 2.6);
  return (
    <>
      <Titular texto={texto} />
      <div style={{ position: 'absolute', left: 80, right: 80, top: 540, display: 'flex', gap: 18 }}>
        {EQUIPOS.map((e, i) => {
          const k = pop(0.15 + i * 0.12);
          const a = e.av * ease(0.6 + i * 0.1, 1.8 + i * 0.1);
          return (
            <div key={i} style={{ flex: 1, background: C.cream, borderRadius: 24, padding: 24, opacity: k, scale: `${k}` }}>
              <div style={{ fontWeight: 800, fontSize: 30, color: C.text }}>{e.t}</div>
              {[0, 1, 2].map((j) => (
                <div key={j} style={{ height: 46, background: '#fff', border: `1px solid ${C.line}`, borderRadius: 12, marginTop: 14, padding: '0 14px', display: 'flex', alignItems: 'center' }}>
                  <div style={{ height: 12, width: `${70 - j * 15}%`, background: C.line, borderRadius: 6 }} />
                </div>
              ))}
              <div style={{ height: 14, background: '#E2DCD6', borderRadius: 99, marginTop: 20, overflow: 'hidden' }}>
                <div style={{ width: `${a * 100}%`, height: '100%', background: e.col }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: 30, color: C.text, marginTop: 10 }}>{Math.round(a * 100)}%</div>
            </div>
          );
        })}
      </div>
      <svg width="1080" height="140" style={{ position: 'absolute', left: 0, top: 960 }}>
        {[230, 540, 850].map((x, i) => (
          <path key={i} d={`M${x} 0 C ${x} 70, 540 60, 540 130`} stroke={C.orange} strokeWidth="5" fill="none"
            strokeDasharray="300" strokeDashoffset={300 * (1 - ease(0.9 + i * 0.1, 1.5 + i * 0.1))} />
        ))}
      </svg>
      <div style={{
        position: 'absolute', left: 80, right: 80, top: 1100, background: C.navy2, border: `4px solid ${C.orange}`, borderRadius: 28,
        padding: '30px 36px', opacity: ease(1.1, 1.5), translate: `0px ${ease(1.1, 1.6, 40, 0)}px`,
      }}>
        <div style={{ color: C.orange2, fontWeight: 800, fontSize: 26, letterSpacing: 2 }}>OBJETIVO DEL TRIMESTRE</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 10 }}>
          <div style={{ fontFamily: SERIF, fontSize: 52, color: '#fff', flex: 1 }}>Lanzar el nuevo curso</div>
          <div style={{ fontFamily: SERIF, fontSize: 72, color: C.orange }}>{Math.round(total * llena * 100)}%</div>
        </div>
      </div>
    </>
  );
};
