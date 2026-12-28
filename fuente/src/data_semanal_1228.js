// Lote semanal del 28-dic-2026: Dos verdades, ¿Dónde ocurre?, Ojímetro y Trivia.
// PENDIENTE DE VERIFICAR: escritas de memoria, sin contrastar con fuentes (pv:true).
// Ids fijos (y…): se pueden borrar líneas sin desplazar las demás.

// ---- Dos verdades: país, ISO, continente, verdad, verdad, mentira, corrección
const R1 = [
  ['Botsuana', 'BW', 'África', 'Su moneda, la pula, se llama con la palabra setsuana para «lluvia».', 'El delta del Okavango no desemboca en el mar.', 'Fue colonia portuguesa hasta 1966.', 'Fue el protectorado británico de Bechuanalandia.'],
  ['Surinam', 'SR', 'América del Sur', 'Su lengua oficial es el neerlandés.', 'Es el país independiente más pequeño de Sudamérica.', 'Se independizó de los Países Bajos en 1954.', 'La independencia llegó en 1975.'],
  ['Guyana', 'GY', 'América del Sur', 'Es el único país de Sudamérica con el inglés como lengua oficial.', 'Las cataratas Kaieteur están en su territorio.', 'Su capital es Paramaribo.', 'Su capital es Georgetown.'],
  ['Sri Lanka', 'LK', 'Asia', 'En 1960 Sirimavo Bandaranaike se convirtió allí en la primera mujer jefa de gobierno del mundo.', 'Se llamó Ceilán.', 'Su bandera lleva un tigre.', 'Lleva un león con una espada.'],
  ['Uzbekistán', 'UZ', 'Asia', 'Para llegar al mar desde él hay que cruzar al menos dos países.', 'Samarcanda está en su territorio.', 'Su capital es Samarcanda.', 'Su capital es Taskent.'],
  ['Lesoto', 'LS', 'África', 'Todo su territorio está a más de 1.000 m de altitud.', 'Es una monarquía.', 'Limita con Sudáfrica y con Mozambique.', 'Solo limita con Sudáfrica, que lo rodea.'],
  ['Andorra', 'AD', 'Europa', 'Uno de sus dos copríncipes es el presidente de Francia.', 'Su lengua oficial es el catalán.', 'Es miembro de la Unión Europea.', 'No es miembro de la UE.'],
  ['San Marino', 'SM', 'Europa', 'Tiene dos jefes de Estado a la vez, los capitanes regentes.', 'Está completamente rodeado por Italia.', 'Sus capitanes regentes se renuevan cada cinco años.', 'Se renuevan cada seis meses.'],
  ['Liechtenstein', 'LI', 'Europa', 'Es un país sin salida al mar rodeado de países que tampoco la tienen.', 'Usa el franco suizo.', 'Su capital es Schaan.', 'La capital es Vaduz.'],
  ['Kirguistán', 'KG', 'Asia', 'El lago Issyk-Kul no se congela en invierno.', 'Su relieve es en gran parte montañoso.', 'Tiene costa en el mar Caspio.', 'No tiene costa en el Caspio.'],
  ['Eritrea', 'ER', 'África', 'Se independizó formalmente de Etiopía en 1993.', 'Tiene costa en el mar Rojo.', 'Fue colonia belga.', 'Fue colonia italiana.'],
  ['Yibuti', 'DJ', 'África', 'El lago Assal, en su territorio, es el punto más bajo de África.', 'Alberga bases militares de varios países extranjeros.', 'Su moneda es el euro.', 'Tiene su propio franco.'],
  ['Omán', 'OM', 'Asia', 'Es un sultanato.', 'Gobernó Zanzíbar en el pasado.', 'Su capital es Salalah.', 'La capital es Mascate.'],
  ['Baréin', 'BH', 'Asia', 'Es un archipiélago del golfo Pérsico.', 'Una calzada lo une por carretera con Arabia Saudí.', 'Es una república presidencialista.', 'Es un reino.'],
  ['Brunéi', 'BN', 'Asia', 'Está en la isla de Borneo.', 'Su jefe de Estado es un sultán.', 'Obtuvo la independencia plena en 1957.', 'La obtuvo en 1984.'],
  ['Timor Oriental', 'TL', 'Asia', 'El portugués es una de sus lenguas oficiales.', 'Recuperó la independencia en 2002.', 'Fue colonia neerlandesa.', 'Fue colonia portuguesa.'],
  ['Cabo Verde', 'CV', 'África', 'Es un archipiélago atlántico.', 'Su lengua oficial es el portugués.', 'Se independizó de Portugal en 1961.', 'Fue en 1975.'],
  ['Guinea Ecuatorial', 'GQ', 'África', 'El español es una de sus lenguas oficiales.', 'Su capital histórica, Malabo, está en una isla.', 'Fue colonia francesa.', 'Fue colonia española.'],
  ['Burkina Faso', 'BF', 'África', 'Antes se llamaba Alto Volta.', 'No tiene salida al mar.', 'Cambió de nombre en 1960.', 'El cambio fue en 1984.'],
  ['Benín', 'BJ', 'África', 'Antes se llamaba Dahomey.', 'Se considera una de las cunas del vudú.', 'Su lengua oficial es el inglés.', 'Es el francés.'],
  ['Malaui', 'MW', 'África', 'Un gran lago ocupa buena parte de su frontera oriental.', 'Fue el protectorado británico de Nyasalandia.', 'Tiene costa en el océano Índico.', 'No tiene salida al mar.'],
  ['Belice', 'BZ', 'América del Norte', 'Su lengua oficial es el inglés.', 'Frente a su costa hay una de las mayores barreras de coral del mundo.', 'Limita con Honduras por tierra.', 'Por tierra limita solo con México y Guatemala.'],
  ['Trinidad y Tobago', 'TT', 'América del Norte', 'El steelpan, tambor metálico, nació allí.', 'Está muy cerca de la costa de Venezuela.', 'Su lengua oficial es el español.', 'Es el inglés.'],
  ['Bahamas', 'BS', 'América del Norte', 'Colón llegó a una de sus islas en 1492, según la tesis más aceptada.', 'Su capital es Nasáu.', 'Está en el mar Mediterráneo.', 'Está en el Atlántico.'],
  ['Luxemburgo', 'LU', 'Europa', 'Es el único gran ducado soberano del mundo.', 'El luxemburgués es su lengua nacional.', 'Tiene frontera con los Países Bajos.', 'Limita con Bélgica, Francia y Alemania.'],
  ['Eslovaquia', 'SK', 'Europa', 'Bratislava limita con dos países extranjeros.', 'Adoptó el euro en 2009.', 'Se separó de Chequia en 1968.', 'La separación fue en 1993.'],
  ['Letonia', 'LV', 'Europa', 'Su capital es Riga.', 'Adoptó el euro en 2014.', 'Su lengua oficial pertenece a la familia eslava.', 'El letón es una lengua báltica.'],
  ['Albania', 'AL', 'Europa', 'Durante el comunismo se construyeron miles de búnkeres.', 'Tiene costa en el mar Adriático.', 'Formó parte de Yugoslavia.', 'Nunca formó parte de Yugoslavia.'],
  ['Armenia', 'AM', 'Asia', 'Adoptó el cristianismo como religión de Estado a comienzos del siglo IV.', 'Tiene un alfabeto propio.', 'El monte Ararat está dentro de sus fronteras.', 'El Ararat está en Turquía.'],
  ['Samoa', 'WS', 'Oceanía', 'En 2011 se saltó un día al cambiar de lado de la línea de fecha.', 'En 2009 pasó a conducir por la izquierda.', 'Su capital es Suva.', 'Su capital es Apia; Suva es la de Fiyi.'],
  ['Tonga', 'TO', 'Oceanía', 'Es una monarquía polinesia.', 'Nunca llegó a ser formalmente una colonia.', 'Su capital es Nadi.', 'La capital es Nukualofa.'],
  ['Vanuatu', 'VU', 'Oceanía', 'Fue gobernado a la vez por británicos y franceses.', 'El salto al vacío con lianas de Pentecostés se considera precursor del puenting.', 'Antes se llamaba Islas Ellice.', 'Se llamaba Nuevas Hébridas.'],
  ['Palaos', 'PW', 'Oceanía', 'Tiene un lago famoso por sus medusas.', 'Usa el dólar estadounidense.', 'Está en el océano Índico.', 'Está en el Pacífico.'],
  ['Nicaragua', 'NI', 'América del Norte', 'El lago Cocibolca tiene tiburones toro registrados históricamente.', 'La isla de Ometepe está formada por dos volcanes.', 'Su moneda es el colón.', 'Su moneda es el córdoba.'],
  ['El Salvador', 'SV', 'América del Norte', 'En 2021 declaró el bitcóin moneda de curso legal.', 'Es el país más pequeño de Centroamérica continental.', 'Tiene costa en el mar Caribe.', 'Solo tiene costa en el Pacífico.'],
  ['Panamá', 'PA', 'América del Norte', 'Se separó de Colombia en 1903.', 'Por su canal pasan barcos entre el Atlántico y el Pacífico.', 'Su moneda en billetes es el sol.', 'Circulan dólares estadounidenses; la moneda propia es el balboa.'],
];
export const G1Y = R1.map(([country, iso, continent, t1, t2, lie, x], i) => {
  const s = [t1, t2]; const k = (i + 1) % 3; s.splice(k, 0, lie);
  return { id: 'g1-y' + String(i + 1).padStart(3, '0'), country, iso, continent, difficulty: 'Alta', s, lie: k, x: 'La mentira: «' + lie + '» ' + x, pv: true };
});

