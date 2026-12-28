/* Qué preguntas llevan foto y cuáles se pueden enseñar ahora. La foto se saca del id, así que no viaja por el
   modo online ni cambia las reglas de Firebase. Las fotos ya vistas quedan guardadas (sw.js, caché glh-fotos). */
import { G4FT } from './data_fotos.js';

export const CAT_FOTO = '¿Dónde estoy?';
const IDS = new Set(G4FT.map(r => r.id));
export const conFoto = id => IDS.has(id);
export const rutaFoto = id => `fotos/${id}.webp`;

const guardadas = new Set();
const enWeb = () => typeof location !== 'undefined' && location.protocol.startsWith('http');
if (enWeb() && typeof caches !== 'undefined') caches.open('glh-fotos').then(c => c.keys()).then(ks => ks.forEach(k => { const m = k.url.match(/fotos\/(g4-ft\d+)\.webp/); if (m) guardadas.add(m[1]); })).catch(() => { });
export const fotoCargada = id => guardadas.add(id);

/* sin conexión solo salen las fotos que ya se han visto; en el archivo suelto (sin web) no sale ninguna */
export const disponibles = filas => {
  const web = enWeb(), sinRed = typeof navigator !== 'undefined' && navigator.onLine === false;
  return filas.filter(r => !IDS.has(r.id) || (web && (!sinRed || guardadas.has(r.id))));
};
