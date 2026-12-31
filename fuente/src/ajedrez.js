// Aula de ajedrez: niveles, lecciones y ejercicios.
// Las soluciones (sol) NO van de memoria: tests/ajedrez.test.mjs comprueba con las reglas (chess.js)
// que cada posición es legal y que sol son exactamente las jugadas que cumplen lo que se pide (goal).
// goal: casillas (marcar destinos) · mate · gana (gana material contra la mejor defensa, `min` peones)
//       rey/tapa/come (salir de jaque así) · enroque · alpaso · corona · parar (frena el mate y ataca la dama)
export const PIEZAS = { p: 'peón', n: 'caballo', b: 'alfil', r: 'torre', q: 'dama', k: 'rey' };

export const NIVELES = [
  { id: 'n1', t: 'Las piezas', d: 'Cómo se mueve y cómo captura cada una', col: '#FFD23F', lecciones: [
    { id: 'torre', t: 'La torre', ico: 'r', texto: [
      'La torre va en línea recta: hacia arriba, abajo, izquierda o derecha, las casillas que quiera.',
      'No salta. Si hay una pieza tuya, se para antes; si es del rival, puede capturarla ocupando su casilla.'],
      ej: [
        { goal: 'casillas', from: 'd4', fen: '7k/8/3P4/8/3R1p2/8/8/K7 w - - 0 1', t: 'Marca todas las casillas a las que puede ir la torre.', ok: 'La torre choca con tu peón y puede capturar el negro, pero no pasar de él.' },
        { goal: 'gana', min: 3, fen: '4k3/8/8/1p6/n2R3b/8/8/4K3 w - - 0 1', sol: ['Rxh4'], t: 'Captura la pieza que sale gratis.', pista: 'Mira qué pieza negra está protegida por un peón.', ok: 'El alfil no tenía defensa. El caballo sí: el peón habría comido tu torre.' }] },
    { id: 'alfil', t: 'El alfil', ico: 'b', texto: [
      'El alfil va en diagonal, las casillas que quiera, sin saltar.',
      'Siempre pisa el mismo color: el que empieza en casilla clara no toca nunca una oscura. Por eso cada bando tiene dos.'],
      ej: [
        { goal: 'casillas', from: 'c4', fen: '7k/8/4p3/8/2B5/8/4P3/K7 w - - 0 1', t: 'Marca todas las casillas a las que puede ir el alfil.', ok: 'Cuatro diagonales, parando ante tu peón y capturando el del rival.' },
        { goal: 'gana', min: 3, fen: '7k/6p1/8/3r4/8/1B6/8/6K1 w - - 0 1', sol: ['Bxd5'], t: 'Captura la torre negra con el alfil.', pista: 'Sigue la diagonal que sube hacia la derecha.', ok: 'La torre no estaba defendida: la ganas entera.' }] },
    { id: 'dama', t: 'La dama', ico: 'q', texto: [
      'La dama junta torre y alfil: recta o diagonal, las casillas que quiera, sin saltar.',
      'Es la pieza más fuerte (vale unos 9 puntos), así que no conviene regalarla por una de menos valor.'],
      ej: [
        { goal: 'casillas', from: 'b2', fen: '6k1/8/8/8/1p6/8/PQ1P4/K7 w - - 0 1', t: 'Marca todas las casillas a las que puede ir la dama.', ok: 'Tus peones y tu rey le cortan el paso por varios lados.' },
        { goal: 'gana', min: 5, fen: '4k3/8/2p5/1n6/8/8/1Q4r1/4K3 w - - 0 1', sol: ['Qxg2'], t: 'La dama puede capturar dos piezas. Elige la buena.', pista: 'Antes de capturar, mira quién defiende.', ok: 'La torre estaba sola. El caballo tenía un peón detrás.' }] },
    { id: 'rey', t: 'El rey', ico: 'k', texto: [
      'El rey avanza una sola casilla en cualquier dirección.',
      'No puede ponerse donde una pieza rival lo ataque. Por eso los dos reyes nunca se tocan.'],
      ej: [
        { goal: 'casillas', from: 'e4', fen: '8/8/4k3/8/4K3/8/7r/8 w - - 0 1', t: 'Marca todas las casillas a las que puede ir tu rey.', ok: 'Las casillas de la fila 5 están pegadas al otro rey, así que no puede entrar en ellas.' },
        { goal: 'casillas', from: 'e1', fen: '3r3k/8/8/8/8/8/8/4K3 w - - 0 1', t: '¿A qué casillas puede ir tu rey? Cuidado con la torre.', ok: 'La columna d está prohibida: la torre la domina.' }] },
    { id: 'caballo', t: 'El caballo', ico: 'n', texto: [
      'El caballo salta en «L»: dos casillas en una dirección y una hacia un lado.',
      'Es la única pieza que salta por encima de las demás. En cada salto cambia de color de casilla.'],
      ej: [
        { goal: 'casillas', from: 'd4', fen: '7k/8/8/2ppp3/2pNP3/2PPP3/8/K7 w - - 0 1', t: 'El caballo está rodeado. Marca adónde puede saltar.', ok: 'Aunque esté encerrado, salta por encima de todos.' },
        { goal: 'gana', min: 5, fen: '4k3/8/3q4/8/4N3/8/8/4K3 w - - 0 1', sol: ['Nxd6+'], t: 'Captura la dama con el caballo.', pista: 'Dos arriba y una a la izquierda.', ok: '¡Dama fuera! Y con jaque.' }] },
    { id: 'peon', t: 'El peón', ico: 'p', texto: [
      'El peón solo avanza. Una casilla, o dos si todavía está en su fila de salida.',
      'No captura de frente: captura en diagonal, una casilla hacia delante.'],
      ej: [
        { goal: 'casillas', from: 'e2', fen: '7k/8/8/8/8/3p1p2/4P3/K7 w - - 0 1', t: 'Marca todo lo que puede hacer este peón.', ok: 'Avanzar uno o dos, o capturar en cualquiera de las dos diagonales.' },
        { goal: 'casillas', from: 'd4', fen: '7k/8/8/2rpn3/3P4/8/8/K7 w - - 0 1', t: '¿Y este? Fíjate en lo que tiene delante.', ok: 'Está frenado de frente, pero captura en diagonal a la torre o al caballo.' }] },
  ] },
  { id: 'n2', t: 'Jaque y mate', d: 'El objetivo de la partida', col: '#FF9ECB', lecciones: [
    { id: 'jaque', t: 'Salir del jaque', ico: 'k', texto: [
      'Tu rey está en jaque cuando una pieza rival lo ataca. Tienes que resolverlo en esa misma jugada.',
      'Hay tres formas: mover el rey, tapar con otra pieza o capturar a la que da jaque. Si ninguna es posible, es jaque mate.'],
      ej: [
        { goal: 'come', fen: '4r1k1/5ppp/3N4/8/8/8/5PPP/4K3 w - - 0 1', sol: ['Nxe8'], t: 'Te dan jaque. Captura a la pieza atacante.', pista: 'Tu caballo llega de un salto.', ok: 'Capturar al atacante acaba con el jaque.' },
        { goal: 'tapa', fen: '4r1k1/5ppp/8/8/8/8/3B1PPP/4K3 w - - 0 1', sol: ['Be3'], t: 'Tapa el jaque con tu alfil.', pista: 'Pon el alfil entre la torre y tu rey.', ok: 'El alfil se interpone en la columna y el rey queda a salvo.' },
        { goal: 'rey', fen: '4r1k1/5ppp/8/8/8/8/3P1P1P/4K3 w - - 0 1', sol: ['Kd1', 'Kf1'], t: 'Ahora solo queda mover el rey.', pista: 'Sal de la columna de la torre.', ok: 'El rey sale de la línea de ataque.' }] },
    { id: 'mate1', t: 'Mate en una', ico: 'q', texto: [
      'Jaque mate: el rey está atacado y no hay manera de salvarlo. La partida termina ahí.',
      'Antes de dar mate, repasa las tres salidas del rival: huir, tapar o capturar.'],
      ej: [
        { goal: 'mate', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', sol: ['Rd8#'], t: 'Da mate con la torre.', pista: 'Sus propios peones encierran al rey.', ok: 'El «mate del pasillo». Uno de los más comunes.' },
        { goal: 'mate', fen: '7k/8/5K2/8/8/8/6Q1/8 w - - 0 1', sol: ['Qg7#'], t: 'Da mate con la dama, apoyada por tu rey.', pista: 'Pega la dama al rey rival, donde tu rey la proteja.', ok: 'El rey negro no puede capturarla porque tu rey la defiende.' },
        { goal: 'mate', fen: 'k7/7R/8/8/8/8/6R1/6K1 w - - 0 1', sol: ['Rg8#'], t: 'Mate con las dos torres.', pista: 'Una torre ya le corta la fila 7.', ok: 'Una torre encierra y la otra remata: la «escalera».' },
        { goal: 'mate', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', sol: ['Nf7#'], t: 'Da mate con el caballo.', pista: 'El rey está enterrado entre sus piezas.', ok: 'El «mate de la coz»: al rey lo ahogan sus propias piezas y el caballo salta.' }] },
    { id: 'ahogado', t: 'No ahogues al rey', ico: 'k', texto: [
      'Si le toca al rival, no está en jaque y no tiene ninguna jugada legal, es rey ahogado: tablas (empate).',
      'Cuando vayas ganando, comprueba siempre que le dejas una jugada… o que es mate.'],
      ej: [
        { goal: 'mate', fen: '7k/8/6K1/8/8/8/5Q2/8 w - - 0 1', sol: ['Qf8#'], t: 'Da mate. Ojo: hay una jugada que ahoga.', pista: 'Con la dama en f7, el rey quedaría sin jugadas y sin jaque. Busca un jaque.', ok: 'Mate. Si hubieras jugado dama a f7, habría sido tablas.' },
        { goal: 'mate', fen: 'k7/8/2K5/8/8/8/8/1Q6 w - - 0 1', sol: ['Qb7#'], t: 'Otra igual: mate, sin ahogar.', pista: 'Arrima la dama con la ayuda de tu rey.', ok: 'Mate. El rey no puede comer la dama porque está defendida.' }] },
  ] },
  { id: 'n3', t: 'Jugadas especiales', d: 'Enroque, captura al paso y coronación', col: '#8FD3FF', lecciones: [
    { id: 'enroque', t: 'El enroque', ico: 'k', texto: [
      'Es la única jugada en la que mueves dos piezas: el rey avanza dos casillas hacia una torre y la torre salta al otro lado.',
      'Solo vale si ni el rey ni esa torre se han movido, no hay nada en medio y el rey no está en jaque, ni pasa o acaba en una casilla atacada.',
      'Para hacerlo, toca el rey y después la casilla dos pasos al lado.'],
      ej: [
        { goal: 'enroque', fen: '4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1', sol: ['O-O'], t: 'Haz el enroque corto.', pista: 'El rey va de e1 a g1.', ok: 'El rey queda resguardado tras los peones y la torre sale a jugar.' },
        { goal: 'enroque', fen: '4k3/8/8/8/8/8/PPP5/R3K3 w Q - 0 1', sol: ['O-O-O'], t: 'Ahora el enroque largo.', pista: 'El rey va de e1 a c1.', ok: 'En el largo la torre recorre tres casillas.' }] },
    { id: 'alpaso', t: 'Capturar al paso', ico: 'p', texto: [
      'Si un peón rival avanza dos casillas y queda justo al lado de uno tuyo, puedes capturarlo como si hubiera avanzado solo una.',
      'Solo puedes hacerlo en la jugada inmediata. Después se pierde el derecho.'],
      ej: [
        { goal: 'alpaso', fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', sol: ['exd6'], t: 'El peón negro acaba de saltar de d7 a d5. Captúralo al paso.', pista: 'Mueve tu peón en diagonal a d6.', ok: 'Tu peón va a d6 y el peón negro de d5 desaparece.' },
        { goal: 'alpaso', fen: '4k3/8/8/8/1Pp5/8/8/4K3 b - b3 0 1', sol: ['cxb3'], t: 'Ahora juegas con negras. El peón blanco acaba de saltar a b4.', pista: 'Tu peón va a b3.', ok: 'Igual para los dos bandos.' }] },
    { id: 'corona', t: 'La coronación', ico: 'q', texto: [
      'Cuando un peón llega a la última fila se convierte en dama, torre, alfil o caballo. Tú eliges.',
      'Casi siempre interesa la dama, pero a veces un caballo consigue algo que la dama no puede.'],
      ej: [
        { goal: 'corona', fen: '8/4P2k/8/8/8/8/8/4K3 w - - 0 1', sol: ['e8=Q', 'e8=R', 'e8=B', 'e8=N'], t: 'Corona el peón y elige pieza.', ok: 'Con dama o torre ya puedes dar mate más adelante. Con un solo alfil o caballo serían tablas.' },
        { goal: 'gana', min: 10, fen: '8/2q1P1k1/8/8/8/8/P7/6K1 w - - 0 1', sol: ['e8=N+'], t: 'Esta vez la dama no es la mejor. ¿Qué pieza eliges?', pista: 'Busca una pieza que dé jaque al rey y ataque la dama a la vez.', ok: 'El caballo da jaque al rey y ataca la dama: la ganas a la siguiente.' }] },
  ] },
  { id: 'n4', t: 'Trucos', d: 'Jugadas para ganar piezas', col: '#C3A6FF', lecciones: [
    { id: 'horquilla', t: 'La horquilla', ico: 'n', texto: [
      'Una horquilla es atacar dos cosas a la vez. El rival solo puede salvar una.',
      'El caballo es el maestro, pero cualquier pieza puede hacerla, hasta un peón.'],
      ej: [
        { goal: 'gana', min: 4, fen: 'r3k3/8/8/1N6/8/8/7P/4K3 w - - 0 1', sol: ['Nc7+'], t: 'Ataca al rey y a la torre a la vez.', pista: 'Busca un salto de caballo con jaque.', ok: 'El rey tiene que moverse y el caballo se lleva la torre.' },
        { goal: 'gana', min: 2, fen: '4k3/8/8/2n1b3/8/2P5/3PK3/8 w - - 0 1', sol: ['d4'], t: 'Horquilla con un peón.', pista: 'Un peón puede atacar dos casillas en diagonal.', ok: 'Caballo y alfil atacados: uno de los dos cae a cambio de un peón.' },
        { goal: 'gana', min: 3, fen: '6k1/6p1/8/r7/8/8/6PP/3Q2K1 w - - 0 1', sol: ['Qd8+'], t: 'Con la dama: jaque y ataque a la torre.', pista: 'Busca un jaque desde donde la dama también mire a a5.', ok: 'La dama ataca en dos direcciones y la torre no se salva.' }] },
    { id: 'clavada', t: 'La clavada', ico: 'b', texto: [
      'Una pieza está clavada cuando no puede (o no le conviene) moverse porque detrás hay algo más valioso.',
      'El truco suele ser atacar esa pieza clavada con algo barato, como un peón.'],
      ej: [
        { goal: 'gana', min: 2, fen: '4k3/1p6/2n5/1B6/3P4/8/8/4K3 w - - 0 1', sol: ['d5'], t: 'El caballo está clavado por tu alfil. Atácalo con el peón.', pista: 'El caballo no puede moverse: detrás está su rey.', ok: 'El caballo no puede huir y lo ganas por un peón.' },
        { goal: 'gana', min: 3, fen: '4k3/8/8/4q3/8/8/5PPP/3R1K2 w - - 0 1', sol: ['Re1'], t: 'Clava la dama contra su rey.', pista: 'Pon la torre en la misma columna que la dama y el rey.', ok: 'La dama no puede apartarse: como mucho se cambia por tu torre, y sales ganando.' }] },
    { id: 'enfilada', t: 'La enfilada', ico: 'r', texto: [
      'Es la clavada al revés: atacas primero a la pieza valiosa y, cuando se aparta, capturas la de detrás.',
      'Funciona con dama, torre y alfil, las piezas que atacan en línea.'],
      ej: [
        { goal: 'gana', min: 5, fen: '3q4/8/8/3k4/8/8/6K1/7R w - - 0 1', sol: ['Rd1+'], t: 'Enfila al rey y gana la dama.', pista: 'Rey y dama están en la misma columna.', ok: 'Cuando el rey se aparta, la torre captura la dama.' },
        { goal: 'gana', min: 5, fen: '6q1/8/8/3k4/8/1P6/7K/5B2 w - - 0 1', sol: ['Bc4+'], t: 'Ahora enfila con el alfil.', pista: 'Rey y dama comparten diagonal.', ok: 'El rey sale de la diagonal y el alfil se lleva la dama.' }] },
    { id: 'descubierta', t: 'El ataque descubierto', ico: 'b', texto: [
      'Al apartar una pieza se abre la línea de otra que estaba detrás. Son dos ataques en una sola jugada.',
      'Si la pieza que se destapa da jaque, la que se ha movido puede capturar casi lo que quiera.'],
      ej: [
        { goal: 'gana', min: 5, fen: '4k3/8/8/1q6/4N3/8/8/4R1K1 w - - 0 1', sol: ['Nc3+', 'Nd6+'], t: 'Aparta el caballo: jaque de la torre y ataque a la dama.', pista: 'El caballo tiene que acabar atacando a b5.', ok: 'Doble jaque o jaque descubierto: el rey debe responder y la dama cae.' }] },
  ] },
  { id: 'n5', t: 'Tu primera partida', d: 'Cómo empezar y evitar el mate rápido', col: '#9BE38A', lecciones: [
    { id: 'apertura', t: 'Empezar bien', ico: 'p', texto: [
      'Tres ideas para los primeros movimientos: pon peones en el centro, saca caballos y alfiles, y enroca pronto.',
      'No saques la dama demasiado pronto ni muevas la misma pieza varias veces sin motivo.',
      'Cuánto vale cada pieza, como guía: peón 1, caballo 3, alfil 3, torre 5, dama 9.'],
      ej: [
        { goal: 'casillas', from: 'g1', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1', t: 'Saca el caballo de g1: ¿adónde puede ir?', ok: 'La mejor suele ser f3: mira al centro y ataca el peón de e5. En el borde (h3) controla menos casillas.' },
        { goal: 'enroque', fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1', sol: ['O-O'], t: 'Ya has sacado caballo y alfil. Pon a salvo al rey.', pista: 'Enroque corto.', ok: 'Rey protegido y torre lista.' }] },
    { id: 'pastor', t: 'El mate del pastor', ico: 'q', texto: [
      'Es el mate rápido más famoso: dama y alfil atacan juntos el peón de f7, que solo defiende el rey.',
      'Conviene saber darlo, y sobre todo saber pararlo.'],
      ej: [
        { goal: 'mate', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1', sol: ['Qxf7#'], t: 'Las negras se han despistado. Da mate.', pista: 'El punto débil es f7.', ok: 'El alfil defiende la dama y el rey no tiene salida.' },
        { goal: 'parar', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 1', sol: ['g6'], t: 'Juegas con negras. Para el mate y ataca a la dama.', pista: 'Un peón puede cortar la diagonal de la dama.', ok: 'g6 tapa el camino a f7 y obliga a la dama a irse.' }] },
  ] },
];
export const LECCIONES = NIVELES.flatMap(n => n.lecciones);
export const estrellas = fallos => fallos === 0 ? 3 : fallos <= 2 ? 2 : 1;