// ---- ¿Dónde ocurre? (correcta primero, el juego baraja)
const D = (n, cat, q, o, x) => ({ id: 'g2-y' + String(n).padStart(3, '0'), cat, difficulty: 'Alta', q, o, a: 0, x, pv: true });
export const G2Y = [
D(1,'Suceso histórico','En 1896 el ejército local derrotó en Adua a una potencia europea invasora.',[['Etiopía','ET'],['Sudán','SD'],['Eritrea','ER'],['Somalia','SO']],'El emperador Menelik II venció a Italia.'),
D(2,'Suceso histórico','En 1932 el ejército declaró una «guerra» con ametralladoras contra los emúes, y la perdió.',[['Australia','AU'],['Nueva Zelanda','NZ'],['Sudáfrica','ZA'],['Argentina','AR']],'Ocurrió en Australia Occidental.'),
D(3,'Suceso histórico','En 1919 una ola de melaza inundó las calles de una ciudad y mató a 21 personas.',[['Estados Unidos','US'],['Reino Unido','GB'],['Canadá','CA'],['Cuba','CU']],'Fue en Boston.'),
D(4,'Suceso histórico','En 1814 un depósito de una cervecería reventó y la riada de cerveza causó varias muertes.',[['Reino Unido','GB'],['Bélgica','BE'],['Alemania','DE'],['Irlanda','IE']],'Fue en Londres.'),
D(5,'Suceso histórico','En 1908 una enorme explosión en el cielo arrasó unos 2.000 km² de bosque.',[['Rusia','RU'],['Canadá','CA'],['Finlandia','FI'],['Mongolia','MN']],'Es el evento de Tunguska.'),
D(7,'Suceso histórico','En 1984 una fuga de gas tóxico en una fábrica de pesticidas causó miles de muertes.',[['India','IN'],['Pakistán','PK'],['Bangladés','BD'],['China','CN']],'Fue la tragedia de Bhopal.'),
D(9,'Suceso histórico','En 1845 una plaga de la patata provocó una gran hambruna y una emigración masiva.',[['Irlanda','IE'],['Polonia','PL'],['Noruega','NO'],['Países Bajos','NL']],'Murió cerca de un millón de personas.'),
D(11,'Suceso histórico','En 1902 el volcán Pelée destruyó la ciudad de Saint-Pierre.',[['Francia','FR'],['Santa Lucía','LC'],['Dominica','DM'],['Barbados','BB']],'Saint-Pierre está en Martinica, territorio francés.'),
D(13,'Suceso histórico','En 2010 33 mineros fueron rescatados tras 69 días atrapados a gran profundidad.',[['Chile','CL'],['Perú','PE'],['Bolivia','BO'],['México','MX']],'Fue en la mina San José.'),
D(14,'Suceso histórico','En 2018 doce niños futbolistas y su entrenador fueron rescatados de una cueva inundada.',[['Tailandia','TH'],['Laos','LA'],['Vietnam','VN'],['Malasia','MY']],'Fue la cueva de Tham Luang.'),
D(16,'Tradición','Cada año se celebra en Pamplona una fiesta con encierros por las calles.',[['España','ES'],['Francia','FR'],['Portugal','PT'],['México','MX']],'Son los Sanfermines.'),
D(17,'Tradición','En la localidad de Buñol se lanzan toneladas de tomates en una batalla anual.',[['España','ES'],['Italia','IT'],['Colombia','CO'],['Portugal','PT']],'Es la Tomatina.'),
D(18,'Tradición','Cada primavera se persigue ladera abajo un queso rodante en Cooper’s Hill.',[['Reino Unido','GB'],['Irlanda','IE'],['Suiza','CH'],['Países Bajos','NL']],'Es en Gloucestershire.'),
D(19,'Tradición','En Sonkajärvi se disputa el campeonato mundial de cargar a la pareja a cuestas.',[['Finlandia','FI'],['Estonia','EE'],['Suecia','SE'],['Noruega','NO']],'El premio incluye el peso de la mujer en cerveza.'),
D(21,'Suceso histórico','En 1904 se disputó un maratón olímpico en el que un corredor hizo parte del recorrido en coche.',[['Estados Unidos','US'],['Grecia','GR'],['Francia','FR'],['Reino Unido','GB']],'Fue en San Luis.'),
D(23,'Suceso histórico','En 1879 se descubrieron las pinturas de la cueva de Altamira.',[['España','ES'],['Francia','FR'],['Italia','IT'],['Portugal','PT']],'Está en Cantabria.'),
D(24,'Suceso histórico','En 1940 cuatro muchachos descubrieron la cueva de Lascaux.',[['Francia','FR'],['España','ES'],['Bélgica','BE'],['Italia','IT']],'Está en Dordoña.'),
D(26,'Suceso histórico','En 1922 Howard Carter halló la tumba casi intacta de un faraón.',[['Egipto','EG'],['Sudán','SD'],['Irak','IQ'],['Siria','SY']],'Era la de Tutankamón.'),
D(27,'Suceso histórico','En 1974 unos campesinos que cavaban un pozo hallaron un ejército de terracota.',[['China','CN'],['Mongolia','MN'],['Japón','JP'],['Vietnam','VN']],'Está junto a Xi’an.'),
D(28,'Suceso histórico','En 1799 unos soldados hallaron la piedra de Rosetta.',[['Egipto','EG'],['Siria','SY'],['Grecia','GR'],['Italia','IT']],'La encontraron tropas de Napoleón.'),
D(29,'Suceso histórico','En 1911 robaron la Gioconda de un museo.',[['Francia','FR'],['Italia','IT'],['España','ES'],['Reino Unido','GB']],'La sustrajo un italiano del Louvre.'),
D(30,'Suceso histórico','En 1666 un incendio que comenzó en una panadería arrasó buena parte de la ciudad.',[['Reino Unido','GB'],['Países Bajos','NL'],['Francia','FR'],['Dinamarca','DK']],'Fue el Gran Incendio de Londres.'),
D(33,'Suceso histórico','En 1859 un empresario perforó en Titusville el primer pozo de petróleo comercial famoso.',[['Estados Unidos','US'],['Rumanía','RO'],['Azerbaiyán','AZ'],['Canadá','CA']],'Fue Edwin Drake, en Pensilvania.'),
D(34,'Suceso histórico','En 1783 una erupción en la fisura de Laki envenenó campos y causó una gran hambruna.',[['Islandia','IS'],['Italia','IT'],['Japón','JP'],['Indonesia','ID']],'Sus gases afectaron a toda Europa.'),
];

