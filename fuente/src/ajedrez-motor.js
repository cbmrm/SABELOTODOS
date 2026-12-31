// Rival de la máquina: búsqueda alfa-beta sobre las reglas de chess.js.
// Usa sus funciones internas (_moves, _makeMove…) porque las públicas son demasiado lentas para buscar;
// la versión de chess.js va fijada en package.json y tests/ajedrez.test.mjs comprueba que sigue funcionando.
import { Chess } from 'chess.js';

const V = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const MATE = 100000;
export const NIVELES_IA = { facil: { t: 'Fácil', d: 'Se despista a menudo', hondo: 1, ruido: 120, azar: 0.3, ms: 500 },
  medio: { t: 'Medio', d: 'No regala piezas tan fácil', hondo: 2, ruido: 30, azar: 0, ms: 900 },
  dificil: { t: 'Difícil', d: 'Piensa más jugadas', hondo: 4, ruido: 0, azar: 0, ms: 1800 } };

// valor para quien mueve: material y un poco de posición
function evaluar(c) {
  const b = c._board; let s = 0, piezas = 0; const reyes = {};
  for (let i = 0; i < 128; i++) { if (i & 0x88) { i += 7; continue; } const x = b[i]; if (x && x.type !== 'p' && x.type !== 'k') piezas += V[x.type]; }
  const final = piezas <= 1400;
  for (let i = 0; i < 128; i++) {
    if (i & 0x88) { i += 7; continue; }
    const x = b[i]; if (!x) continue;
    const f = i & 7, r = i >> 4, avance = x.color === 'w' ? 7 - r : r, centro = 6 - Math.abs(2 * f - 7) / 2 - Math.abs(2 * r - 7) / 2;
    let v = V[x.type];
    if (x.type === 'p') v += avance * (final ? 14 : 4) + (f === 3 || f === 4 ? avance * 6 : 0);
    else if (x.type === 'n' || x.type === 'b') v += centro * 8 - (avance === 0 ? 14 : 0);
    else if (x.type === 'q') v += centro * 2;
    else if (x.type === 'r') v += avance === 6 ? 20 : 0;
    else { reyes[x.color] = { f, r }; v += final ? centro * 10 : -avance * 18 + (f <= 2 || f >= 6 ? 25 : 0); }
    s += x.color === c._turn ? v : -v;
  }
  // con mucha ventaja al final: arrinconar al rey rival y acercar el propio
  if (final && Math.abs(s) > 350) {
    const yo = s > 0 ? c._turn : c._turn === 'w' ? 'b' : 'w', a = reyes[yo], o = reyes[yo === 'w' ? 'b' : 'w'];
    const extra = (Math.abs(2 * o.f - 7) + Math.abs(2 * o.r - 7)) * 6 - (Math.abs(a.f - o.f) + Math.abs(a.r - o.r)) * 5;
    s += yo === c._turn ? extra : -extra;
  }
  return s;
}
const orden = m => (m.captured ? 1000 + V[m.captured] - V[m.piece] / 10 : 0) + (m.promotion ? V[m.promotion] : 0);
class Corte extends Error {}
function negamax(c, d, alfa, beta, ply, fin) {
  if (fin && Date.now() > fin) throw new Corte();
  const jaque = c.inCheck(), jugadas = c._moves();
  if (!jugadas.length) return jaque ? -MATE + ply : 0;
  const quieto = d <= 0;
  let lista = jugadas;
  if (quieto && (!jaque || ply > 8)) {
    const v = evaluar(c); if (v >= beta || ply > 8) return v; if (v > alfa) alfa = v;
    lista = jugadas.filter(m => m.captured || m.promotion);
  }
  lista.sort((a, b) => orden(b) - orden(a));
  for (const m of lista) {
    c._makeMove(m);
    let v;
    try { v = -negamax(c, d - 1, -beta, -alfa, ply + 1, fin); } finally { c._undoMove(); }
    if (v >= beta) return v;
    if (v > alfa) alfa = v;
  }
  return alfa;
}
/* Mejor jugada en formato { from, to, promotion } (o null si la partida acabó).
   `historial`: jugadas ya hechas, para no repetir posiciones cuando va ganando. */
export function pensar(historial, nivel = 'medio', azar = Math.random) {
  const c = new Chess(); for (const m of historial) c.move(m);
  return pensarEn(c, nivel, azar);
}
export function pensarEn(c, nivel = 'medio', azar = Math.random) {
  const cfg = NIVELES_IA[nivel] || NIVELES_IA.medio;
  const todas = c.moves({ verbose: true });
  if (!todas.length) return null;
  const sal = m => ({ from: m.from, to: m.to, ...(m.promotion ? { promotion: m.promotion } : {}) });
  if (cfg.azar && azar() < cfg.azar) return sal(todas[Math.floor(azar() * todas.length)]);
  const raiz = todas.map(m => { c.move(m); const tablas = c.isThreefoldRepetition() || c.isDrawByFiftyMoves() || c.isInsufficientMaterial(); c.undo(); return { m, tablas, v: 0 }; });
  const limite = Date.now() + cfg.ms;
  let mejor = raiz[0];
  for (let d = 1; d <= cfg.hondo; d++) {
    try {
      let alfa = -MATE * 2, elegido = null;
      for (const x of raiz) {
        let v = 0;
        if (!x.tablas) {
          c.move(x.m);
          // sin ruido basta saber si mejora lo mejor visto; con ruido hace falta el valor exacto
          try { v = -negamax(c, d - 1, -MATE * 2, cfg.ruido ? MATE * 2 : -alfa, 1, d > 1 ? limite : 0); } finally { c.undo(); }
        }
        x.v = v + (cfg.ruido && Math.abs(v) < MATE / 2 ? (azar() - 0.5) * cfg.ruido : 0);
        if (x.v > alfa) { alfa = x.v; elegido = x; }
      }
      mejor = elegido;
      raiz.sort((a, b) => (b === mejor) - (a === mejor));   // la mejor primero en la siguiente vuelta
      if (alfa > MATE / 2 || Date.now() > limite) break;
    } catch (e) { if (!(e instanceof Corte)) throw e; break; }
  }
  return sal(mejor.m);
}
/* Cómo está la partida: null si sigue */
export function final(c) {
  if (c.isCheckmate()) return { gana: c.turn() === 'w' ? 'b' : 'w', t: 'Jaque mate' };
  if (c.isStalemate()) return { gana: null, t: 'Tablas: rey ahogado' };
  if (c.isInsufficientMaterial()) return { gana: null, t: 'Tablas: no queda material para dar mate' };
  if (c.isThreefoldRepetition()) return { gana: null, t: 'Tablas: la misma posición tres veces' };
  if (c.isDrawByFiftyMoves()) return { gana: null, t: 'Tablas: 50 jugadas sin capturas ni peones' };
  return null;
}
