import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import guiones from './guiones.json';
import duraciones from './duraciones.json';
import { cargarFuentes, ESCENA, FPS, PAD, TRANS } from './marca';
import { Fondo, GuiaZonaSegura, Marca, Subtitulo } from './ui';
import * as E from './escenas';

cargarFuentes();

type Escena = { tipo: string; voz: string; texto: string };
const MAPA: Record<string, React.FC<{ texto: string; dur: number }>> = {
  gancho: E.Gancho, tablero: E.TableroEscena, mover: E.Mover, lema: E.Lema, cta: E.Cta,
  plantillas: E.Plantillas, tarea: E.Tarea, equipo: E.Equipo, basico: E.Basico, pro: E.Pro, objetivos: E.Objetivos,
};

const durs = (id: string) => (duraciones as Record<string, number[]>)[id];
const cuadros = (id: string) => {
  const d = durs(id);
  return d.map((s, i) => Math.round((s + PAD) * FPS) + (i < d.length - 1 ? TRANS : 0) + (i === d.length - 1 ? FPS : 0));
};
export const duracionTotal = (id: string) => {
  const c = cuadros(id);
  return c.reduce((a, b) => a + b, 0) - TRANS * (c.length - 1);
};
export const IDS = guiones.videos.map((v) => v.id);

export const RatioVideo: React.FC<{ id: string; subtitulos?: boolean; guia?: boolean }> = ({ id, subtitulos = true, guia = false }) => {
  const video = guiones.videos.find((v) => v.id === id)!;
  const c = cuadros(id);
  const d = durs(id);
  const serie = (contenido: (e: Escena, i: number) => React.ReactNode, deslizar: boolean) => (
    <TransitionSeries>
      {video.escenas.map((e: Escena, i: number) => {
        const tr = deslizar && i % 2 ? slide({ direction: 'from-right' }) : fade();
        return (
          <React.Fragment key={i}>
            {i > 0 ? <TransitionSeries.Transition presentation={tr} timing={linearTiming({ durationInFrames: TRANS })} /> : null}
            <TransitionSeries.Sequence durationInFrames={c[i]}>{contenido(e, i)}</TransitionSeries.Sequence>
          </React.Fragment>
        );
      })}
    </TransitionSeries>
  );
  return (
    <AbsoluteFill>
      <Fondo>
        {/* Escenas diseñadas en 1080x1920 (zona x 60-1020, y 104-1400) y reducidas para caber en la zona segura */}
        <div style={{
          position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: '0 0',
          transform: `translate(${ESCENA.tx}px, ${ESCENA.ty}px) scale(${ESCENA.sc})`,
        }}>
          {serie((e, i) => {
            const Comp = MAPA[e.tipo];
            return (
              <AbsoluteFill>
                <Comp texto={e.texto} dur={d[i]} />
                <Audio src={staticFile(`audio/${id}-${i}.mp3`)} />
              </AbsoluteFill>
            );
          }, true)}
          <Marca />
        </div>
        {subtitulos ? serie((e, i) => <Subtitulo texto={e.voz} dur={d[i]} />, false) : null}
        {guia ? <GuiaZonaSegura /> : null}
      </Fondo>
    </AbsoluteFill>
  );
};
