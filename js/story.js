/* Historia de Cruciverbum Enchanté: parte del universo de la Bibliothèque Enchantée y de su Libro Vivo.
   Hablantes: m = el Libro Vivo (mascota) · n = narración · p = la Polilla Gris · c = el Códice Vetus.
   Marcadores: {n} = nombre del lector, {yo} = cómo se presenta el Libro Vivo. */
(function (root) {
  'use strict';
  const m = (mood, t) => ({ w: 'm', mood, t });
  const n = t => ({ w: 'n', t });
  const p = t => ({ w: 'p', t });
  const c = t => ({ w: 'c', t });

  const ES = {
    title: 'Las Letras Perdidas', sub: 'Una Polilla Gris, un Catálogo roto y cinco Reliquias',
    prologue: [
      n('Era una noche tranquila en la Bibliothèque Enchantée. Las velas ardían, los estantes susurraban… hasta que una de ellas se apagó.'),
      m('wow', '¡{n}! ¡Menos mal que llegas! Algo terrible acaba de pasar en la biblioteca.'),
      m('happy', 'Por si no me conoces: soy {yo}. Y hoy necesito a un lector de verdad.'),
      m('sad', 'Una polilla gris salió de un libro viejo y se comió las letras del Gran Catálogo. ¡Las palabras se están desarmando!'),
      p('Fsss… tintaaa… letraaas… qué hambre de historias…'),
      m('idle', 'La llamo la Polilla Gris. Sin el Catálogo, ni yo recordaría mi propio título.'),
      m('cheer', 'Pero tú puedes devolver las palabras a su sitio: cada crucigrama enciende una vela. Recorreremos los cinco salones y reuniremos cinco Reliquias. ¿Empezamos?')
    ],
    chapters: [
      { // Le Salon de Lecture
        intro: [
          n('El Salón de Lectura, donde todo lector empieza. Los libros están abiertos, pero sus páginas se ven en blanco.'),
          m('wow', '¡Mira! Las palabras se han caído de las páginas. Si las colocas en la cuadrícula, volverán a su sitio.'),
          m('wink', 'Truco de bibliotecario: empieza por las palabras cortas y deja que las letras se crucen.')
        ],
        mid: [
          m('happy', '¡Lo estás haciendo genial, {n}! Mira, las páginas empiezan a llenarse otra vez.'),
          p('Fsss… alguien está arreglando mi banquete… ¿quién eres?'),
          m('wow', '¡Era ella! Se escondió entre los estantes. ¡Sigue, que nos está observando!')
        ],
        outro: [
          m('cheer', '¡Salón recuperado! Las páginas vuelven a tener letras.'),
          n('Entre las hojas aparece algo dorado: el Marcapáginas de Oro, que guarda el lugar de toda historia.'),
          m('happy', 'Primera Reliquia. Faltan cuatro.')
        ],
        relic: { e: '🔖', name: 'Marcapáginas de Oro', desc: 'Nunca pierdas el lugar de tu historia.' }
      },
      { // La Bibliothèque
        intro: [
          n('Tras una puerta tallada se abre la biblioteca propiamente dicha: escaleras, fichas, silencio… y un candelabro apagado.'),
          m('idle', 'Aquí se guardan los catálogos. La polilla se ha comido casi todas las fichas.'),
          m('wink', 'Shhh… se resuelve en silencio. Las bibliotecas se respetan.')
        ],
        mid: [
          p('No… no quiero hacer daño. Es que nadie me lee… y tengo tanta hambre de palabras…'),
          m('wow', '¿La has oído? Parecía triste, no malvada.'),
          m('idle', 'Hmm… sigamos. Quizá haya algo que entender.')
        ],
        outro: [
          m('cheer', '¡Fichas en orden! El candelabro se ha vuelto a encender.'),
          n('En un cajón secreto brilla la Llave del Archivo, la que abre las historias más antiguas.'),
          m('happy', 'Segunda Reliquia. ¡Ahora, a la magia!')
        ],
        relic: { e: '🗝️', name: 'Llave del Archivo', desc: 'Hay historias que solo se abren con paciencia.' }
      },
      { // Magie et Enchantements
        intro: [
          n('En el Salón de Magia flotan libros, brillan las runas y un caldero burbujea solo.'),
          m('wow', 'Aquí la cosa se pone peligrosa: la polilla se comió hechizos enteros. ¡Hay conjuros desordenados por todas partes!'),
          m('wink', 'No te asustes: la magia de las palabras solo funciona si las escribes bien.')
        ],
        mid: [
          n('Un espejo mágico muestra un reflejo extraño: una mariposa gris de alas rotas.'),
          m('wow', '¿Esa es… la polilla? ¡Parece pequeña y asustada!'),
          m('idle', 'Quizá comió letras porque ningún libro la deja leer. Sigamos: el Espejo de la Reina sabrá más.')
        ],
        outro: [
          m('cheer', '¡Hechizos restaurados! Las runas brillan otra vez.'),
          n('Una pluma de fénix cae en tus manos. Dicen que escribe sola cuando la historia es buena.'),
          m('happy', 'Tercera Reliquia: la Pluma de Fénix.')
        ],
        relic: { e: '✒️', name: 'Pluma de Fénix', desc: 'Lo que se escribe con ganas renace de sus cenizas.' }
      },
      { // Versailles et le Rococo
        intro: [
          n('El Salón de Versalles: espejos, seda, encajes y una galería llena de luz de velas.'),
          m('happy', '¡Mi parte favorita! Qué elegancia… Aquí la polilla se comió los vestidos de las palabras.'),
          m('wink', 'Pisa con cuidado: el suelo está recién encerado.')
        ],
        mid: [
          n('El Espejo de la Reina se empaña y muestra un recuerdo: una pequeña polilla frente a una biblioteca vacía, sin nadie que abriera un solo libro.'),
          m('sad', 'Era la última criatura que vivía de la lectura… y nadie leía. Por eso empezó a comerse las letras.'),
          m('happy', 'No la vamos a castigar, {n}. Vamos a darle algo que leer.')
        ],
        outro: [
          m('cheer', '¡Galería restaurada! Los espejos brillan.'),
          n('La Reina deja a tus pies su Espejo de Mano: refleja lo que de verdad somos.'),
          m('happy', 'Cuarta Reliquia. Solo falta la última… y la polilla.')
        ],
        relic: { e: '🪞', name: 'Espejo de la Reina', desc: 'Mira bien: casi todo monstruo es alguien que está solo.' }
      },
      { // Grands Auteurs
        intro: [
          n('El último salón guarda las grandes obras de la humanidad: Quijotes, Hamlets, Alicias… todos sin su nombre.'),
          m('wow', 'Si el Catálogo se pierde aquí, se pierde para siempre. ¡Es nuestra última oportunidad!'),
          m('cheer', '{n}, falta poco. ¡Los grandes autores nos miran!')
        ],
        mid: [
          p('Fsss… ¿por qué me ayudas? Yo… me comí tus letras.'),
          m('happy', 'Porque leer también es perdonar. Y mira: aún tengo un libro que ofrecerte.'),
          n('La polilla se acerca, tímida, y se posa sobre una página abierta. Empieza a leer.')
        ],
        outro: [
          m('cheer', '¡Lo conseguimos! ¡Todos los autores tienen su nombre de nuevo!'),
          n('Cae una gota de Tinta Eterna, la que nunca se seca.'),
          m('happy', 'Quinta Reliquia. Con ellas, el Catálogo puede volver a escribirse.')
        ],
        relic: { e: '🖋️', name: 'Tinta Eterna', desc: 'Una historia leída nunca se olvida.' }
      }
    ],
    epilogue: [
      n('Las cinco Reliquias brillan sobre el Gran Catálogo. Tú escribes la última palabra: «LECTOR».'),
      n('Las letras vuelan de regreso a sus páginas. La Polilla Gris se llena de luz y sus alas se vuelven doradas.'),
      p('Gracias… ahora tengo qué leer. Seré la guardiana de los marcapáginas.'),
      m('cheer', '¡{n}, eres el mejor lector que ha pisado esta biblioteca! Las velas están encendidas y no volverán a apagarse.'),
      m('wink', 'Pero hay rumores… en el rincón más antiguo duerme un códice que habla latín. ¿Probamos el modo Latina?')
    ]
  };

  const LA = {
    title: 'El Códice Olvidado', sub: 'Un pergamino que habla latín y cinco frases eternas',
    prologue: [
      n('Detrás del último estante, bajo siglos de polvo, algo se mueve: un pergamino enrollado y atado con una cinta roja.'),
      m('wow', '¡{n}! ¡Ven rápido! Este pergamino murmura… ¡y habla en latín!'),
      c('…vox… antiqua… Salve… ¿quis es?'),
      m('happy', 'Pregunta quién eres. Es el Códice Vetus, mi tatarabuelo… ¡de los libros!'),
      c('Dormía… mis palabras se han vuelto polvo. Solo un lector puede despertarme.'),
      m('cheer', 'Cada crucigrama en latín le devolverá la voz. Cinco salones, cinco reliquias romanas, cinco frases eternas. ¿Aceptas?')
    ],
    chapters: [
      { // Primi Verba
        intro: [
          n('Primi Verba: las primeras palabras que aprende todo latino: agua, tierra, fuego, luz…'),
          c('Liber… aqua… terra… ¡mis primeras palabras! Escríbelas bien, joven lector.'),
          m('wink', 'Recuerda: la pista va en español y la respuesta en latín.')
        ],
        mid: [
          m('happy', '¡Mira cómo se ilumina el pergamino! Ya recuerda algunas palabras.'),
          c('Sí… sí… «VITA»… vida… recuerdo la vida de Roma…')
        ],
        outro: [
          m('cheer', '¡Lo logramos!'),
          n('El Códice se estira y deja caer una Tablilla de Cera, donde antiguamente se escribían las lecciones.'),
          c('«Veni, vidi, vici»: llegué, vi, vencí. Así empiezan los lectores valientes.')
        ],
        relic: { e: '📜', name: 'Tablilla de Cera', desc: 'Donde empieza toda lección.', phrase: 'Veni, vidi, vici', trans: 'Llegué, vi, vencí' }
      },
      { // Domus Romana
        intro: [
          n('La Domus Romana: atrio, hogar, mesa y familia.'),
          c('Mi casa… mi lar… ¿dónde está el fuego del hogar?'),
          m('happy', 'Ayúdalo a recordar los nombres de la casa y de la familia.')
        ],
        mid: [
          c('Mater… pater… filius… recuerdo a mi familia de lectores…'),
          m('sad', 'Se emociona, el abuelito. Sigue, que ya casi se acuerda de todo.')
        ],
        outro: [
          n('En el atrio brilla un Lar Familiar, el pequeño dios que protege el hogar.'),
          c('«Carpe diem»: aprovecha el día. Lo escribió el poeta Horacio.'),
          m('cheer', 'Dos reliquias. ¡El Códice ya sonríe!')
        ],
        relic: { e: '🏺', name: 'Lar Familiar', desc: 'El hogar es donde alguien te recuerda.', phrase: 'Carpe diem', trans: 'Aprovecha el día' }
      },
      { // Mythologia
        intro: [
          n('Mythologia: templos, rayos y dioses que miraban desde el Olimpo.'),
          m('wow', '¡Júpiter, Venus, Minerva…! El Códice los conoce a todos.'),
          c('Los dioses jamás olvidan a quien los nombra.')
        ],
        mid: [
          n('Un trueno retumba: el Códice acaba de recordar el nombre de Júpiter.'),
          c('IUPPITER… sí… el Tonante. Ahora recuerdo el cielo.'),
          m('cheer', '¡Está recuperando fuerza! Ánimo, {n}.')
        ],
        outro: [
          n('Un pequeño rayo dorado queda en tus manos: el Rayo de Júpiter.'),
          c('«Alea iacta est»: la suerte está echada. Cruzar el Rubicón no fue poca cosa.'),
          m('happy', 'Tres reliquias. ¡Seguimos!')
        ],
        relic: { e: '⚡', name: 'Rayo de Júpiter', desc: 'Quien nombra a los dioses, los despierta.', phrase: 'Alea iacta est', trans: 'La suerte está echada' }
      },
      { // Natura et Animalia
        intro: [
          n('Bosques, ríos, águilas y lobos: la naturaleza que inspiró a los poetas romanos.'),
          c('Lupus… aquila… cervus… la loba que crio a Rómulo…'),
          m('wink', 'Latín y naturaleza: dos amigos de siempre.')
        ],
        mid: [
          m('happy', '¡Escucha! Se oye un águila sobre los árboles.'),
          c('Aquila… ave de Roma… las legiones la seguían a la batalla.')
        ],
        outro: [
          n('Un Águila de bronce, insignia de las legiones, aparece entre las hojas.'),
          c('«Per aspera ad astra»: por el camino difícil hasta las estrellas.'),
          m('cheer', '¡Cuatro reliquias! Solo falta una.')
        ],
        relic: { e: '🦅', name: 'Águila de la Legión', desc: 'Quien vuela alto ve más lejos.', phrase: 'Per aspera ad astra', trans: 'Por el camino difícil hasta las estrellas' }
      },
      { // Sapientia et Mores
        intro: [
          n('Sapientia et Mores: la sabiduría, la ley y los verbos que mueven el mundo.'),
          m('wow', '¡Última etapa! Si la completas, el Códice despertará del todo.'),
          c('Legere… scribere… discere… los verbos del lector.')
        ],
        mid: [
          c('Joven lector… escribes mejor de lo que yo recordaba.'),
          m('happy', '¡Y eso que el abuelito es un códice exigente!')
        ],
        outro: [
          n('Una Corona de Laurel aparece sobre el pergamino: el premio de los sabios.'),
          c('«Sapere aude»: atrévete a saber.'),
          m('cheer', '¡Cinco reliquias! ¡Lo hemos conseguido!')
        ],
        relic: { e: '🌿', name: 'Corona de Laurel', desc: 'El premio de quien se atreve a aprender.', phrase: 'Sapere aude', trans: 'Atrévete a saber' }
      }
    ],
    epilogue: [
      n('Las cinco reliquias romanas rodean al Códice. Se despliega por completo y sus letras doradas brillan una a una.'),
      c('Salve, lector. Soy el Códice Vetus, y hoy vuelvo a hablar gracias a ti.'),
      m('cheer', '¡Abuelito!'),
      c('Lleva siempre contigo estas cinco frases: son tu pasaporte a cualquier biblioteca del mundo.'),
      n('Desde esa noche, el Códice descansa en el estante más alto, y el Libro Vivo lo visita cada día para que le lea en voz alta.'),
      m('wink', 'Y tú, {n}, ya puedes decir con orgullo: «Lector sum»… soy lector. Fin… ¡o hasta el próximo capítulo!')
    ]
  };

  root.CRUCI_STORY = { es: ES, la: LA };
})(window);
