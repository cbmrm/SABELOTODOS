import React, { useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { NIVELES, LECCIONES, PIEZAS, estrellas } from './ajedrez.js';
import { bumpStreak } from './aprender.js';
import { dayKey } from './progress.js';
import { sfx } from './core.js';
import { CARD, BTN, PAPER, SERIF, Kicker, Back, Stars } from './Aprender.jsx';

/* piezas dibujadas para la web (viewBox 45×45): misma silueta para los dos bandos, cambia el relleno */
const FORMA = {
  p: <><circle cx="22.5" cy="13" r="6" /><path d="M17 20h11l-2 4c1 5 3 8 6 11H13c3-3 5-6 6-11z" /></>,
  r: <path d="M11 9h6v5h3V9h5v5h3V9h6v11l-4 3v8l3 4H15l3-4v-8l-4-3z" />,
  n: <><path d="M14 36c0-9 8-10 8-17l-8 5-5-3 3-8 8-6 1-4 4 4c9 3 12 12 10 29z" /></>,
  b: <><circle cx="22.5" cy="7" r="3" /><path d="M22.5 10c7 5 10 10 8 15l-3 4 3 7H15l3-7-3-4c-2-5 1-10 7.500-15z" /></>,
  q: <><path d="M13 35l-4-23 8 9 5.500-13 5.500 13 8-9-4 23z" /><circle cx="9" cy="10" r="3" /><circle cx="22.500" cy="6.500" r="3" /><circle cx="36" cy="10" r="3" /></>,
  k: <><path d="M20 4h5v4h4v5h-4v4h-5v-4h-4V8h4z" /><path d="M14 36l-4-14c4-7 10-5 12.500-1 2.500-4 8.500-6 12.500 1l-4 14z" /></>,
};
export function Pieza({ t, c, className = 'w-full h-full' }) {
  const claro = c === 'w', tinta = claro ? '#111' : '#FFFDF5';
  return <svg viewBox="0 0 45 45" className={`${className}`} aria-hidden="true">
    <g fill={claro ? '#FFFDF5' : '#2B2B40'} stroke="#111" strokeWidth="2.200" strokeLinejoin="round" strokeLinecap="round">{FORMA[t]}<rect x="11" y="36" width="23" height="5" rx="2" /></g>
    {t === 'b' && <path d="M22.500 16v9M18.500 20.500h8" stroke={tinta} strokeWidth="2" />}
    {t === 'n' && <circle cx="19.500" cy="13" r="1.600" fill={tinta} />}
  </svg>;
}

const COLS = 'abcdefgh';
export function Tablero({ game, flip, onTap, sel, puntos = [], marcas = {}, last = [] }) {
  const filas = flip ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1], cols = flip ? [...COLS].reverse() : [...COLS];
  return <div className="grid grid-cols-8 w-full max-w-[420px] mx-auto aspect-square border-[3px] border-[#111] rounded-xl overflow-hidden shadow-[4px_4px_0_#111] select-none" role="grid" aria-label="Tablero de ajedrez">
    {filas.map((r, y) => cols.map((f, x) => { const s = f + r, p = game.get(s), oscura = (COLS.indexOf(f) + r) % 2 === 1;
      const bg = marcas[s] || (sel === s ? '#FFD23F' : last.includes(s) ? '#FFE58A' : oscura ? '#6FBF73' : '#FFF3D6');
      return <button type="button" key={s} data-casilla={s} onClick={() => onTap(s)} aria-label={s + (p ? `, ${PIEZAS[p.type]} ${p.color === 'w' ? 'blanco' : 'negro'}` : '')} className="relative aspect-square min-w-0 p-0" style={{ background: bg }}>
        {p && <span className="absolute inset-[3%]"><Pieza t={p.type} c={p.color} /></span>}
        {puntos.includes(s) && <span className={`absolute rounded-full pointer-events-none ${p ? 'inset-[4%] border-4 border-[#111]/45' : 'inset-[36%] bg-[#111]/45'}`} />}
        {x === 0 && <span className="absolute left-0.5 top-0 text-[9px] font-bold text-[#111]/70 pointer-events-none">{r}</span>}
        {y === 7 && <span className="absolute right-0.5 bottom-0 text-[9px] font-bold text-[#111]/70 pointer-events-none">{f}</span>}
      </button>; }))}
  </div>;
}

