import React from 'react';
import { Composition } from 'remotion';
import { FPS } from './marca';
import { IDS, RatioVideo, duracionTotal } from './Video';
import { RatioMarketing, duracionMkt } from './marketing/Marketing';
import { GuiaZonaSegura } from './ui';
import { RatioDojo, duracionDojo } from './marketing/Dojo';

// Reels verticales 1080x1920 (Instagram, TikTok, Facebook, YouTube Shorts)
export const RemotionRoot: React.FC = () => (
  <>
    {IDS.map((id) => (
      <Composition
        key={id}
        id={id}
        component={RatioVideo}
        durationInFrames={duracionTotal(id)}
        fps={FPS}
        width={1080}
        height={1920}
        defaultProps={{ id, subtitulos: true }}
      />
    ))}
    <Composition id="RatioMarketing" component={RatioMarketing} durationInFrames={duracionMkt()} fps={FPS} width={1080} height={1920} />
    <Composition id="RatioMarketingGuia" component={() => (<><RatioMarketing /><GuiaZonaSegura /></>)} durationInFrames={duracionMkt()} fps={FPS} width={1080} height={1920} />
    <Composition id="RatioDojo" component={RatioDojo} durationInFrames={duracionDojo()} fps={FPS} width={1080} height={1920} />
    <Composition id="RatioDojoGuia" component={() => (<><RatioDojo /><GuiaZonaSegura /></>)} durationInFrames={duracionDojo()} fps={FPS} width={1080} height={1920} />
  </>
);
