import React from 'react';
import { interpolate } from 'remotion';
import { C, SANS } from './marca';
import { Avatar, Badge, Check, clamp, useT } from './ui';

// Tablero Kanban como el de la portada de ratio.dojoevolve.com
const COLS = [
  { t: 'Por hacer', dot: C.sand },
  { t: 'En curso', dot: C.orange },
  { t: '✓ Hecho', dot: C.ok },
];

type Tarjeta = { id: string; t: string; badge?: [string, 'bad' | 'warn']; av: [string, string] };
const TARJETAS: Tarjeta[] = [
  { id: 'a', t: 'Definir objetivos del trimestre', badge: ['Vence mañana', 'warn'], av: ['AM', C.blue] },
  { id: 'b', t: 'Agendar retrospectiva', av: ['LR', C.ok] },
  { id: 'c', t: 'Preparar presupuesto', av: ['JG', C.orange] },
  { id: 'd', t: 'Lanzamiento del curso', av: ['AM', C.blue] },
  { id: 'e', t: 'Landing de inscripción', badge: ['Vence hoy', 'bad'], av: ['JG', C.orange] },
  { id: 'f', t: 'Kickoff con el equipo', av: ['LR', C.ok] },
  { id: 'g', t: 'Temario aprobado', av: ['AM', C.blue] },
];

export type Estado = Record<string, [number, number]>; // id -> [columna, fila]
export const INICIAL: Estado = { a: [0, 0], b: [0, 1], c: [0, 2], d: [1, 0], e: [1, 1], f: [2, 0], g: [2, 1] };

const W = 960, PADX = 20, GAP = 12, COLW = (W - PADX * 2 - GAP * 2) / 3, HEAD = 92, CARDH = 178, CGAP = 14;
const slot = ([c, r]: [number, number]) => ({ x: PADX + c * (COLW + GAP), y: HEAD + r * (CARDH + CGAP) });

/**
 * estados: lista de estados del tablero; tiempos: segundo en que empieza cada cambio (uno menos que estados).
 * entrada: si true, columnas y tarjetas aparecen escalonadas.
 */
export const Tablero: React.FC<{ estados?: Estado[]; tiempos?: number[]; entrada?: boolean; top?: number; hechoCheck?: boolean }> = ({
  estados = [INICIAL], tiempos = [], entrada = true, top = 560, hechoCheck,
}) => {
  const { s, ease, pop } = useT();
  const MOV = 0.9;
  // segmento actual
  let k = 0, p = 0;
  for (let i = 0; i < tiempos.length; i++) {
    if (s >= tiempos[i]) { k = i; p = interpolate(s, [tiempos[i], tiempos[i] + MOV], [0, 1], clamp); }
  }
  const desde = estados[Math.min(k, estados.length - 1)];
  const hasta = tiempos.length ? estados[Math.min(k + 1, estados.length - 1)] : desde;
  const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  const enHecho = (est: Estado) => Object.values(est).filter(([c]) => c === 2).length;
  const total = TARJETAS.length;
  const avance = interpolate(e, [0, 1], [enHecho(desde), enHecho(hasta)]) / total;
  const filas = Math.max(...[desde, hasta].flatMap((st) => [0, 1, 2].map((c) => Object.values(st).filter(([cc]) => cc === c).length)));
  const H = HEAD + filas * (CARDH + CGAP) + 90;

  return (
    <div style={{
      position: 'absolute', left: 60, top, width: W, height: H, background: C.cream, borderRadius: 30,
      boxShadow: '0 30px 80px rgba(0,0,0,.35)', fontFamily: SANS,
      opacity: entrada ? ease(0, 0.4) : 1, translate: entrada ? `0px ${ease(0, 0.5, 60, 0)}px` : undefined,
    }}>
      {COLS.map((c, i) => {
        const n = Object.values(hasta).filter(([cc]) => cc === i).length;
        return (
          <div key={i} style={{
            position: 'absolute', left: PADX + i * (COLW + GAP), top: 16, width: COLW, bottom: 76, background: '#EEE9E4', borderRadius: 20,
            opacity: entrada ? pop(0.15 + i * 0.1) : 1,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '20px 18px', fontWeight: 800, fontSize: 27, color: C.text }}>
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: c.dot }} />{c.t}
              <span style={{ marginLeft: 'auto', color: C.muted, fontWeight: 600 }}>{n}</span>
            </div>
          </div>
        );
      })}
      {TARJETAS.map((t, j) => {
        const a = slot(desde[t.id]), b = slot(hasta[t.id]);
        const mueve = a.x !== b.x || a.y !== b.y;
        const salto = desde[t.id][0] !== hasta[t.id][0];
        const lift = salto ? Math.sin(Math.PI * e) : 0;
        const x = a.x + (b.x - a.x) * e, y = a.y + (b.y - a.y) * e - lift * 40;
        const k2 = entrada ? pop(0.35 + j * 0.08) : 1;
        const hecho = hasta[t.id][0] === 2 && desde[t.id][0] !== 2 ? e : desde[t.id][0] === 2 ? 1 : 0;
        return (
          <div key={t.id} style={{
            position: 'absolute', left: x + 10, top: y, width: COLW - 20, height: CARDH, background: '#fff', borderRadius: 18,
            padding: '20px 20px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 12,
            boxShadow: lift > 0.05 ? `0 ${20 + lift * 30}px ${40 + lift * 40}px rgba(11,22,40,${0.18 + lift * 0.2})` : '0 2px 6px rgba(11,22,40,.08)',
            border: lift > 0.05 ? `3px solid ${C.orange}` : `1px solid ${C.line}`,
            scale: `${k2 * (1 + lift * 0.06)}`, rotate: `${lift * (mueve ? 4 : 0)}deg`, opacity: k2, zIndex: lift > 0 ? 10 : 1,
          }}>
            <div style={{ fontSize: 27, fontWeight: 700, color: C.text, lineHeight: 1.22, textDecoration: hecho > 0.98 ? 'line-through' : 'none', textDecorationColor: C.sand }}>{t.t}</div>
            <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
              {t.badge && hecho < 0.5 ? <Badge texto={t.badge[0]} tono={t.badge[1]} size={20} /> : null}
              {hechoCheck && hecho > 0 ? <Check size={36} on={hecho} /> : null}
              <Avatar ini={t.av[0]} color={t.av[1]} size={48} style={{ marginLeft: 'auto' }} />
            </div>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: PADX + 4, right: PADX + 4, bottom: 26, display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: 1, height: 16, background: '#E2DCD6', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ width: `${avance * 100}%`, height: '100%', background: C.ok, borderRadius: 99 }} />
        </div>
        <div style={{ fontWeight: 800, fontSize: 28, color: C.text, width: 90, textAlign: 'right' }}>{Math.round(avance * 100)}%</div>
      </div>
    </div>
  );
};
