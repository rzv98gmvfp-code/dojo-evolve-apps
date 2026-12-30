// Genera la narración de cada escena con ElevenLabs y guarda su duración.
// Uso: ELEVENLABS_API_KEY=... node scripts/voz.mjs   (vuelve a generar todo con --todo)
// Salida: public/audio/<video>-<n>.mp3 y src/duraciones.json
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const guiones = JSON.parse(readFileSync('src/guiones.json', 'utf8'));
const key = process.env.ELEVENLABS_API_KEY;
if (!key) { console.error('Falta ELEVENLABS_API_KEY (ver .env.example)'); process.exit(1); }
const todo = process.argv.includes('--todo');
mkdirSync('public/audio', { recursive: true });

const duraciones = {};
for (const v of [...guiones.videos, ...(guiones.anuncios || [])]) {
  duraciones[v.id] = [];
  for (const [i, e] of v.escenas.entries()) {
    const archivo = `public/audio/${v.id}-${i}.mp3`;
    if (todo || !existsSync(archivo)) {
      const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${guiones.voz.id}?output_format=mp3_44100_128`, {
        method: 'POST',
        headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify({
          text: e.voz,
          model_id: 'eleven_multilingual_v2',
          language_code: 'es',
          voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true },
        }),
      });
      if (!r.ok) { console.error(archivo, r.status, await r.text()); process.exit(1); }
      writeFileSync(archivo, Buffer.from(await r.arrayBuffer()));
      console.log('voz', archivo);
    }
    const out = execFileSync('npx', ['remotion', 'ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', archivo], { encoding: 'utf8' });
    duraciones[v.id].push(Number(parseFloat(out.trim()).toFixed(3)));
  }
}
writeFileSync('src/duraciones.json', JSON.stringify(duraciones, null, 2) + '\n');
console.log(duraciones);
