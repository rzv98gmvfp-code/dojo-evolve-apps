import React from 'react';
import { Composition } from 'remotion';
import { FPS } from './marca';
import { IDS, RatioVideo, duracionTotal } from './Video';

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
  </>
);
