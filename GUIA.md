# Guía rápida para editar el portfolio

[Ver la web](https://jtudaortiz.github.io/) · [Volver al repositorio](README.md) · [Comprobar el despliegue](https://github.com/jtudaortiz/jtudaortiz.github.io/actions)

## 1. Cambiar un texto en dos minutos

1. Abre [index.html](index.html) en GitHub. Pulsa el lápiz y busca con **Ctrl + F** una frase visible o la marca de la tabla.
2. Cambia las dos versiones. Por ejemplo, busca `Senior Transport Consultant` y edita el texto entre `<small lang=en>` y `</small>`. La línea siguiente contiene el español. Conserva las etiquetas, los identificadores y las comillas.
3. Revisa el diff y pulsa **Commit changes**. Un cambio en `main` se publica. Para probar varios ajustes juntos, trabaja en una rama y fusiónala cuando esté lista.
4. Abre la web al terminar el despliegue y comprueba el botón **ES / EN**. Si aún ves la versión anterior, recarga con **Ctrl + F5**.

Para probar sin publicar, descarga el ZIP del repositorio, descomprímelo y abre `index.html`. Mantén las carpetas juntas. También puedes usar el servidor local del [README](README.md). La web funciona sin compilación.

## 2. Localizar cada elemento

Las marcas en mayúsculas son comentarios del [HTML](index.html). En [styles.css](styles.css), busca los selectores de la última columna.

| Elemento | Qué buscar y editar | Diseño |
| --- | --- | --- |
| Título de pestaña y buscadores | `<title>` y `name="description"` | No aparecen en la portada |
| Cabecera y menú móvil | `MENU`, nombre, enlaces y textos. El destino `href="#about"` debe coincidir con un `id="about"` | `header`, `#sections`, `#menuToggle` |
| Portada | `HERO`, cargo, nombre, párrafos, botones. El botón de competencias ejecuta `show()` | `.hero`, `.intro p`, `h1`, `.cta`, `.secondary` |
| Contadores | `stats`. Modifica los años a mano. Proyectos y países se recalculan con las fichas. Los números del HTML son valores de respaldo | `.stats` |
| Mapa de portada | `continents` y `pins`. Cambia el encuadre en el primer `viewBox` | `.map`, `#pins` o las reglas de círculos |
| Tres casos de gestión | `MANAGEMENT`, luego `data-platform`, `etihad-rail` o `business-development`. Edita título, problema, aportación y enlace | `.casegrid`, `.case`, `.casefoot` |
| Trayectoria | `EXPERIENCE`. Cada `tenure` agrupa una empresa. Duplica un `<li>…</li>` dentro de `milestones` para añadir un hito | `.employer`, `.milestones`, `.story` |
| Mapa por países | `PROJECT MAP` para textos. En [app.js](app.js), `drawCountries()` genera los puntos y el panel | `.maplayout`, `#mapview`, `#projectpane` |
| Listado y mapa filtrable | `PROJECT CATALOGUE` para títulos. Las fichas proceden de [projects.js](projects.js). En [app.js](app.js), `render()` crea la lista y `draw()` los puntos | `#quick`, `.filters`, `#list`, `#geo` |
| Herramientas y GitHub | `TOOLS`. En `kit` edita las competencias. Duplica un bloque `toolcard` completo para otro repositorio y cambia sus textos, gráfico, tecnologías y enlace `href` | `.kit`, `.toolcard`, `.stack` |
| Formación | `EDUCATION`. Duplica un bloque `course` dentro del grupo correcto. Cada `summary` da título a un desplegable | `.study`, `.course` |
| Contacto y pie | `CONTACT`, ciudad, invitación, direcciones de LinkedIn y GitHub, firma y enlace al inicio | `.reach`, `footer` |

Los casos y la trayectoria tienen su propia redacción. Si actualizas Etihad Rail, comprueba también la ficha con `"id": 8`. El botón `toSkills(8)` abre esa ficha. El desarrollo de negocio enlaza a `#typsa` porque abarca toda la etapa.

## 3. Ampliar el catálogo

En [projects.js](projects.js), duplica la última ficha justo antes de `];`. Separa las fichas con una coma. **Añade al final y conserva el orden**. El primer proyecto tiene ID 0, por lo que al pasar de 18 a 19 fichas corresponde el ID 18. El siguiente será 19. Usa `featured` para cambiar el orden visible.

Ejemplo de estructura. Sustituye el contenido de muestra por información publicable antes de guardar.

```js
{
  "id": 18,
  "country": "Spain",
  "place": ["Spain", "España"],
  "lat": 40.42,
  "lon": -3.70,
  "year": "2026",
  "company": "Empresa",
  "title": ["Project title", "Título del proyecto"],
  "ask": ["What decision was needed?", "¿Qué decisión había que tomar?"],
  "work": ["My role and the outcome.", "Mi aportación y el resultado."],
  "job": ["Consultant", "Consultor"],
  "methods": ["GIS · Python", "SIG · Python"],
  "tags": ["spatial", "coord"],
  "cat": 2
}
```

- Usa siempre inglés primero y español después. Mantén el año entre comillas. Puedes añadir `"url"` con un enlace público al proyecto. Evita información confidencial y documentos internos.
- Reutiliza el nombre exacto de `country` y el rol inglés de `job` para evitar filtros duplicados. Los desplegables de país, rol y año se rellenan automáticamente.
- Las coordenadas son decimales. Oeste y sur llevan signo negativo. El mapa filtrable usa cada ficha. La portada y el mapa por países toman el primer punto de cada país.
- Si añades un país europeo, incluye su nombre inglés en `europeCountries` de [app.js](app.js). Si queda fuera del encuadre, revisa los `viewBox` y `fit()`. Los trazados ferroviarios de detalle se asignan por separado a los ID 6, 9 y 16.
- Los colores dependen de las etiquetas en `draw()`. Conserva `cat` por compatibilidad. La leyenda sigue el orden datos, modelización, ejecución y estrategia.

## 4. Destacados, filtros y diseño

**Destacados.** En la primera línea de configuración de [app.js](app.js), `const featured = [0, 8, 10, 12];` fija el orden y el número de fichas iniciales. Para abrir con Etihad Rail, usa `[8, 0, 10, 12]`. Elige ID existentes sin repetir.

**Filtros.** Asigna a cada ficha claves de [tags.js](tags.js), por ejemplo `pm` y `stakeholder`. Al elegir varias se exigen todas. Para renombrar una etiqueta, cambia sus traducciones y conserva la clave. Para cambiar los botones rápidos, busca `$('quick')` en `controls()`. Si añades una clave al final, amplía el intervalo correspondiente en `alltags`. Los intervalos incluyen el inicio y excluyen el final. Revisa también los grupos de colores de `draw()`.

**Estilo.** En [styles.css](styles.css), `body` define la tipografía general, `.ink` el fondo azul y `.cta` el botón verde. Para probar otro color solo en la portada, añade al final del archivo una regla como esta.

```css
.hero .cta { background: #ffcf82; color: #071d31; }
@media (max-width: 850px) {
  .hero .intro p { font-size: 18px; }
}
```

Los archivos de [assets](assets) contienen la geometría y Leaflet. Para mover puntos basta con editar las coordenadas en las fichas. Conserva las atribuciones del mapa y la licencia.

## 5. Comprobar y deshacer

- Prueba en móvil y escritorio. Cambia de idioma, abre un caso, alterna Mundo y Europa, selecciona un país y abre su ficha. Combina dos filtros, límpialos y despliega todos los proyectos.
- Si desaparecen los mapas o las fichas, abre la consola con **F12**. Comprueba comas, comillas, corchetes, ID y claves de etiquetas. Evita pegar HTML en los textos de proyectos.
- Para recuperar una edición, abre **History** en el archivo, copia la versión que funcionaba y guárdala como un nuevo commit. Si trabajas con Git y el cambio tiene su propio commit, puedes ejecutar `git revert SHA` y después `git push`.
