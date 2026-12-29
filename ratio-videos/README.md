# Videos de Ratio para redes sociales

Reels verticales (1080x1920, 30 fps) para Instagram, TikTok, Facebook y YouTube Shorts, hechos con [Remotion](https://www.remotion.dev).
Colores, tipografía (Inter y DM Serif Display) y logo tomados de ratio.dojoevolve.com. Los videos no mencionan precios.

| Video | Duración | Mensaje |
| --- | --- | --- |
| `RatioLanzamiento` | ~20 s | Qué es Ratio: tablero Kanban, tareas que avanzan a Hecho, lema y liga |
| `RatioFunciones` | ~22 s | Plantillas, tareas con fechas/prioridad/subtareas, equipo y «Mis tareas» |
| `RatioCrece` | ~23 s | Básico → Pro (50 tableros, calendario, gráficas) y tableros ligados a objetivos |

Todo el contenido queda dentro de la zona segura de Reels, TikTok y Shorts (x 80-880, y 250-1420); para revisarla, exporta con `--props='{"id":"RatioLanzamiento","guia":true}'`.

Narración en español de México con ElevenLabs (voz «Deivid») y subtítulos que se encienden al ritmo de la voz, para quien ve sin sonido.

## Cambiar textos o narración
1. Edita `src/guiones.json`: `voz` es lo que se dice, `texto` el titular en pantalla.
2. Borra el MP3 de las escenas que cambiaste en `public/audio/` (o usa `--todo`).
3. Genera la voz y las duraciones (copia `.env.example` a `.env` con tu clave):
   ```bash
   node --env-file=.env scripts/voz.mjs
   ```

## Ver y exportar
```bash
npm install
npx remotion studio                               # vista previa
npx remotion render RatioLanzamiento out/RatioLanzamiento.mp4
npx remotion render RatioFunciones out/RatioFunciones.mp4
npx remotion render RatioCrece out/RatioCrece.mp4
```

Remotion es gratis para equipos de hasta 3 personas; empresas más grandes necesitan licencia.
