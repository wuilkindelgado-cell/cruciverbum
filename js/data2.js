/* Ampliación de bancos (para que 20 niveles por salón no se repitan) y el modo «Cultura».
   Formato: [RESPUESTA, 'pista', 'emoji-imagen']. */
(function (D) {
  'use strict';
  const add = (lang, si, list) => D[lang][si].words.push(...list);

  /* ---------- Español: más palabras ---------- */
  add('es', 0, [
    ['BIBLIOTECA', 'Lugar lleno de libros', '📚'], ['EDITORIAL', 'Empresa que publica libros', '🏢'], ['IMPRENTA', 'Máquina que inventó Gutenberg', '🖨️'],
    ['LEYENDA', 'Relato tradicional con algo de fantasía', '🐉'], ['MITO', 'Relato de dioses y héroes antiguos', '🏺'], ['ENSAYO', 'Texto que expone ideas', '📝'],
    ['DIARIO', 'Libro donde se anotan los días', '📔'], ['GLOSARIO', 'Lista de palabras con su significado', '🔤'], ['SAGA', 'Serie de libros con una misma historia', '🗡️'],
    ['NARRADOR', 'Quien cuenta la historia', '🎙️'], ['ARGUMENTO', 'Resumen de lo que ocurre en una obra', '🧩'], ['RELATO', 'Narración de hechos', '🗣️']
  ]);
  add('es', 1, [
    ['LUPA', 'Lente para ver letras pequeñas', '🔍'], ['GAFAS', 'Ayudan a leer de cerca', '👓'], ['ESCRITORIO', 'Mueble con cajones para escribir', '🗄️'],
    ['REGLA', 'Sirve para trazar rectas', '📏'], ['TIJERAS', 'Cortan papel', '✂️'], ['PAPEL', 'Material sobre el que se escribe', '📄'],
    ['CAJON', 'Parte de un mueble que se desliza', '🗃️'], ['VENTANA', 'Deja pasar la luz del sol', '🪟'], ['CUADRO', 'Pintura colgada en la pared', '🖼️'],
    ['BUSTO', 'Escultura de cabeza y hombros', '🗿'], ['LLAVE', 'Abre la cerradura', '🔑'], ['CANDADO', 'Cierra con llave una cadena o puerta', '🔒']
  ]);
  add('es', 2, [
    ['ENIGMA', 'Misterio por resolver', '🧩'], ['CRISTAL', 'Bola para ver el futuro', '🔮'], ['CAPA', 'Prenda que ondea sobre los hombros', '🧥'],
    ['SOMBRERO', 'Puntiagudo en los magos', '🎩'], ['GATO', 'Compañero clásico de las brujas', '🐈'], ['SAPO', 'Un beso lo vuelve príncipe, dicen', '🐸'],
    ['ELFO', 'Ser de orejas puntiagudas', '🧝'], ['OGRO', 'Gigante que come gente en los cuentos', '👹'], ['SIRENA', 'Mitad mujer, mitad pez', '🧜'],
    ['CENTAURO', 'Mitad hombre, mitad caballo', '🐴'], ['GENIO', 'Sale de la lámpara y concede deseos', '🧞'], ['PRODIGIO', 'Suceso extraordinario', '🌟']
  ]);
  add('es', 3, [
    ['CORONA', 'Adorna la cabeza del rey', '👑'], ['TRONO', 'Asiento del rey', '🪑'], ['CETRO', 'Bastón del monarca', '🪄'], ['JOYA', 'Alhaja valiosa', '💍'],
    ['PERLA', 'Gema blanca que nace en una ostra', '🦪'], ['DIAMANTE', 'Piedra preciosa más dura', '💎'], ['CARRUAJE', 'Vehículo tirado por caballos', '🐎'],
    ['LACAYO', 'Criado de palacio', '🧑'], ['DAMA', 'Mujer noble de la corte', '💃'], ['DUQUE', 'Título de nobleza', '🎩'],
    ['PORCELANA', 'Cerámica fina para el té', '🍵'], ['CHOCOLATE', 'Bebida de moda en la corte', '🍫']
  ]);
  add('es', 4, [
    ['AUSTEN', 'Jane, autora de «Orgullo y prejuicio»', '💌'], ['ORWELL', 'Autor de «1984»', '👁️'], ['KAFKA', 'Autor de «La metamorfosis»', '🪳'],
    ['TOLKIEN', 'Creó la Tierra Media', '💍'], ['ESOPO', 'Fabulista griego', '🦊'], ['PLATON', 'Discípulo de Sócrates', '🏛️'],
    ['DICKENS', 'Autor de «Oliver Twist»', '🎩'], ['TWAIN', 'Autor de «Tom Sawyer»', '⛵'], ['POE', 'Autor de «El cuervo»', '🐦'],
    ['WILDE', 'Oscar, autor de «El retrato de Dorian Gray»', '🖼️'], ['GOETHE', 'Autor de «Fausto»', '📜'], ['TOLSTOI', 'Autor de «Guerra y paz»', '⚔️']
  ]);

  /* ---------- Latín: más palabras ---------- */
  add('la', 0, [
    ['TEMPUS', 'Tiempo', '⏳'], ['MUNDUS', 'Mundo', '🌎'], ['CORPUS', 'Cuerpo', '🧍'], ['ANIMA', 'Alma', '👻'], ['MANUS', 'Mano', '✋'],
    ['OCULUS', 'Ojo', '👁️'], ['COR', 'Corazón', '❤️'], ['BONUS', 'Bueno', '👍'], ['MALUS', 'Malo', '👎'], ['MAGNUS', 'Grande', '🐘'],
    ['NOVUS', 'Nuevo', '🆕'], ['ALBUS', 'Blanco', '⬜'], ['NIGER', 'Negro', '⬛'], ['RUBER', 'Rojo', '🟥']
  ]);
  add('la', 1, [
    ['VILLA', 'Casa de campo', '🏡'], ['FORUM', 'Plaza pública', '🏛️'], ['TABERNA', 'Tienda o taberna', '🍺'], ['TOGA', 'Prenda del ciudadano romano', '👘'],
    ['TUNICA', 'Prenda básica romana', '👕'], ['ANULUS', 'Anillo', '💍'], ['DENARIUS', 'Moneda romana de plata', '🪙'], ['AMPHORA', 'Vasija para vino o aceite', '🏺'],
    ['SPECULUM', 'Espejo', '🪞'], ['THERMAE', 'Baños públicos', '♨️'], ['PORTICUS', 'Galería con columnas', '🏛️'], ['CUBICULUM', 'Dormitorio', '🛏️']
  ]);
  add('la', 2, [
    ['ZEUS', 'Júpiter para los griegos', '⚡'], ['HADES', 'Plutón para los griegos', '💀'], ['ATHENA', 'Minerva para los griegos', '🦉'], ['HERA', 'Juno para los griegos', '👑'],
    ['ARES', 'Marte para los griegos', '⚔️'], ['EROS', 'Dios griego del amor', '🏹'], ['CUPIDO', 'Niño alado con arco y flechas', '💘'], ['PEGASUS', 'Caballo alado', '🐴'],
    ['MEDUSA', 'Gorgona con serpientes por pelo', '🐍'], ['TITAN', 'Gigante anterior a los dioses', '🗿'], ['OLYMPUS', 'Monte de los dioses', '⛰️'], ['MINOTAURUS', 'Monstruo del laberinto', '🐂']
  ]);
  add('la', 3, [
    ['PLUVIA', 'Lluvia', '🌧️'], ['NIX', 'Nieve', '❄️'], ['NUBES', 'Nube', '☁️'], ['FULMEN', 'Rayo', '⚡'], ['INSULA', 'Isla', '🏝️'], ['LITUS', 'Costa, playa', '🏖️'],
    ['VALLIS', 'Valle', '🏞️'], ['FONS', 'Fuente, manantial', '⛲'], ['PRATUM', 'Prado', '🌾'], ['FOLIUM', 'Hoja', '🍃'], ['CORVUS', 'Cuervo', '🐦'],
    ['COLUMBA', 'Paloma', '🕊️'], ['DELPHINUS', 'Delfín', '🐬']
  ]);
  add('la', 4, [
    ['PATRIA', 'Tierra de los padres', '🏳️'], ['CIVIS', 'Ciudadano', '🧑'], ['IMPERIUM', 'Mando, imperio', '🏛️'], ['CAESAR', 'Julio, dictador romano', '🗡️'],
    ['AUGUSTUS', 'Primer emperador de Roma', '👑'], ['VICTORIA', 'Triunfo', '🏆'], ['NAVIS', 'Nave', '⛵'], ['PONS', 'Puente', '🌉'],
    ['IUSTITIA', 'Justicia', '⚖️'], ['LIBERTAS', 'Libertad', '🗽'], ['AUDIRE', 'Oír', '👂'], ['DICERE', 'Decir', '🗣️'], ['CURRERE', 'Correr', '🏃']
  ]);

  /* ---------- Cultura general (respuestas y pistas en español) ---------- */
  D.cg = [
    { id: 'cg1', fr: 'Géographie', sub: 'Mundo, países y capitales', emoji: '🌍', words: [
      ['EUROPA', 'Continente de Francia e Italia', '🌍'], ['ASIA', 'El continente más grande', '🌏'], ['AFRICA', 'Continente del Sahara', '🦁'], ['OCEANIA', 'Continente de Australia', '🦘'],
      ['AMERICA', 'Continente de Colón', '🌎'], ['ANTARTIDA', 'Continente helado del polo sur', '🐧'], ['AMAZONAS', 'Río más caudaloso del mundo', '🌿'], ['NILO', 'Río del antiguo Egipto', '🛶'],
      ['DANUBIO', 'Río que cruza Viena y Budapest', '🌉'], ['ANDES', 'Cordillera de Sudamérica', '⛰️'], ['HIMALAYA', 'Cordillera donde está el Everest', '🏔️'], ['EVEREST', 'La montaña más alta', '🧗'],
      ['SAHARA', 'Gran desierto africano', '🐪'], ['PACIFICO', 'El mayor de los océanos', '🌊'], ['ATLANTICO', 'Océano entre América y Europa', '🚢'], ['MADRID', 'Capital de España', '🐻'],
      ['LIMA', 'Capital de Perú', '🏙️'], ['BOGOTA', 'Capital de Colombia', '☕'], ['QUITO', 'Capital de Ecuador', '🌋'], ['ROMA', 'Capital de Italia', '🍕'],
      ['LONDRES', 'Capital del Reino Unido', '🎡'], ['BERLIN', 'Capital de Alemania', '🧱'], ['TOKIO', 'Capital de Japón', '🗼'], ['EGIPTO', 'País de las pirámides', '🔺'],
      ['JAPON', 'País del sol naciente', '🗾'], ['BRASIL', 'País del carnaval de Río', '🎭'], ['MEXICO', 'País de los aztecas', '🌮'], ['PERU', 'País de Machu Picchu', '🦙'],
      ['CHILE', 'País largo y angosto de Sudamérica', '🌶️'], ['ARGENTINA', 'País del tango y la pampa', '💃'], ['AUSTRALIA', 'País de los canguros', '🦘'], ['CANADA', 'País de la hoja de arce', '🍁'],
      ['ISLA', 'Tierra rodeada de agua', '🏝️'], ['VOLCAN', 'Montaña que expulsa lava', '🌋'], ['DELTA', 'Desembocadura de un río en abanico', '🌊'], ['CASCADA', 'Caída de agua desde una altura', '💦']
    ] },
    { id: 'cg2', fr: 'Sciences et Nature', sub: 'Universo, cuerpo y animales', emoji: '🔬', words: [
      ['MARTE', 'El planeta rojo', '🔴'], ['JUPITER', 'El mayor planeta del sistema solar', '🪐'], ['SATURNO', 'Planeta de los anillos', '🪐'], ['VENUS', 'El planeta más caliente', '✨'],
      ['TIERRA', 'Nuestro planeta', '🌍'], ['SOL', 'Estrella de nuestro sistema', '☀️'], ['COMETA', 'Cuerpo celeste con cola de hielo', '☄️'], ['GALAXIA', 'La Vía Láctea es una', '🌌'],
      ['ATOMO', 'Partícula básica de la materia', '⚛️'], ['OXIGENO', 'Gas que respiramos', '💨'], ['HIDROGENO', 'El elemento más ligero', '🎈'], ['CARBONO', 'Elemento del diamante y el carbón', '💎'],
      ['HIERRO', 'Metal que atrae el imán', '🧲'], ['ENERGIA', 'Capacidad de realizar trabajo', '⚡'], ['GRAVEDAD', 'Fuerza que nos atrae a la Tierra', '🍎'], ['CELULA', 'Unidad básica de la vida', '🔬'],
      ['ADN', 'Molécula de la herencia', '🧬'], ['CORAZON', 'Bombea la sangre', '❤️'], ['PULMON', 'Órgano para respirar', '🫁'], ['CEREBRO', 'Órgano del pensamiento', '🧠'],
      ['HUESO', 'Parte del esqueleto', '🦴'], ['SANGRE', 'Líquido rojo del cuerpo', '🩸'], ['BALLENA', 'El mamífero más grande', '🐋'], ['DELFIN', 'Mamífero marino muy inteligente', '🐬'],
      ['ELEFANTE', 'El mayor animal terrestre', '🐘'], ['JIRAFA', 'Animal de cuello larguísimo', '🦒'], ['PINGUINO', 'Ave que no vuela y vive en el polo', '🐧'], ['MARIPOSA', 'Insecto de alas de colores', '🦋'],
      ['ABEJA', 'Produce miel', '🐝'], ['LLUVIA', 'Agua que cae de las nubes', '🌧️'], ['ARCOIRIS', 'Aparece con sol y lluvia', '🌈'], ['TRUENO', 'Ruido que sigue al rayo', '⛈️'],
      ['ECLIPSE', 'Cuando la Luna tapa al Sol', '🌘'], ['TORTUGA', 'Reptil con caparazón', '🐢'], ['CAMALEON', 'Reptil que cambia de color', '🦎'], ['TIBURON', 'Pez depredador de aleta dorsal', '🦈']
    ] },
    { id: 'cg3', fr: 'Histoire du Monde', sub: 'Civilizaciones e inventos', emoji: '🏛️', words: [
      ['PIRAMIDE', 'Tumba de los faraones', '🔺'], ['FARAON', 'Rey del antiguo Egipto', '👑'], ['MOMIA', 'Cuerpo embalsamado', '🧟'], ['ROMANO', 'Habitante del imperio de César', '🏛️'],
      ['GRIEGO', 'Pueblo de Atenas y Esparta', '🏺'], ['VIKINGO', 'Navegante nórdico', '⚔️'], ['AZTECA', 'Pueblo de Tenochtitlan', '🌞'], ['INCA', 'Pueblo de Machu Picchu', '🏔️'],
      ['MAYA', 'Pueblo de Chichén Itzá', '🗿'], ['COLON', 'Llegó a América en 1492', '⛵'], ['MAGALLANES', 'Inició la primera vuelta al mundo', '🧭'], ['NAPOLEON', 'Emperador francés', '🎩'],
      ['CESAR', 'Dictador romano asesinado en los idus', '🗡️'], ['CLEOPATRA', 'Última reina de Egipto', '👸'], ['BOLIVAR', 'El Libertador de América', '🐎'], ['CASTILLO', 'Fortaleza medieval', '🏰'],
      ['CABALLERO', 'Guerrero medieval con armadura', '🛡️'], ['PIRATA', 'Navegante de bandera negra', '🦜'], ['TESORO', 'Lo que guardan los cofres', '💰'], ['RUEDA', 'Gran invento circular', '🛞'],
      ['PAPEL', 'Invento chino para escribir', '📜'], ['BRUJULA', 'Señala el norte', '🧭'], ['TELEFONO', 'Inventado por Bell', '☎️'], ['RADIO', 'Transmite ondas sonoras', '📻'],
      ['AVION', 'Los hermanos Wright lo hicieron volar', '✈️'], ['TREN', 'Vehículo sobre rieles', '🚂'], ['COHETE', 'Nave que va al espacio', '🚀'], ['MURALLA', 'Muro defensivo, como el de China', '🧱'],
      ['REVOLUCION', 'Cambio brusco de poder', '✊'], ['DEMOCRACIA', 'Gobierno del pueblo', '🗳️'], ['BANDERA', 'Símbolo de un país', '🚩'], ['MONEDA', 'Pieza metálica de dinero', '🪙'],
      ['GALEON', 'Gran barco de vela español', '⛵'], ['FARO', 'Torre luminosa para los barcos', '🗼']
    ] },
    { id: 'cg4', fr: 'Arts et Musique', sub: 'Pintores, música y cine', emoji: '🎨', words: [
      ['PICASSO', 'Pintor del Guernica', '🎨'], ['DALI', 'Pintor de los relojes derretidos', '🕰️'], ['GOGH', 'Van ___, pintor de «La noche estrellada»', '🌌'], ['MONET', 'Impresionista de los nenúfares', '🌸'],
      ['VINCI', 'Leonardo da ___, genio del Renacimiento', '🖌️'], ['GIOCONDA', 'La Mona Lisa también se llama La…', '😊'], ['GOYA', 'Pintor de «Los fusilamientos del 3 de mayo»', '🖼️'], ['FRIDA', 'Pintora mexicana de cejas famosas', '🌺'],
      ['MOZART', 'Niño prodigio de Salzburgo', '🎹'], ['BEETHOVEN', 'Compositor sordo de la Novena Sinfonía', '🎼'], ['BACH', 'Compositor barroco alemán', '🎻'], ['CHOPIN', 'Compositor polaco del piano', '🎹'],
      ['PIANO', 'Instrumento de teclas', '🎹'], ['GUITARRA', 'Instrumento de seis cuerdas', '🎸'], ['VIOLIN', 'Instrumento de arco', '🎻'], ['TROMPETA', 'Instrumento de metal brillante', '🎺'],
      ['BATERIA', 'Conjunto de tambores y platillos', '🥁'], ['FLAUTA', 'Instrumento de viento', '🎶'], ['ARPA', 'Instrumento de cuerdas de los ángeles', '🎶'], ['OPERA', 'Drama cantado', '🎭'],
      ['BALLET', 'Danza clásica', '🩰'], ['TANGO', 'Baile argentino', '💃'], ['SALSA', 'Género caribeño bailable', '🕺'], ['ROCK', 'Género de guitarras eléctricas', '🤘'],
      ['JAZZ', 'Género nacido en Nueva Orleans', '🎷'], ['CINE', 'El séptimo arte', '🎬'], ['OSCAR', 'Premio de Hollywood', '🏆'], ['ESCULTURA', 'Arte de tallar figuras', '🗿'],
      ['MUSEO', 'Lugar donde se exhiben obras', '🏛️'], ['ACUARELA', 'Pintura con agua', '🖌️'], ['LIENZO', 'Tela donde pinta el pintor', '🖼️'], ['PALETA', 'Tablero donde se mezclan colores', '🎨'],
      ['CORO', 'Grupo que canta a la vez', '🎤'], ['TEATRO', 'Arte de representar historias', '🎭']
    ] },
    { id: 'cg5', fr: 'Sport et Saveurs', sub: 'Deporte, comida y oficios', emoji: '⚽', words: [
      ['FUTBOL', 'El deporte del Mundial', '⚽'], ['TENIS', 'Deporte de raqueta y red', '🎾'], ['BALONCESTO', 'Deporte de canasta', '🏀'], ['NATACION', 'Deporte que se practica en piscina', '🏊'],
      ['CICLISMO', 'Deporte sobre dos ruedas', '🚴'], ['ATLETISMO', 'Carreras, saltos y lanzamientos', '🏃'], ['BEISBOL', 'Deporte de bate y guante', '⚾'], ['GOLF', 'Deporte de hoyos y palos', '⛳'],
      ['BOXEO', 'Deporte de guantes', '🥊'], ['ESQUI', 'Deslizarse sobre la nieve', '⛷️'], ['MEDALLA', 'Premio olímpico', '🏅'], ['COPA', 'Trofeo del campeón', '🏆'],
      ['GOL', 'Lo que se grita en el fútbol', '🥅'], ['PIZZA', 'Comida italiana redonda', '🍕'], ['PAELLA', 'Arroz valenciano', '🥘'], ['TACO', 'Tortilla mexicana rellena', '🌮'],
      ['SUSHI', 'Arroz y pescado japonés', '🍣'], ['QUESO', 'Se hace con leche cuajada', '🧀'], ['CAFE', 'Bebida de granos tostados', '☕'], ['PAN', 'Alimento de harina horneado', '🍞'],
      ['MANZANA', 'Fruta de Newton', '🍎'], ['PLATANO', 'Fruta amarilla y alargada', '🍌'], ['UVA', 'Fruta del vino', '🍇'], ['FRESA', 'Fruta roja con semillitas', '🍓'],
      ['ZANAHORIA', 'Hortaliza naranja', '🥕'], ['MEDICO', 'Cura a los enfermos', '🩺'], ['BOMBERO', 'Apaga los incendios', '🚒'], ['COCINERO', 'Prepara los platos', '🍳'],
      ['PILOTO', 'Conduce un avión', '✈️'], ['PROFESOR', 'Enseña en la clase', '🎓'], ['BICICLETA', 'Vehículo de pedales', '🚲'], ['HELADO', 'Postre frío en cono', '🍦'],
      ['CUMPLEANOS', 'Fiesta anual de tu nacimiento', '🎂'], ['PLAYA', 'Orilla de arena junto al mar', '🏖️']
    ] }
  ];
})(window.CRUCI_DATA);