/* un ejercicio: marcar casillas o hacer la jugada */
function Ejercicio({ e, sonido, onFallo, onSigue, ultimo }) {
  const [game, setGame] = useState(() => new Chess(e.fen));
  const [sel, setSel] = useState(null); const [marcadas, setMarcadas] = useState([]);
  const [hecho, setHecho] = useState(false); const [msg, setMsg] = useState(''); const [pista, setPista] = useState(false);
  const [last, setLast] = useState([]); const [corona, setCorona] = useState(null);
  const turno = useMemo(() => new Chess(e.fen).turn(), [e]);
  const casillas = e.goal === 'casillas';
  const destinos = useMemo(() => casillas ? [...new Set(new Chess(e.fen).moves({ square: e.from, verbose: true }).map(m => m.to))] : [], [e]);
  const legales = sel && !hecho ? game.moves({ square: sel, verbose: true }) : [];
  const fallo = t => { setMsg(t); onFallo(); sfx('bad', sonido); };
  const acierto = () => { setHecho(true); setMsg(''); sfx('ok', sonido); };
  const jugar = m => { setCorona(null); setSel(null);
    if (!e.sol.includes(m.san)) return fallo('Esa jugada es legal, pero no es la que buscamos. Prueba otra.');
    const g = new Chess(e.fen); g.move(m.san); setGame(g); setLast([m.from, m.to]); acierto(); };
  const tap = s => {
    if (hecho) return;
    if (casillas) { if (s !== e.from) { setMsg(''); setMarcadas(v => v.includes(s) ? v.filter(x => x !== s) : [...v, s]); } return; }
    const ms = legales.filter(m => m.to === s);
    if (ms.length > 1) return setCorona(ms);
    if (ms.length) return jugar(ms[0]);
    const p = game.get(s); setCorona(null); setMsg(''); setSel(p && p.color === turno && s !== sel ? s : null);
  };
  const comprobar = () => {
    const mal = marcadas.filter(s => !destinos.includes(s)).length, faltan = destinos.filter(s => !marcadas.includes(s)).length;
    if (!mal && !faltan) return acierto();
    fallo([mal && `Sobran ${mal}`, faltan && `faltan ${faltan}`].filter(Boolean).join(' y ').replace(/^f/, 'F') + '. Toca para corregir.');
  };
  const marcas = casillas ? { [e.from]: '#FFD23F', ...Object.fromEntries(marcadas.map(s => [s, '#8FD3FF'])) } : {};
  return <div className="space-y-3">
    <p className="font-bold text-lg">{e.t}</p>
    <p className="text-sm">{casillas ? 'Toca las casillas y pulsa Comprobar.' : `Juegas con ${turno === 'w' ? 'blancas' : 'negras'}. Toca tu pieza y después la casilla.`}</p>
    <Tablero game={game} flip={turno === 'b'} onTap={tap} sel={sel} puntos={legales.map(m => m.to)} marcas={marcas} last={last} />
    {corona && <div className={`${CARD} p-3`}><p className="font-bold mb-2">¿En qué se convierte el peón?</p><div className="grid grid-cols-4 gap-2">{corona.map(m =>
      <button type="button" key={m.promotion} aria-label={PIEZAS[m.promotion]} onClick={() => jugar(m)} className="aspect-square rounded-xl border-2 border-[#111] bg-[#FFF3D6] p-1"><Pieza t={m.promotion} c={turno} /></button>)}</div></div>}
    <div aria-live="polite">{msg && <p className="font-bold rounded-2xl border-2 border-[#111] bg-[#FF8F6B] p-3">{msg}</p>}
      {hecho && <p className="font-bold rounded-2xl border-2 border-[#111] bg-[#9BE38A] p-3">¡Bien! {e.ok}</p>}
      {pista && !hecho && <p className="text-sm rounded-2xl border-2 border-[#111] bg-white p-3">{e.pista}</p>}</div>
    {hecho ? <button type="button" onClick={onSigue} className={`${BTN} !bg-[#111] !text-white`}>{ultimo ? 'Terminar lección' : 'Siguiente'}</button>
      : <div className="flex gap-2">
        {casillas && <button type="button" onClick={comprobar} className={`${BTN} bg-[#FFD23F]`}>Comprobar</button>}
        {e.pista && <button type="button" onClick={() => { setPista(true); onFallo(); }} className={`${BTN} bg-white`}>Pista</button>}
        {casillas ? <button type="button" onClick={() => { onFallo(); setMarcadas(destinos); setMsg(''); setHecho(true); }} className={`${BTN} bg-white`}>Enséñamelo</button>
          : <button type="button" onClick={() => { onFallo(); const g = new Chess(e.fen); const m = g.move(e.sol[0]); setGame(g); setLast([m.from, m.to]); setSel(null); setCorona(null); setMsg(''); setHecho(true); }} className={`${BTN} bg-white`}>Enséñamelo</button>}
      </div>}
  </div>;
}

