import React, { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { GraduationCap, Undo2, Lightbulb, RotateCcw } from 'lucide-react';
import Aula, { Tablero, Pieza } from './Ajedrez.jsx';
import { LECCIONES, PIEZAS } from './ajedrez.js';
import { NIVELES_IA, pensar, final } from './ajedrez-motor.js';
import { Frame, Chips, CARD, BTN_MAIN, BTN_SOFT, Seguir } from './arcade.jsx';
import { guardarPartida, borrarPartida } from './partida.js';
import { addSolo } from './profile.js';
import { sfx } from './core.js';

const nueva = ({ modo, nivel, color }) => ({ modo, nivel, yo: color === 'azar' ? (Math.random() < 0.5 ? 'w' : 'b') : color, hist: [] });
const rehacer = hist => { const c = new Chess(); for (const m of hist) c.move(m); return c; };
const NOMBRE = { w: 'blancas', b: 'negras' };
const VALOR = { p: 1, n: 3, b: 3, r: 5, q: 9 };

function Partida({ ini, st, set, salir, otra }) {
  const [p, setP] = useState(ini);
  const [sel, setSel] = useState(null); const [corona, setCorona] = useState(null); const [pista, setPista] = useState(null);
  const game = useMemo(() => rehacer(p.hist), [p.hist]);
  const fin = final(game), turno = game.turn(), maquina = p.modo === 'maquina', meToca = !fin && (!maquina || turno === p.yo);
  const ult = p.hist.length ? game.history({ verbose: true }).at(-1) : null;

  useEffect(() => { if (fin) borrarPartida('g32'); else if (p.hist.length) guardarPartida('g32', p); }, [p]);
  // turno de la máquina: primero se pinta la jugada del jugador y luego piensa
  useEffect(() => {
    if (!maquina || fin || turno === p.yo) return;
    const id = setTimeout(() => { const m = pensar(p.hist, p.nivel); if (m) mover(m); }, 350);
    return () => clearTimeout(id);
  }, [p]);

  const mover = m => {
    const c = rehacer(p.hist), hecha = c.move(m), hist = [...p.hist, { from: hecha.from, to: hecha.to, ...(hecha.promotion ? { promotion: hecha.promotion } : {}) }];
    setSel(null); setCorona(null); setPista(null); setP({ ...p, hist });
    const f = final(c);
    sfx(f && f.gana && (!maquina || f.gana === p.yo) ? 'ok' : hecha.captured ? 'bad' : 'tick', st.sound);
    if (f) set(s => {
      const jugadas = Math.ceil(hist.length / 2);
      const x = addSolo(s, 'g32', maquina ? `${f.gana === null ? 'Tablas' : f.gana === p.yo ? 'Victoria' : 'Derrota'} contra la máquina (${NIVELES_IA[p.nivel].t}) en ${jugadas} jugadas` : `Dos jugadores: ${f.gana === null ? 'tablas' : 'ganan las ' + NOMBRE[f.gana]}`);
      if (!maquina || f.gana === null) return x;
      const prev = x.arc?.g32 || {}, k = f.gana === p.yo ? 'wins' : 'losses';
      return { ...x, arc: { ...(x.arc || {}), g32: { ...prev, [k]: (prev[k] || 0) + 1 } } };
    });
  };
  const legales = sel && meToca ? game.moves({ square: sel, verbose: true }) : [];
  const tap = s => {
    if (!meToca) return;
    const ms = legales.filter(m => m.to === s);
    if (ms.length > 1) return setCorona(ms);
    if (ms.length) return mover(ms[0]);
    const q = game.get(s); setCorona(null); setSel(q && q.color === turno && s !== sel ? s : null);
  };
  // deshacer vuelve a tu turno anterior
  const atras = maquina ? (turno === p.yo ? 2 : 1) : 1;
  const puedeAtras = p.hist.length >= atras && !(maquina && p.hist.length === 1 && p.yo === 'b');
  const deshacer = () => { setSel(null); setCorona(null); setPista(null); setP({ ...p, hist: p.hist.slice(0, -atras) }); };
  const abajo = maquina ? p.yo : 'w';
  // piezas capturadas y ventaja en puntos
  const capturadas = { w: [], b: [] };
  for (const m of game.history({ verbose: true })) if (m.captured) capturadas[m.color].push(m.captured);
  const puntos = game.board().flat().reduce((a, x) => a + (x ? (VALOR[x.type] || 0) * (x.color === 'w' ? 1 : -1) : 0), 0);
  const Fila = ({ c }) => <div className="flex items-center gap-1 min-h-7 flex-wrap">
    <span className="text-xs font-bold mr-1">{maquina ? (c === p.yo ? 'Tú' : 'Máquina') : c === 'w' ? 'Blancas' : 'Negras'}</span>
    {capturadas[c].map((t, i) => <span key={i} className="w-5 h-5"><Pieza t={t} c={c === 'w' ? 'b' : 'w'} /></span>)}
    {(c === 'w' ? puntos : -puntos) > 0 && <span className="text-xs font-bold">+{Math.abs(puntos)}</span>}
  </div>;
  const estado = fin ? (fin.gana === null ? fin.t : maquina ? (fin.gana === p.yo ? '¡Jaque mate! Has ganado' : 'Jaque mate: gana la máquina') : `¡Jaque mate! Ganan las ${NOMBRE[fin.gana]}`)
    : !meToca ? 'La máquina está pensando…' : `${game.inCheck() ? '¡Jaque! ' : ''}${maquina ? 'Te toca' : 'Mueven las ' + NOMBRE[turno]}`;
  const rey = game.inCheck() ? game.board().flat().find(x => x && x.type === 'k' && x.color === turno)?.square : null;
  return <div className="space-y-3">
    <p aria-live="polite" className={`text-center font-bold rounded-2xl px-3 py-2 ${fin ? 'bg-amber-300 text-stone-900' : 'bg-stone-100 dark:bg-white/5'}`}>{estado}</p>
    <Fila c={abajo === 'w' ? 'b' : 'w'} />
    <div className="text-[#111]"><Tablero game={game} flip={abajo === 'b'} onTap={tap} sel={sel} puntos={legales.map(m => m.to)} last={ult ? [ult.from, ult.to] : []}
      marcas={{ ...(rey ? { [rey]: '#FF8F6B' } : {}), ...(pista ? { [pista.from]: '#8FD3FF', [pista.to]: '#8FD3FF' } : {}) }} /></div>
    <Fila c={abajo} />
    {corona && <div className={CARD}><p className="font-bold mb-2">¿En qué se convierte el peón?</p><div className="grid grid-cols-4 gap-2">{corona.map(m =>
      <button type="button" key={m.promotion} aria-label={PIEZAS[m.promotion]} onClick={() => mover(m)} className="aspect-square rounded-xl border-2 border-[#111] bg-[#FFF3D6] p-1"><Pieza t={m.promotion} c={turno} /></button>)}</div></div>}
    {ult && <p className="text-center text-sm text-stone-600 dark:text-slate-400">Última jugada: {PIEZAS[ult.piece]} de {ult.from} a {ult.to}{ult.captured ? `, captura ${PIEZAS[ult.captured]}` : ''}</p>}
    <div className="grid grid-cols-2 gap-2">
      <button type="button" onClick={deshacer} disabled={!puedeAtras} className={BTN_SOFT}><Undo2 className="w-4 h-4" />Deshacer</button>
      <button type="button" onClick={() => { setSel(null); setPista(pensar(p.hist, 'medio', () => 0.5)); }} disabled={!meToca} className={BTN_SOFT}><Lightbulb className="w-4 h-4" />Pista</button>
      <button type="button" onClick={otra} className={fin ? BTN_MAIN : BTN_SOFT}><RotateCcw className="w-4 h-4" />Otra partida</button>
      <button type="button" onClick={salir} className={BTN_SOFT}>Menú de ajedrez</button>
    </div>
  </div>;
}

export default function AjedrezGame({ st, set, onExit }) {
  const [vista, setVista] = useState({ k: 'menu' });
  const [op, setOp] = useState({ modo: 'maquina', nivel: 'facil', color: 'w' });
  const ir = v => { setVista(v); window.scrollTo({ top: 0 }); };
  const rec = st.arc?.g32 || {};
  const hechas = LECCIONES.filter(l => st.learn?.ajedrez?.[l.id]).length;
  if (vista.k === 'aula') return <Aula st={st} set={set} back={() => ir({ k: 'menu' })} />;
  return <Frame gid="g32" onExit={onExit}>
    {vista.k === 'juego' ? <Partida key={vista.n} ini={vista.p} st={st} set={set} salir={() => ir({ k: 'menu' })} otra={() => { borrarPartida('g32'); ir({ k: 'juego', p: nueva(op), n: (vista.n || 0) + 1 }); }} /> : <>
      <Seguir gid="g32" onResume={p => { setOp(o => ({ ...o, modo: p.modo, nivel: p.nivel, color: p.yo })); ir({ k: 'juego', p, n: 1 }); }} />
      <div className={`${CARD} space-y-4`}>
        <Chips label="Rival" value={op.modo} onChange={modo => setOp(o => ({ ...o, modo }))} options={[['maquina', 'La máquina'], ['dos', 'Dos en este móvil']]} />
        {op.modo === 'maquina' && <><Chips label="Nivel" value={op.nivel} onChange={nivel => setOp(o => ({ ...o, nivel }))} options={Object.entries(NIVELES_IA).map(([k, v]) => [k, v.t])} />
          <p className="text-sm text-stone-600 dark:text-slate-400">{NIVELES_IA[op.nivel].d}.</p>
          <Chips label="Juegas con" value={op.color} onChange={color => setOp(o => ({ ...o, color }))} options={[['w', 'Blancas'], ['b', 'Negras'], ['azar', 'Al azar']]} /></>}
        <button type="button" onClick={() => { borrarPartida('g32'); ir({ k: 'juego', p: nueva(op), n: 1 }); }} className={`${BTN_MAIN} w-full min-h-12`}>¡A jugar!</button>
        {(rec.wins || rec.losses) ? <p className="text-sm text-center font-semibold">Contra la máquina: {rec.wins || 0} ganadas · {rec.losses || 0} perdidas</p> : null}
      </div>
      <button type="button" onClick={() => ir({ k: 'aula' })} className={`${CARD} w-full flex items-center gap-3 text-left`}>
        <GraduationCap className="w-8 h-8 shrink-0" /><span className="flex-1"><span className="block font-extrabold text-lg">Aprender a jugar</span>
          <span className="block text-sm text-stone-600 dark:text-slate-400">Niveles y ejercicios en el tablero · {hechas} de {LECCIONES.length} lecciones</span></span><span aria-hidden="true">→</span></button>
    </>}
  </Frame>;
}