// ---- Ojímetro
const O = (n, cat, q, u, a, x) => ({ id: 'g3-y' + String(n).padStart(3, '0'), cat, q, u, a, x, pv: true });
export const G3Y = [
O(1,'Historia','¿Cuántos días tardó la primera expedición tripulada a la Luna (Apolo 11) entre el despegue y el regreso?','días',8,'Unos 8 días y 3 horas.'),
O(2,'Historia','¿Cuántos minutos duró aproximadamente la guerra anglo-zanzibariana de 1896?','minutos',38,'Se suele citar entre 38 y 45 minutos.'),
O(4,'Construcciones','¿Cuántos escalones hay que subir hasta la corona de la estatua de la Libertad desde la base del pedestal?','escalones',354,'La cifra oficial citada es 354.'),
O(5,'Construcciones','¿Cuántas ventanas tiene aproximadamente el Empire State Building?','ventanas',6514,'Unas 6.500.'),
O(7,'Construcciones','¿Cuántas ventanas tiene el palacio de Versalles, aproximadamente?','ventanas',2153,'Se citan 2.153 ventanas.'),
O(8,'Cultura','¿Cuántos versos tiene la «Divina comedia»?','versos',14233,'14.233 versos en 100 cantos.'),
O(11,'Cultura','¿Cuántas sinfonías completas compuso Joseph Haydn, según la numeración tradicional?','sinfonías',104,'La numeración clásica llega a 104.'),
O(18,'Animales','¿Cuántas horas al día duerme aproximadamente un koala?','h',20,'Entre 18 y 22 horas.'),
O(19,'Cuerpo humano','¿Cuántos huesos tiene un bebé al nacer, aproximadamente?','huesos',270,'Muchos se fusionan después.'),
O(20,'Cuerpo humano','¿Cuántos metros cuadrados mide aproximadamente la piel de un adulto?','m²',1.8,'Entre 1,5 y 2 m².'),
O(21,'Cuerpo humano','¿Cuántas veces al día parpadea, aproximadamente, una persona?','parpadeos',15000,'Del orden de 15.000 a 20.000.'),
O(22,'Cuerpo humano','¿Cuántos litros de saliva produce al día un adulto?','litros',1,'Entre 0,5 y 1,5 litros.'),
O(25,'Espacio','¿Cuántos años tarda el cometa Halley en volver, aproximadamente?','años',76,'Entre 75 y 79 años.'),
O(26,'Espacio','¿Cuántos kilómetros por segundo se mueve la Tierra alrededor del Sol?','km/s',29.8,'Unos 107.000 km/h.'),
O(28,'Deporte','¿Cuántos hoyuelos suele tener una pelota de golf?','hoyuelos',336,'Entre 300 y 500; 336 es habitual.'),
O(30,'Deporte','¿Cuántos gramos pesa una pelota de tenis reglamentaria, aproximadamente?','gramos',58,'Entre 56 y 59,4 g.'),
O(31,'Vida cotidiana','¿Cuántas casillas tiene un tablero de go estándar contando las intersecciones?','intersecciones',361,'19 × 19.'),
O(32,'Vida cotidiana','¿Cuántas cartas tiene una baraja de tarot tradicional?','cartas',78,'22 arcanos mayores y 56 menores.'),
O(33,'Vida cotidiana','¿Cuántas fichas tiene un dominó de doble seis?','fichas',28,'Son 28.'),
O(35,'Comida','¿Cuántos kilos de leche se necesitan, aproximadamente, para hacer un kilo de queso curado?','kg',10,'Alrededor de 10 litros.'),
];

