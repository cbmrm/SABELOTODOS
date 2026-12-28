/* La foto de una pregunta de «¿Dónde estoy?», con su autor y licencia. El enlace a la página de la foto solo sale
   después de contestar, porque su nombre suele decir la respuesta. */
import { useState } from 'react';
import { conFoto, rutaFoto, fotoCargada } from './fotos.js';
import { CREDITOS } from './data_fotos_cred.js';

export function Foto({ id, resuelta }) {
  const [fallo, setFallo] = useState(0);
  if (!conFoto(id)) return null;
  const [autor, licencia, pagina] = CREDITOS[id] || [];
  return <figure className="relative mt-4">
    <div className="rounded-2xl overflow-clip bg-black/25 aspect-[4/3] max-h-[46vh] mx-auto w-full grid place-items-center">
      {fallo % 2 ? <button type="button" onClick={() => setFallo(fallo + 1)} className="px-4 min-h-12 rounded-xl bg-white text-slate-900 font-bold text-sm">No se ha cargado la foto. Reintentar</button>
        : <img key={fallo} src={rutaFoto(id)} alt="Foto de la pregunta" onLoad={() => fotoCargada(id)} onError={() => setFallo(fallo + 1)} className="w-full h-full object-contain" />}
    </div>
    {autor && <figcaption className="mt-1 text-[11px] opacity-70 text-right break-words">
      {resuelta ? <a href={pagina} target="_blank" rel="noreferrer" className="underline">Foto: {autor} · {licencia}</a> : <>Foto: {autor} · {licencia}</>}
    </figcaption>}
  </figure>;
}
