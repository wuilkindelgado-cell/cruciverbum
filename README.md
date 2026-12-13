# Cruciverbum Enchanté

Juego de crucigramas en **español, latín y cultura general**, ambientado en el universo de *Bibliothèque Enchantée*. Es una app web que se instala en el celular y funciona sin internet.

**Jugar:** https://wuilkindelgado-cell.github.io/cruciverbum/

## Qué tiene

- 5 salones temáticos con 20 niveles cada uno; se desbloquean juntando estrellas.
- Modos: español, latín (pista en español, respuesta en latín), cultura general, mixto, reto diario y crucigrama personalizado.
- Historia con personajes (el Libro Vivo, la Polilla Gris, el Códice Vetus), rangos, logros y racha diaria.
- Pistas con dibujos hechos en SVG/emoji: no carga imágenes y pesa muy poco.
- El progreso se guarda en el dispositivo (`localStorage`).

## Cómo funciona

- `js/gen.js` genera cada crucigrama de forma **determinista**: la misma semilla da siempre el mismo tablero (así el reto diario es igual para todos).
- `js/data.js` y `js/data2.js` son los bancos de palabras por salón e idioma.
- `sw.js` guarda la app en caché para jugar sin conexión.

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | Página única de la app |
| `js/app.js` | Lógica del juego, niveles, progreso y ajustes |
| `js/gen.js` | Generador de crucigramas |
| `js/data.js`, `js/data2.js` | Palabras y pistas |
| `js/story.js`, `js/art.js` | Historia y arte (mascota, escenas) |
| `css/`, `fonts/`, `icons/` | Estilos, tipografías e íconos |

## Ejecutar en local

No necesita compilar. Sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

**Tecnologías:** HTML, CSS, JavaScript (sin frameworks), PWA, GitHub Pages.