function Leccion({ l, st, set, back, next }) {
  const [i, setI] = useState(-1); const [fallos, setFallos] = useState(0);
  const top = () => window.scrollTo({ top: 0 });
  const sigue = () => { if (i + 1 >= l.ej.length) set(s => { const n = estrellas(fallos), prev = s.learn?.ajedrez?.[l.id]?.stars || 0;
      return { ...s, learn: { ...(s.learn || {}), ajedrez: { ...(s.learn?.ajedrez || {}), [l.id]: { stars: Math.max(prev, n), d: dayKey() } } }, streak: bumpStreak(s.streak) }; });
    setI(i + 1); top(); };
  return <div className="space-y-4 max-w-md mx-auto"><Back onClick={back}>Aula de ajedrez</Back>
    <p className="text-sm font-bold">{l.t}{i >= 0 && i < l.ej.length ? ` · Ejercicio ${i + 1} de ${l.ej.length}` : ''}</p>
    {i < 0 ? <div className={`${CARD} p-5 space-y-3`}><div className="w-20 h-20 mx-auto"><Pieza t={l.ico} c="w" /></div>
        <h1 className="text-3xl font-black text-center" style={SERIF}>{l.t}</h1>{l.texto.map(p => <p key={p} className="leading-relaxed" style={SERIF}>{p}</p>)}
        <button type="button" onClick={() => { setI(0); top(); }} className={`${BTN} !bg-[#111] !text-white`}>Practicar en el tablero</button></div>
      : i < l.ej.length ? <Ejercicio key={l.id + i} e={l.ej[i]} sonido={st.sound} onFallo={() => setFallos(f => f + 1)} onSigue={sigue} ultimo={i + 1 === l.ej.length} />
      : <div className={`${CARD} p-5 text-center space-y-3`}><p className="font-display text-3xl font-extrabold">Lección hecha</p><Stars n={estrellas(fallos)} />
        {next && <button type="button" onClick={next.go} className={`${BTN} bg-[#FFD23F]`}>Siguiente: {next.t}</button>}
        <button type="button" onClick={back} className={`${BTN} bg-white`}>Ver todas las lecciones</button></div>}
  </div>;
}

export default function Ajedrez({ st, set, back }) {
  const [id, setId] = useState(null);
  const done = st.learn?.ajedrez || {};
  const open = x => { setId(x); window.scrollTo({ top: 0 }); };
  const k = LECCIONES.findIndex(l => l.id === id), sig = LECCIONES[k + 1];
  if (k >= 0) return <Leccion key={id} l={LECCIONES[k]} st={st} set={set} back={() => open(null)} next={sig && { t: sig.t, go: () => open(sig.id) }} />;
  const hechas = LECCIONES.filter(l => done[l.id]).length, pendiente = LECCIONES.find(l => !done[l.id]);
  return <div className={`${PAPER} p-4 sm:p-7 space-y-5`}>
    <Back onClick={back}>Aprender</Back>
    <header className="text-center border-b-4 border-double border-[#111] pb-3"><Kicker>De cero a tu primera partida</Kicker>
      <h1 className="text-4xl sm:text-5xl font-black" style={SERIF}>Aula de ajedrez</h1>
      <p className="text-sm font-semibold mt-1">{hechas} de {LECCIONES.length} lecciones hechas</p></header>
    {pendiente && <button type="button" onClick={() => open(pendiente.id)} className={`${BTN} bg-[#FFD23F] max-w-md mx-auto block`}>{hechas ? 'Seguir' : 'Empezar'}: {pendiente.t}</button>}
    <div className="grid md:grid-cols-2 gap-5">{NIVELES.map((n, i) => <section key={n.id} className={`${CARD} overflow-hidden self-start`}>
      <header className="p-3 border-b-[3px] border-[#111]" style={{ background: n.col }}><Kicker>Nivel {i + 1}</Kicker><h2 className="text-xl font-black" style={SERIF}>{n.t}</h2><p className="text-sm">{n.d}</p></header>
      <ul>{n.lecciones.map(l => <li key={l.id} className="border-b border-[#111]/25 last:border-0"><button type="button" onClick={() => open(l.id)} className="w-full min-h-12 px-3 py-1.5 flex items-center gap-2 text-left font-semibold">
        <span className="w-8 h-8 shrink-0"><Pieza t={l.ico} c="w" /></span><span className="flex-1">{l.t}</span>{done[l.id] ? <Stars n={done[l.id].stars} /> : <span aria-hidden="true">→</span>}</button></li>)}</ul></section>)}</div>
  </div>;
}
