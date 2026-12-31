// Comprueba con las reglas (chess.js) cada posición y solución del Aula de ajedrez.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { NIVELES, LECCIONES } from '../src/ajedrez.js';

const V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const material = c => { let s = 0; for (const fila of c.board()) for (const x of fila) if (x) s += (x.color === c.turn() ? 1 : -1) * V[x.type]; return s; };
// valor de la posición para quien mueve: `d` medias jugadas completas y después solo capturas/coronaciones
function buscar(c, d, alfa, beta) {
  if (c.isCheckmate()) return -1000 - d;
  if (c.isStalemate() || c.isInsufficientMaterial()) return 0;
  let jugadas = c.moves({ verbose: true });
  if (d <= 0 && !c.inCheck()) {
    const quieto = material(c); if (quieto >= beta) return quieto; alfa = Math.max(alfa, quieto);
    jugadas = jugadas.filter(m => m.captured || m.promotion);
  }
  if (d < -6) return material(c);
  jugadas.sort((a, b) => (V[b.captured] || 0) - (V[a.captured] || 0));
  for (const m of jugadas) {
    c.move(m.san); const v = -buscar(c, d - 1, -beta, -alfa); c.undo();
    if (v >= beta) return v; if (v > alfa) alfa = v;
  }
  return alfa;
}
const ganancia = (fen, san, d = 2) => { const c = new Chess(fen), antes = material(c); c.move(san); return -buscar(c, d, -2000, 2000) - antes; };
const hayMate = c => c.moves().some(s => s.endsWith('#'));
const atacaDama = (c, yo) => { const rival = yo === 'w' ? 'b' : 'w'; for (const f of c.board()) for (const x of f) if (x && x.type === 'q' && x.color === rival) return c.isAttacked(x.square, yo); return false; };

function cumplen(e) {
  const c = new Chess(e.fen), todas = c.moves({ verbose: true });
  const f = {
    mate: m => m.san.endsWith('#'),
    gana: m => ganancia(e.fen, m.san) >= e.min,
    rey: m => c.inCheck() && m.piece === 'k',
    tapa: m => c.inCheck() && m.piece !== 'k' && !m.captured,
    come: m => c.inCheck() && !!m.captured,
    enroque: m => m.san === e.sol[0] && /^O-O/.test(m.san),
    alpaso: m => m.flags.includes('e'),
    corona: m => !!m.promotion,
    parar: m => { const d = new Chess(e.fen); d.move(m.san); return !hayMate(d) && atacaDama(d, c.turn()) && ganancia(e.fen, m.san, 1) >= 0; },
  }[e.goal];
  assert.ok(f, 'objetivo desconocido: ' + e.goal);
  return todas.filter(f).map(m => m.san);
}

test('identificadores de lección únicos', () => assert.equal(new Set(LECCIONES.map(l => l.id)).size, LECCIONES.length));
for (const n of NIVELES) for (const l of n.lecciones) l.ej.forEach((e, i) => test(`${n.id} · ${l.id} #${i + 1}`, () => {
  const c = new Chess(e.fen);                       // lanza si la posición es ilegal
  // el bando que no mueve no puede estar en jaque
  const rival = c.turn() === 'w' ? 'b' : 'w', rey = c.board().flat().find(x => x && x.type === 'k' && x.color === rival);
  assert.ok(!c.isAttacked(rey.square, c.turn()), 'el rey que no mueve está en jaque');
  if (e.goal === 'casillas') { assert.ok(c.moves({ square: e.from }).length > 0, 'sin destinos en ' + e.from); return; }
  assert.deepEqual(cumplen(e).sort(), [...e.sol].sort());
}));
