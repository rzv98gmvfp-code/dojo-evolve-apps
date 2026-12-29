import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';
import guiones from './guiones.json';
import duraciones from './duraciones.json';
import { cargarFuentes, FPS, PAD, TRANS } from './marca';
import { Fondo, Marca, Subtitulo } from './ui';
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

export const RatioVideo: React.FC<{ id: string; subtitulos?: boolean }> = ({ id, subtitulos = true }) => {
  const video = guiones.videos.find((v) => v.id === id)!;
  const c = cuadros(id);
  const d = durs(id);
  return (
    <AbsoluteFill>
      <Fondo>
        <TransitionSeries>
          {video.escenas.map((e: Escena, i: number) => {
            const Comp = MAPA[e.tipo];
            const tr = i % 2 ? slide({ direction: 'from-right' }) : fade();
            return (
              <React.Fragment key={i}>
                {i > 0 ? <TransitionSeries.Transition presentation={tr} timing={linearTiming({ durationInFrames: TRANS })} /> : null}
                <TransitionSeries.Sequence durationInFrames={c[i]}>
                  <AbsoluteFill>
                    <Comp texto={e.texto} dur={d[i]} />
                    {subtitulos ? <Subtitulo texto={e.voz} dur={d[i]} /> : null}
                    <Audio src={staticFile(`audio/${id}-${i}.mp3`)} />
                  </AbsoluteFill>
                </TransitionSeries.Sequence>
              </React.Fragment>
            );
          })}
        </TransitionSeries>
        <Marca />
      </Fondo>
    </AbsoluteFill>
  );
};