// ---- Trivia (correcta primero)
const T = (n, cat, q, o, x) => ({ id: 'g4-y' + String(n).padStart(3, '0'), cat, d: 'Difícil', q, o, a: 0, x, pv: true });
export const G4Y = [
T(1,'Ciencia','¿Cómo se llama el miedo irracional a los números 13?',['Triscaidecafobia','Hexakosioihexekontahexafobia','Aracnofobia','Aritmofobia'],'Del griego «trece».'),
T(2,'Ciencia','¿Qué elemento químico toma su nombre del pueblo sueco de Ytterby, además del iterbio, el itrio y el terbio?',['Erbio','Holmio','Lutecio','Gadolinio'],'Cuatro elementos llevan nombres derivados de Ytterby.'),
T(3,'Ciencia','¿Qué animal tiene las huellas dactilares tan parecidas a las humanas que pueden confundirse?',['El koala','El mapache','El lémur','El perezoso'],'Es un caso de evolución convergente.'),
T(4,'Ciencia','¿Cómo se llama el punto de la órbita de la Tierra más alejado del Sol?',['Afelio','Perihelio','Apogeo','Cénit'],'Ocurre a comienzos de julio.'),
T(6,'Ciencia','¿Quién identificó el ADN por primera vez, en 1869, llamándolo «nucleína»?',['Friedrich Miescher','Gregor Mendel','Oswald Avery','Albrecht Kossel'],'Lo aisló de glóbulos blancos.'),
T(7,'Ciencia','¿Cómo se llama el paso directo de gas a sólido?',['Sublimación inversa o deposición','Condensación','Fusión','Ionización'],'La escarcha se forma así.'),
T(8,'Historia','¿Qué reina egipcia gobernó como faraón y mandó construir el templo de Deir el-Bahari?',['Hatshepsut','Nefertiti','Cleopatra VII','Nefertari'],'Reinó en el siglo XV a. C.'),
T(9,'Historia','¿Qué ciudad era la capital del Imperio inca, cuyo nombre suele traducirse como «ombligo»?',['Cusco','Quito','Cajamarca','Tumbes'],'Cusco suele traducirse como «ombligo del mundo».'),
T(10,'Historia','¿Qué tratado puso fin a la Primera Guerra Mundial con Austria?',['Saint-Germain-en-Laye','Trianon','Sèvres','Neuilly'],'Trianón fue el de Hungría.'),
T(12,'Historia','¿Cómo se llamaba la red de caminos principales del Imperio inca?',['Qhapaq Ñan','Sacbé','Tahuantinsuyo','Chasqui'],'Superaba los 30.000 km.'),
T(13,'Historia','¿Qué rey inglés murió en la batalla de Bosworth en 1485?',['Ricardo III','Enrique VI','Eduardo IV','Enrique VII'],'Sus restos aparecieron bajo un aparcamiento en 2012.'),
T(14,'Geografía','¿Cuál es la capital más alta de África?',['Adís Abeba','Nairobi','Asmara','Kigali'],'Está a unos 2.350 m.'),
T(15,'Geografía','¿Qué país tiene más pirámides que ningún otro?',['Sudán','Egipto','México','Perú'],'Las de Nubia superan en número a las egipcias.'),
T(16,'Geografía','¿Qué archipiélago portugués tiene como capital Ponta Delgada?',['Azores','Madeira','Berlengas','Selvagens'],'Está en mitad del Atlántico.'),
T(17,'Geografía','¿Cuál es el lago más grande de Centroamérica?',['Cocibolca','Atitlán','Gatún','Izabal'],'También se le llama lago de Nicaragua.'),
T(18,'Geografía','¿Qué cordillera separa la Europa oriental de Asia?',['Los Urales','El Cáucaso','Los Cárpatos','El Altái'],'Se extiende de norte a sur.'),
T(20,'Arte y cultura','¿Qué escritora japonesa del siglo XI escribió el «Genji Monogatari»?',['Murasaki Shikibu','Sei Shōnagon','Izumi Shikibu','Ono no Komachi'],'Se suele considerar una de las primeras novelas.'),
T(21,'Arte y cultura','¿Qué pintora italiana del barroco pintó «Judit decapitando a Holofernes»?',['Artemisia Gentileschi','Sofonisba Anguissola','Lavinia Fontana','Elisabetta Sirani'],'Caravaggio también trató el tema.'),
T(22,'Arte y cultura','¿Qué compositor escribió «Las Hébridas», también llamada «La gruta de Fingal»?',['Felix Mendelssohn','Robert Schumann','Hector Berlioz','Edvard Grieg'],'Es una obertura de concierto.'),
T(23,'Arte y cultura','¿Qué poeta chileno escribió «Altazor»?',['Vicente Huidobro','Pablo Neruda','Nicanor Parra','Gonzalo Rojas'],'Es una obra clave del creacionismo.'),
T(26,'Curiosidades','¿Qué idioma artificial creó L. L. Zamenhof?',['El esperanto','El volapük','El ido','La interlingua'],'Se publicó en 1887.'),
T(28,'Curiosidades','¿Cómo se llama el arte japonés de reparar cerámica rota con laca y oro?',['Kintsugi','Ikebana','Raku','Shibori'],'Resalta las grietas en vez de ocultarlas.'),
T(29,'Curiosidades','¿Qué moneda era la oficial de Alemania antes del euro?',['El marco','El chelín','El florín','El tálero'],'El marco alemán, DM.'),
T(30,'Curiosidades','¿Cómo se llama la palabra o frase que se lee igual al derecho y al revés?',['Palíndromo','Anagrama','Pangrama','Acróstico'],'«Anita lava la tina» es un ejemplo.'),
T(32,'Ciencia','¿Qué glándula produce la melatonina?',['La glándula pineal','La hipófisis','El tiroides','El timo'],'Regula el ciclo de sueño.'),
T(33,'Historia','¿Qué canciller alemán se arrodilló en Varsovia ante el monumento del gueto en 1970?',['Willy Brandt','Konrad Adenauer','Helmut Schmidt','Ludwig Erhard'],'El gesto se hizo famoso en todo el mundo.'),
T(35,'Geografía','¿Cuál es el punto más bajo de tierra firme del planeta?',['La orilla del mar Muerto','El lago Assal','El Valle de la Muerte','La depresión de Turfán'],'Está a más de 400 m bajo el nivel del mar.'),
T(36,'Arte y cultura','¿Qué escultor hizo el «David» de bronce, considerado el primer gran desnudo exento del Renacimiento?',['Donatello','Verrocchio','Ghiberti','Cellini'],'Está en el Bargello, en Florencia.'),
T(38,'Curiosidades','¿Qué instrumento tocaba Sherlock Holmes?',['El violín','El piano','El clarinete','El violonchelo'],'Tenía un Stradivarius, según Doyle.'),
];

