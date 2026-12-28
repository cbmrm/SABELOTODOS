#!/usr/bin/env python3
"""Fotos de «¿Dónde estoy?» desde Wikimedia Commons (solo licencias libres).
Usa las páginas normales de Commons (categoría o galería de cada sitio), despacio, como pide su robots.txt.
  python3 tools/fotos.py candidatas <carpeta> [ids…]   miniaturas y una fila por pregunta para elegir
  python3 tools/fotos.py bajar <carpeta> [ids…]        baja el archivo elegido (tools/fotos.json) a ../fotos/
En AGENTE_FOTOS va la identificación que pide Wikimedia (nombre y contacto). Necesita Pillow."""
import io, json, os, re, sys, time, html, urllib.parse, urllib.request, urllib.error
from PIL import Image, ImageDraw, ImageOps

AQUI = os.path.dirname(os.path.abspath(__file__))
LISTA = os.path.join(AQUI, 'fotos.json')
WEB = 'https://commons.wikimedia.org/wiki/'
AGENTE = os.environ.get('AGENTE_FOTOS', 'SabelotodosFotos/1.0 (juego de preguntas)')
LIBRE = re.compile(r'^(cc0|cc[ -]by([ -]sa)?\b.*|public domain|pd\b.*|attribution|fal)', re.I)

def pedir(url):
    for intento in range(6):
        time.sleep(5 if '/wiki/' in url else 1.5)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': AGENTE}), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or intento == 5: raise
            time.sleep(max(int(e.headers.get('Retry-After') or 0), 20 * (intento + 1)))

def texto(t):
    return ' '.join(html.unescape(re.sub(r'<[^>]+>', ' ', re.sub(r'(?s)<(style|script)[^>]*>.*?</\1>', ' ', t or ''))).split())

def miniaturas(pagina):
    """[(nombre de archivo, url de la miniatura)] de una categoría o galería, en el orden de la página."""
    h = pedir(WEB + urllib.parse.quote(pagina.replace(' ', '_'), safe=":/(),'")).decode()
    out, vistos = [], set()
    for src in re.findall(r'src="(https://thumb\.wikimedia\.org/wikipedia/commons/thumb/[^"?]+)', h):
        partes = src.split('/')
        nombre = urllib.parse.unquote(partes[-2])
        if nombre.lower().endswith(('.jpg', '.jpeg')) and nombre not in vistos:
            vistos.add(nombre); out.append((nombre, src))
    return out

def ancho(url, px):
    base, ultimo = url.rsplit('/', 1)
    return base + '/' + re.sub(r'^\d+px-', f'{px}px-', ultimo)

def candidatas(carpeta, ids, lista):
    os.makedirs(carpeta, exist_ok=True)
    ruta = os.path.join(carpeta, 'candidatas.json')
    todo = json.load(open(ruta)) if os.path.exists(ruta) else {}
    for rid in ids:
        if todo.get(rid): continue
        res = []
        for pagina in lista[rid]['paginas']:
            try: res += [m for m in miniaturas(pagina) if m[0] not in [x[0] for x in res]]
            except urllib.error.HTTPError as e: print(rid, pagina, e.code, flush=True)
            if len(res) >= 6: break
        fila = Image.new('RGB', (1560, 215), 'white'); d = ImageDraw.Draw(fila); buenas = []
        for nombre, url in res[:6]:
            try: im = Image.open(io.BytesIO(pedir(url))).convert('RGB')
            except Exception as e: print(rid, nombre, e, flush=True); continue
            k = len(buenas); buenas.append([nombre, url])
            mini = ImageOps.contain(im, (254, 195)); fila.paste(mini, (k * 260 + 3, 17))
            d.text((k * 260 + 3, 3), f'{rid} [{k}]', fill='black')
        fila.save(os.path.join(carpeta, f'fila-{rid}.jpg'), quality=85)
        todo[rid] = buenas; json.dump(todo, open(ruta, 'w'), ensure_ascii=False, indent=1)
        print(rid, len(buenas), flush=True)

def ficha(nombre):
    """(autor, licencia, página) según la ficha del archivo."""
    pagina = WEB + 'File:' + urllib.parse.quote(nombre.replace(' ', '_'), safe="(),'")
    h = pedir(pagina).decode().replace('&#95;', '_')
    lics = [texto(x) for x in re.findall(r'class="licensetpl_short"[^>]*>(.*?)</span>', h, re.S)]
    lic = next((x for x in lics if LIBRE.match(x)), lics[0] if lics else '')   # con doble licencia, la de Creative Commons
    autor = re.search(r'id="fileinfotpl_aut"[^>]*>.*?</td>\s*<td[^>]*>(.*?)</td>', h, re.S) or re.search(r'class="licensetpl_attr"[^>]*>(.*?)</span>', h, re.S)
    autor = texto(autor.group(1)) if autor else ''
    return autor, lic, pagina

def bajar(carpeta, ids, lista):
    destino = os.path.join(AQUI, '..', '..', 'fotos'); os.makedirs(destino, exist_ok=True)
    js = os.path.join(AQUI, '..', 'src', 'data_fotos_cred.js')
    base = open(js).read()
    cred = json.loads(re.search(r'CREDITOS = (\{.*\});', base, re.S).group(1))
    cand = json.load(open(os.path.join(carpeta, 'candidatas.json')))
    for rid in ids:
        nombre = lista[rid].get('archivo')
        if not nombre: print(rid, 'sin archivo elegido'); continue
        url = next((u for n, u in cand.get(rid, []) if n == nombre), None)
        if not url: print(rid, 'no está entre las candidatas'); continue
        autor, lic, pagina = ficha(nombre)
        if not autor or not LIBRE.match(lic): print(rid, 'REVISAR licencia o autor:', repr(autor), repr(lic), pagina); continue
        try: datos = pedir(ancho(url, 960))
        except urllib.error.HTTPError: datos = pedir(ancho(url, 500))
        im = ImageOps.exif_transpose(Image.open(io.BytesIO(datos))).convert('RGB')
        im.thumbnail((900, 900))
        im.save(os.path.join(destino, rid + '.webp'), 'WEBP', quality=68, method=6)
        cred[rid] = [autor[:60], lic, pagina]
        print(rid, os.path.getsize(os.path.join(destino, rid + '.webp')) // 1024, 'KB', lic, autor[:60], flush=True)
        cuerpo = '{\n' + ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in sorted(cred.items())) + '\n}'
        open(js, 'w').write(base[:base.index('export const CREDITOS')] + f'export const CREDITOS = {cuerpo};\n')

if __name__ == '__main__':
    lista = json.load(open(LISTA))
    modo, carpeta, ids = sys.argv[1], sys.argv[2], sys.argv[3:] or list(lista)
    {'candidatas': candidatas, 'bajar': bajar}[modo](carpeta, ids, lista)