// ---- Reposición tras descartar las que ya estaban
G2Y.push(
D(35,'Suceso histórico','En 1976 unos 100 pasajeros secuestrados fueron liberados por un comando extranjero en el aeropuerto de Entebbe.',[['Uganda','UG'],['Kenia','KE'],['Somalia','SO'],['Sudán','SD']],'Fue la Operación Entebbe, de fuerzas israelíes.'),
D(36,'Suceso histórico','En 1928 la huelga de las bananeras terminó en una matanza de trabajadores en Ciénaga.',[['Colombia','CO'],['Honduras','HN'],['Guatemala','GT'],['Ecuador','EC']],'García Márquez la recreó en «Cien años de soledad».'),
D(37,'Suceso histórico','En 1919 las tropas abrieron fuego contra una multitud desarmada en el jardín Jallianwala Bagh.',[['India','IN'],['Pakistán','PK'],['Egipto','EG'],['Sri Lanka','LK']],'Fue la masacre de Amritsar.'),
D(38,'Suceso histórico','En 1896 un sorprendente hallazgo de oro junto al río Klondike desató una fiebre.',[['Canadá','CA'],['Estados Unidos','US'],['Rusia','RU'],['Australia','AU']],'Está en el territorio del Yukón.'),
D(39,'Suceso histórico','En 1970 un aluvión desprendido del nevado Huascarán sepultó la ciudad de Yungay.',[['Perú','PE'],['Bolivia','BO'],['Chile','CL'],['Ecuador','EC']],'Lo provocó un terremoto.'),
D(40,'Suceso histórico','En 1963 el muro de una presa resistió, pero un desprendimiento en el embalse de Vajont causó una ola que arrasó pueblos.',[['Italia','IT'],['Suiza','CH'],['Austria','AT'],['Francia','FR']],'Murieron unas 2.000 personas.'),
D(41,'Suceso histórico','En 1917 la explosión de un barco cargado de municiones devastó la ciudad portuaria de Halifax.',[['Canadá','CA'],['Reino Unido','GB'],['Estados Unidos','US'],['Australia','AU']],'Fue una de las mayores explosiones no nucleares.'),
D(42,'Suceso histórico','En 1815 la erupción del volcán Tambora provocó al año siguiente un «año sin verano».',[['Indonesia','ID'],['Filipinas','PH'],['Japón','JP'],['Islandia','IS']],'Está en la isla de Sumbawa.'),
);
G3Y.push(
O(36,'Historia','¿Cuántos años tardaron en construir aproximadamente el Taj Mahal, contando el conjunto?','años',22,'Unos 22 años.'),
O(37,'Historia','¿Cuántos kilómetros recorrió aproximadamente Filípides en la leyenda de Maratón a Atenas?','km',40,'Unos 40 km.'),
O(39,'Cultura','¿Cuántas estatuas de moáis se han contado, aproximadamente, en la isla de Pascua?','moáis',887,'El inventario habitual ronda los 900.'),
O(40,'Cultura','¿Cuántos preludios y fugas reúne «El clave bien temperado» de Bach en sus dos libros?','piezas',48,'24 en cada libro.'),
O(41,'Cultura','¿Cuántas pinturas de Vermeer se conservan, aproximadamente?','cuadros',35,'Entre 34 y 37.'),
O(42,'Animales','¿Cuántos kilómetros puede recorrer en un año, ida y vuelta, un charrán ártico?','km',70000,'Se han medido más de 70.000 km.'),
O(43,'Animales','¿Cuántos años puede vivir aproximadamente un tiburón de Groenlandia, según las dataciones?','años',272,'La estimación de 2016 es de al menos 272 años, con amplio margen.'),
O(44,'Animales','¿Cuántos meses dura la gestación de un rinoceronte blanco, aproximadamente?','meses',16,'Unos 16 meses.'),
O(45,'Cuerpo humano','¿Cuántos kilómetros suman aproximadamente los nefrones de ambos riñones puestos en fila?','km',80,'Cifra divulgativa; las estimaciones varían.'),
O(46,'Deporte','¿Cuántos metros de largo tiene un campo de polo reglamentario, aproximadamente?','m',274,'300 yardas.'),
O(47,'Deporte','¿Cuántos kilómetros suma la prueba de natación de un Ironman?','km',3.8,'3,86 km.'),
O(48,'Espacio','¿Cuántos minutos tarda la Estación Espacial Internacional en dar una vuelta a la Tierra?','minutos',92,'Unos 92 minutos.'),
O(49,'Espacio','¿Cuántos kilómetros por encima de la Tierra orbitan los satélites geoestacionarios?','km',35786,'35.786 km sobre el ecuador.'),
);
G4Y.push(T(40,'Geografía','¿Cuál es la capital de las islas Feroe?',['Tórshavn','Nuuk','Lerwick','Klaksvík'],'Su nombre significa «puerto de Thor».'));
