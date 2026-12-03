# 🎓 Proyecto 01 — Registro de estudiantes (CRUD) paso a paso

Vas a construir el registro de estudiantes de la Academia Aroma: una página para **crear, modificar y eliminar** estudiantes, **ordenarlos** por nombre, edad o promedio y **filtrarlos** por edad y calificaciones. Por dentro, todo se resuelve con las colecciones del módulo: un **arreglo** de objetos, un **`Set`** y un **`Map`**.

![Vista del proyecto terminado: formulario a la izquierda, tarjetas de resumen, filtros y tabla de estudiantes a la derecha](img/vista-final.png)

| Paso | Qué construís | Lo que practicás |
|---|---|---|
| 0 | El archivo conectado | — |
| 1 | La lista y la tabla | arreglo de objetos, `for...of`, desestructuración, `Map` de niveles |
| 2 | Crear estudiantes | `FormData`, `Object.fromEntries`, `push`, spread, `Set` de nombres |
| 3 | Modificar y eliminar | `find`, `findIndex`, spread para combinar, `splice` |
| 4 | Ordenar | `sort` sobre una copia `[...lista]`, `Map` de comparadores |
| 5 | Filtrar | `filter`, `Set` de cursos |
| 6 | Resumen por curso | `Map` con `get`, `set` y `size` |
| 7 | Guardar los datos | `JSON.stringify` y `JSON.parse` |

> 🧰 **Herramientas prestadas.** Lo central es del módulo 03: objetos, desestructuración, spread, JSON, arreglos, `Set`, `Map` y `FormData`. Para que la página funcione aparecen temas de módulos siguientes: leer y cambiar la página (`getElementById`, `innerHTML`, `textContent`, `classList`), eventos escritos en el HTML (`onclick`, `onsubmit`, `oninput`), `confirm`, `localStorage` y la ventana `<dialog>`. Cada uno se explica en una línea; por ahora alcanza con entender qué hace.

## 🗺️ Mapa del proyecto

```text
codigo/
├── index.html          encabezado, formulario, filtros y tabla (preparación)
├── css/
│   └── estilos.css     diseño (preparación)
└── js/
    └── estudiantes.js  toda la lógica (pasos 0 a 7)
```

| Función | Para qué sirve | Paso |
|---|---|---|
| `promedio(notas)` / `nivel(prom)` | Calculan el promedio y su nivel (Superior, Alto, Básico, Bajo). | 1 |
| `pintarTabla(lista)` | Dibuja una fila por estudiante. | 1 |
| `leerFormulario()` / `validar(e)` | Convierten el formulario en un objeto y lo revisan. | 2 |
| `guardar()` | Crea un estudiante (paso 2) o guarda los cambios (paso 3). | 2 y 3 |
| `editar(id)` / `eliminar(id)` | Llevan un estudiante al formulario / lo quitan de la lista. | 3 |
| `ordenar(lista)` / `filtrar(lista)` | Devuelven una lista **nueva**: la original no cambia. | 4 y 5 |
| `vista()` | La lista que se ve: filtrada y ordenada. | 1, 4 y 5 |
| `pintarCursos()` / `pintarResumen(lista)` | Opciones de curso y tarjetas de resumen. | 5 y 6 |
| `guardarDatos()` / `cargarDatos()` | Guardan y recuperan la lista como JSON. | 7 |
| `actualizar()` | Vuelve a dibujar todo después de cada cambio. | 1 a 7 |

### 📚 Qué colección usa cada parte, y por qué

| Colección | Dónde | Por qué esa |
|---|---|---|
| **Arreglo** de objetos | `estudiantes` | Hay que mantener un orden, recorrerla, agregar, quitar, buscar, filtrar y ordenar. |
| **Objeto** | Cada estudiante | Agrupa datos con nombre: `nombre`, `edad`, `curso`, `notas`. |
| **`Set`** | Nombres registrados y cursos | Guarda cada valor **una sola vez** y responde rápido con `has`. |
| **`Map`** | Niveles, comparadores y resumen por curso | Asocia una **clave** con un **valor** y recuerda el orden en que se agregaron. |
| **JSON** | `localStorage` y «Ver JSON» | Convierte la lista en texto para guardarla o mostrarla. |

## ✅ Requisitos

Un navegador (consola con **F12**) y un editor como VS Code.

## 📁 Preparación

Creá la carpeta `codigo/` con las subcarpetas `css/` y `js/`. La página y sus estilos **se escriben una sola vez**: ya traen todos los botones y campos, aunque algunos empiezan a funcionar en pasos posteriores.

#### 📄 Creá `codigo/index.html`

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Registro de estudiantes | Academia Aroma</title>
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <header>
      <h1>🎓 Registro de estudiantes</h1>
      <span class="subtitulo">Academia Aroma</span>
      <div class="acciones">
        <button type="button" onclick="verJson()">{ } Ver JSON</button>
        <button type="button" onclick="restablecer()">↺ Restablecer</button>
      </div>
    </header>

    <!-- Izquierda: crear y modificar -->
    <aside>
      <h2 id="titulo-formulario">➕ Nuevo estudiante</h2>

      <!-- return false: la tecla Enter no recarga la página -->
      <form id="formulario" novalidate onsubmit="guardar(); return false">
        <label for="nombre">Nombre completo</label>
        <input id="nombre" name="nombre" placeholder="Ej.: Ana Torres" autocomplete="off">

        <div class="fila">
          <div>
            <label for="edad">Edad</label>
            <input id="edad" name="edad" type="number" min="5" max="100" placeholder="18">
          </div>
          <div>
            <label for="curso">Curso</label>
            <input id="curso" name="curso" list="lista-cursos" placeholder="JavaScript" autocomplete="off">
            <datalist id="lista-cursos"></datalist>
          </div>
        </div>

        <label for="notas">Calificaciones (de 0 a 5, separadas por comas)</label>
        <input id="notas" name="notas" placeholder="4.5, 3.8, 4" autocomplete="off">

        <p id="mensaje" class="mensaje"></p>

        <div class="botones">
          <button id="boton-guardar" class="principal">Crear estudiante</button>
          <button id="boton-cancelar" type="button" class="oculto" onclick="cancelarEdicion()">Cancelar</button>
        </div>
      </form>
    </aside>

    <!-- Derecha: resumen, filtros y tabla -->
    <main>
      <section id="tarjetas" class="tarjetas"></section>

      <form id="filtros" class="filtros" oninput="actualizar()" onsubmit="return false">
        <div class="campo ancho">
          <label for="buscar">🔎 Buscar por nombre</label>
          <input id="buscar" name="buscar" type="search" placeholder="Escribí un nombre">
        </div>
        <div class="campo">
          <label for="filtro-curso">Curso</label>
          <select id="filtro-curso" name="curso">
            <option value="">Todos</option>
          </select>
        </div>
        <div class="campo corto">
          <label for="edad-min">Edad desde</label>
          <input id="edad-min" name="edadMin" type="number" min="0" placeholder="—">
        </div>
        <div class="campo corto">
          <label for="edad-max">Edad hasta</label>
          <input id="edad-max" name="edadMax" type="number" min="0" placeholder="—">
        </div>
        <div class="campo corto">
          <label for="nota-min">Promedio desde</label>
          <input id="nota-min" name="notaMin" type="number" min="0" max="5" step="0.1" placeholder="—">
        </div>
        <div class="campo">
          <label for="estado">Estado</label>
          <select id="estado" name="estado">
            <option value="todos">Todos</option>
            <option value="aprobados">Aprobados</option>
            <option value="reprobados">Reprobados</option>
          </select>
        </div>
        <div class="campo">
          <label for="orden">Ordenar por</label>
          <select id="orden" name="orden">
            <option value="nombre-asc">Nombre (A → Z)</option>
            <option value="nombre-desc">Nombre (Z → A)</option>
            <option value="edad-asc">Edad (menor primero)</option>
            <option value="edad-desc">Edad (mayor primero)</option>
            <option value="promedio-desc">Promedio (mayor primero)</option>
            <option value="promedio-asc">Promedio (menor primero)</option>
          </select>
        </div>
        <button type="reset" onclick="setTimeout(actualizar)">Limpiar filtros</button>
      </form>

      <section id="por-curso" class="por-curso"></section>

      <p id="contador" class="contador"></p>
      <div class="tabla-contenedor">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Edad</th>
              <th>Curso</th>
              <th>Calificaciones</th>
              <th>Promedio</th>
              <th></th>
            </tr>
          </thead>
          <tbody id="tabla"></tbody>
        </table>
      </div>
    </main>

    <!-- Ventana con el JSON de la lista que se ve -->
    <dialog id="ventana-json">
      <h2>{ } JSON de la lista</h2>
      <pre id="json"></pre>
      <form method="dialog">
        <button class="principal">Cerrar</button>
      </form>
    </dialog>

    <script src="js/estudiantes.js"></script>
  </body>
</html>
```

Fijate en cuatro detalles del HTML:

- Los campos del formulario tienen **`name`**: es lo que `FormData` usa para leerlos (paso 2).
- `novalidate` apaga los avisos automáticos del navegador: los errores los revisa y muestra **nuestro** JavaScript.
- El formulario de filtros tiene `oninput="actualizar()"`: cada vez que cambia **cualquier** campo de adentro, se vuelve a dibujar la lista.
- **Limpiar filtros** es un botón `type="reset"`: vacía el formulario de filtros. `setTimeout(actualizar)` espera a que termine de vaciarse y recién entonces vuelve a dibujar.

#### 📄 Creá `codigo/css/estilos.css`

```css
* {
  box-sizing: border-box;
}

/* Toda la pantalla: encabezado arriba, formulario a la izquierda y lista a la derecha */
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 340px 1fr;
  grid-template-rows: auto 1fr;
  background: #f3f5fb;
  font-family: Ubuntu, system-ui, sans-serif;
  color: #1d2433;
}

header {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 24px;
  background: #3b4cca;
  color: #fff;
}

h1,
h2 {
  margin: 0;
}

h1 {
  font-size: 22px;
}

h2 {
  font-size: 18px;
}

.subtitulo {
  opacity: 0.8;
}

.acciones {
  margin-left: auto;
  display: flex;
  gap: 8px;
}

header button {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  border-color: rgba(255, 255, 255, 0.35);
}

button {
  padding: 8px 14px;
  border: 1px solid #c9cfe0;
  border-radius: 8px;
  background: #fff;
  color: #1d2433;
  font: inherit;
  cursor: pointer;
}

button:hover {
  filter: brightness(0.95);
}

button.principal {
  background: #3b4cca;
  border-color: #3b4cca;
  color: #fff;
  font-weight: bold;
}

.oculto {
  display: none;
}

label {
  display: block;
  margin: 12px 0 4px;
  font-size: 13px;
  color: #5b6478;
}

input,
select {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #c9cfe0;
  border-radius: 8px;
  background: #fff;
  font: inherit;
}

input:focus,
select:focus {
  outline: 2px solid #8f9bf0;
  border-color: #3b4cca;
}

/* Formulario de la izquierda */
aside {
  padding: 20px;
  background: #fff;
  border-right: 1px solid #e1e5f0;
}

aside.editando {
  background: #fff8e6;
}

.fila {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: 10px;
}

.botones {
  display: flex;
  gap: 8px;
}

.botones .principal {
  flex: 1;
}

.mensaje {
  min-height: 20px;
  margin: 12px 0;
  font-size: 14px;
}

.mensaje.error {
  color: #c62828;
}

.mensaje.ok {
  color: #2e7d32;
}

/* Parte derecha */
main {
  padding: 20px 24px;
  min-width: 0;
}

.tarjetas {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.tarjeta {
  padding: 14px 16px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(29, 36, 51, 0.12);
}

.tarjeta span {
  display: block;
  font-size: 13px;
  color: #5b6478;
}

.tarjeta strong {
  font-size: 26px;
}

.filtros {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 10px;
  margin: 16px 0;
  padding: 14px 16px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(29, 36, 51, 0.12);
}

.filtros label {
  margin-top: 0;
}

.campo {
  width: 150px;
}

.campo.ancho {
  flex: 1;
  min-width: 180px;
}

.campo.corto {
  width: 100px;
}

.por-curso {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip-curso {
  padding: 6px 12px;
  border-radius: 999px;
  background: #e5e8fb;
  font-size: 13px;
}

.contador {
  margin: 14px 0 8px;
  font-size: 14px;
  color: #5b6478;
}

/* La tabla */
.tabla-contenedor {
  overflow-x: auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(29, 36, 51, 0.12);
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 10px 14px;
  border-bottom: 1px solid #eef0f6;
  text-align: left;
}

th {
  font-size: 13px;
  color: #5b6478;
  background: #f8f9fd;
}

tr.seleccionado {
  background: #fff8e6;
}

td.vacia {
  padding: 30px;
  text-align: center;
  color: #5b6478;
}

.nota {
  display: inline-block;
  margin: 2px;
  padding: 2px 8px;
  border-radius: 6px;
  background: #eef0f6;
  font-size: 13px;
}

.nota.baja {
  background: #fde4e4;
  color: #c62828;
}

.nivel {
  display: inline-block;
  min-width: 110px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: bold;
}

.nivel.superior {
  background: #dff3e4;
  color: #1b6b32;
}

.nivel.alto {
  background: #e1ecfd;
  color: #1f4fa8;
}

.nivel.basico {
  background: #fff1d6;
  color: #8a5a00;
}

.nivel.bajo {
  background: #fde4e4;
  color: #c62828;
}

td.botones-fila {
  white-space: nowrap;
  text-align: right;
}

td.botones-fila button {
  padding: 5px 10px;
}

/* Ventana del JSON */
dialog {
  width: min(640px, 90vw);
  border: none;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

dialog::backdrop {
  background: rgba(29, 36, 51, 0.5);
}

pre {
  max-height: 60vh;
  overflow: auto;
  padding: 14px;
  border-radius: 8px;
  background: #1d2433;
  color: #d6ddff;
  font-size: 13px;
}

@media (max-width: 800px) {
  body {
    display: block;
  }

  header {
    flex-wrap: wrap;
  }

  .acciones {
    margin-left: 0;
  }

  aside {
    border-right: none;
    border-bottom: 1px solid #e1e5f0;
  }
}
```

## 🚀 Paso 0 · Conectar el archivo

Comprobamos que la página carga el `.js`.

#### 📄 Creá `codigo/js/estudiantes.js`

```js
console.log('Registro listo');
```

▶️ Abrí `index.html` en el navegador. La página se ve con su diseño, pero vacía; la consola (F12) muestra `Registro listo`.

- [ ] Veo el diseño y el mensaje en la consola.

## 📋 Paso 1 · La lista y la tabla

La lista es un **arreglo de objetos**: cada estudiante tiene un `id` (un número que nunca se repite), `nombre`, `edad`, `curso` y un arreglo `notas`.

- `promedio` recorre las notas con `for...of` y las suma.
- `niveles` es un **`Map`**: a cada nombre de nivel le asocia un objeto con la nota mínima y la clase de CSS. Como un `Map` **recuerda el orden** en que se agregan las claves, `nivel` lo recorre de Superior a Bajo y devuelve el primero que alcanza. Con `{ nombre, ...datos }` arma un objeto nuevo que junta el nombre con los datos (spread).
- `pintarTabla` **desestructura** cada estudiante (`const { id, nombre, ... } = estudiante`) y arma una fila con una plantilla de texto. `innerHTML` pone las filas en la tabla.
- `escapar` cambia `<` y `>` por códigos seguros: así, si alguien escribe `<b>Ana</b>` como nombre, se ve el texto tal cual y no se interpreta como HTML.
- `vista` devuelve la lista que se ve y `actualizar` dibuja todo. Por ahora son simples; crecen en los pasos siguientes.

> 💡 `idEditando` y `estudiantes` se declaran con `let` porque cambian más adelante: `idEditando` en el paso 3 y `estudiantes` en el paso 7.

#### 📄 Reemplazá **todo** el contenido de `codigo/js/estudiantes.js`

```js
// ─── Paso 1 · Los datos ───────────────────────────────────────

// La lista (arreglo) de estudiantes: cada estudiante es un objeto
let estudiantes = [
  { id: 1, nombre: 'Ana Torres', edad: 19, curso: 'JavaScript', notas: [4.5, 4.0, 4.8] },
  { id: 2, nombre: 'Bruno Díaz', edad: 23, curso: 'Python', notas: [3.0, 2.5, 3.5] },
  { id: 3, nombre: 'Carla Méndez', edad: 17, curso: 'JavaScript', notas: [2.0, 3.0, 2.8] },
  { id: 4, nombre: 'Diego Ruiz', edad: 28, curso: 'Bases de datos', notas: [4.2, 3.9, 4.4] },
  { id: 5, nombre: 'Elena Gómez', edad: 21, curso: 'Python', notas: [5.0, 4.7, 4.9] },
  { id: 6, nombre: 'Felipe Rojas', edad: 31, curso: 'Bases de datos', notas: [3.4, 3.1, 2.9] },
];

// El id que recibirá el próximo estudiante
let siguienteId = 7;

// El id del estudiante que se está modificando (null: ninguno; se usa en el paso 3)
let idEditando = null;

// Nota mínima para aprobar
const NOTA_APROBATORIA = 3;

// Los niveles de desempeño: un Map recuerda el orden en que se agregan
const niveles = new Map([
  ['Superior', { minimo: 4.5, clase: 'superior' }],
  ['Alto', { minimo: 4.0, clase: 'alto' }],
  ['Básico', { minimo: 3.0, clase: 'basico' }],
  ['Bajo', { minimo: 0, clase: 'bajo' }],
]);

function promedio(notas) {
  if (notas.length === 0) {
    return 0;
  }
  let suma = 0;
  for (const nota of notas) {
    suma += nota;
  }
  return suma / notas.length;
}

// Recorre el Map en orden y devuelve el primer nivel que alcanza
function nivel(prom) {
  for (const [nombre, datos] of niveles) {
    if (prom >= datos.minimo) {
      return { nombre, ...datos };
    }
  }
}

// Evita que un texto escrito por el usuario se lea como HTML
function escapar(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pintarTabla(lista) {
  document.getElementById('contador').textContent = `Mostrando ${lista.length} de ${estudiantes.length} estudiantes`;

  if (lista.length === 0) {
    document.getElementById('tabla').innerHTML = '<tr><td colspan="6" class="vacia">No hay estudiantes para mostrar.</td></tr>';
    return;
  }

  let html = '';
  for (const estudiante of lista) {
    const { id, nombre, edad, curso, notas } = estudiante;
    const prom = promedio(notas);
    const { nombre: textoNivel, clase } = nivel(prom);

    let htmlNotas = '';
    for (const nota of notas) {
      const baja = nota < NOTA_APROBATORIA ? ' baja' : '';
      htmlNotas += `<span class="nota${baja}">${nota.toFixed(1)}</span>`;
    }

    const seleccionado = id === idEditando ? ' class="seleccionado"' : '';
    html += `<tr${seleccionado}>
      <td><strong>${escapar(nombre)}</strong></td>
      <td>${edad}</td>
      <td>${escapar(curso)}</td>
      <td>${htmlNotas}</td>
      <td><span class="nivel ${clase}">${prom.toFixed(2)} · ${textoNivel}</span></td>
      <td class="botones-fila">
        <button type="button" onclick="editar(${id})">✏️ Editar</button>
        <button type="button" onclick="eliminar(${id})">🗑️</button>
      </td>
    </tr>`;
  }
  document.getElementById('tabla').innerHTML = html;
}

// ─── Arranque ─────────────────────────────────────────────────

// La lista que se ve: en los pasos 4 y 5 se ordena y se filtra
function vista() {
  return estudiantes;
}

// Vuelve a dibujar todo después de cada cambio
function actualizar() {
  pintarTabla(vista());
}

actualizar();
```

▶️ Guardá y **recargá** la página (F5). Aparecen 6 estudiantes con sus calificaciones; las notas menores a 3 se ven en rojo. Los botones **Editar** y 🗑️ todavía avisan en la consola `editar is not defined`: se crean en el paso 3. Si pulsás **Crear estudiante**, la página se recarga: `guardar` se escribe en el paso 2.

- [ ] Veo la tabla con 6 estudiantes y `Mostrando 6 de 6 estudiantes`.
- [ ] Elena Gómez tiene `4.87 · Superior` y Carla Méndez `2.60 · Bajo`.

## ➕ Paso 2 · Crear estudiantes

Para crear, leemos el formulario **de una sola vez** con `FormData`:

1. `new FormData(formulario)` reúne todos los campos con `name`; `Object.fromEntries` los convierte en un objeto: `{ nombre: 'Ana', edad: '19', ... }`.
2. **Todo llega como texto.** Por eso `edad` pasa por `Number`, y las calificaciones (`'4.5, 3.8, 4'`) se separan con `split(',')` y cada parte se convierte en número.
3. `validar` revisa el objeto y devuelve el texto del error, o `''` si está todo bien. Para no repetir nombres arma un **`Set`** con los nombres que ya existen (en minúsculas) y pregunta con `has`.
4. `guardar` agrega el estudiante al final con `push`. El objeto nuevo se arma con **spread**: `{ id: siguienteId, ...datos }` copia el `nombre`, la `edad`, el `curso` y las `notas`, y le suma el `id`.

#### 📄 Pegá este bloque en `codigo/js/estudiantes.js`, **justo arriba** de la línea `// ─── Arranque`

#### 📄 Pegá este bloque en `codigo/js/estudiantes.js`, **justo arriba** de la línea `// ─── Arranque`

```js
// ─── Paso 2 · Crear con FormData ──────────────────────────────

function mostrarMensaje(texto, tipo) {
  const mensaje = document.getElementById('mensaje');
  mensaje.textContent = texto;
  mensaje.className = `mensaje ${tipo}`;
}

// Lee el formulario y lo convierte en un objeto estudiante (sin id)
function leerFormulario() {
  const datos = Object.fromEntries(new FormData(document.getElementById('formulario')));

  const notas = [];
  for (const parte of datos.notas.split(',')) {
    if (parte.trim() !== '') {
      notas.push(Number(parte.trim()));
    }
  }

  return {
    nombre: datos.nombre.trim(),
    edad: Number(datos.edad),
    curso: datos.curso.trim(),
    notas,
  };
}

// Devuelve el texto del error, o '' si todo está bien
function validar(estudiante) {
  const { nombre, edad, curso, notas } = estudiante;

  if (nombre === '') {
    return 'Escribí el nombre.';
  }

  // Set con los nombres que ya existen (sin contar al que se está editando)
  const nombres = new Set();
  for (const otro of estudiantes) {
    if (otro.id !== idEditando) {
      nombres.add(otro.nombre.toLowerCase());
    }
  }
  if (nombres.has(nombre.toLowerCase())) {
    return `Ya existe un estudiante llamado ${nombre}.`;
  }

  if (!Number.isInteger(edad) || edad < 5 || edad > 100) {
    return 'La edad debe ser un número entero entre 5 y 100.';
  }
  if (curso === '') {
    return 'Escribí el curso.';
  }
  if (notas.length === 0) {
    return 'Escribí al menos una calificación.';
  }
  for (const nota of notas) {
    if (Number.isNaN(nota) || nota < 0 || nota > 5) {
      return 'Cada calificación debe ser un número entre 0 y 5.';
    }
  }
  return '';
}

function limpiarFormulario() {
  document.getElementById('formulario').reset();
  document.getElementById('nombre').focus();
}

function guardar() {
  const datos = leerFormulario();
  const error = validar(datos);
  if (error !== '') {
    mostrarMensaje(error, 'error');
    return;
  }

  // El id va primero y el resto de los datos se copia con spread
  estudiantes.push({ id: siguienteId, ...datos });
  siguienteId += 1;
  mostrarMensaje(`✅ ${datos.nombre} fue creado.`, 'ok');

  limpiarFormulario();
  actualizar();
}
```

▶️ Guardá y recargá. Creá a `Gabriel Soto`, de 25 años, en `Python`, con notas `4, 4.5, 3.5`. Después probá dejar el nombre vacío y escribir `Ana Torres` otra vez.

- [ ] Gabriel aparece al final con `4.00 · Alto` y el mensaje `✅ Gabriel Soto fue creado.`
- [ ] Con el nombre repetido aparece `Ya existe un estudiante llamado Ana Torres.` y no se crea.
- [ ] Al recargar la página, Gabriel desaparece. Es normal: los datos viven en la memoria de la página hasta el paso 7.

## ✏️ Paso 3 · Modificar y eliminar

**Modificar** usa el mismo formulario. La variable `idEditando` dice en qué modo está:

- `null` → se está **creando** uno nuevo.
- un número → se está **modificando** el estudiante con ese `id`.

`editar(id)` busca al estudiante con **`find`**, desestructura sus datos y los copia en los campos; las notas vuelven a texto con `join(', ')`. Al guardar, `guardar` busca su posición con **`findIndex`** y lo reemplaza combinando dos objetos con spread:

```js
estudiantes[posicion] = { ...estudiantes[posicion], ...datos };
```

El primer spread copia todo lo que tenía (incluido el `id`); el segundo **pisa** los campos que vienen del formulario. El `id` se conserva porque `datos` no lo trae.

**Eliminar** busca la posición con `findIndex`, pide confirmación con `confirm` (una ventanita del navegador con Aceptar y Cancelar) y lo quita con **`splice(posicion, 1)`**.

> 💡 En `validar`, el `Set` de nombres **no** incluye al estudiante que se está editando (`otro.id !== idEditando`). Así podés guardar a «Ana Torres» con otras notas sin que el programa diga que el nombre ya existe.

#### 🔁 En `codigo/js/estudiantes.js`, reemplazá la función `guardar()` (con su comentario) por esta

```js
function guardar() {
  const datos = leerFormulario();
  const error = validar(datos);
  if (error !== '') {
    mostrarMensaje(error, 'error');
    return;
  }

  if (idEditando === null) {
    // Crear: el id va primero y el resto se copia con spread
    estudiantes.push({ id: siguienteId, ...datos });
    siguienteId += 1;
    mostrarMensaje(`✅ ${datos.nombre} fue creado.`, 'ok');
  } else {
    // Modificar: se copia el estudiante y se pisan los campos nuevos
    const posicion = estudiantes.findIndex((e) => e.id === idEditando);
    estudiantes[posicion] = { ...estudiantes[posicion], ...datos };
    mostrarMensaje(`✅ ${datos.nombre} fue modificado.`, 'ok');
    terminarEdicion();
  }

  limpiarFormulario();
  actualizar();
}
```

#### 📄 Pegá este bloque en `codigo/js/estudiantes.js`, **justo arriba** de la línea `// ─── Arranque`

```js
// ─── Paso 3 · Modificar y eliminar ────────────────────────────

function editar(id) {
  const estudiante = estudiantes.find((e) => e.id === id);
  const { nombre, edad, curso, notas } = estudiante;

  idEditando = id;
  document.getElementById('nombre').value = nombre;
  document.getElementById('edad').value = edad;
  document.getElementById('curso').value = curso;
  document.getElementById('notas').value = notas.join(', ');

  document.getElementById('titulo-formulario').textContent = `✏️ Modificar a ${nombre}`;
  document.getElementById('boton-guardar').textContent = 'Guardar cambios';
  document.getElementById('boton-cancelar').classList.remove('oculto');
  document.querySelector('aside').classList.add('editando');
  mostrarMensaje('', '');
  actualizar();
}

// Vuelve el formulario al modo «crear»
function terminarEdicion() {
  idEditando = null;
  document.getElementById('titulo-formulario').textContent = '➕ Nuevo estudiante';
  document.getElementById('boton-guardar').textContent = 'Crear estudiante';
  document.getElementById('boton-cancelar').classList.add('oculto');
  document.querySelector('aside').classList.remove('editando');
}

function cancelarEdicion() {
  terminarEdicion();
  limpiarFormulario();
  mostrarMensaje('', '');
  actualizar();
}

function eliminar(id) {
  const posicion = estudiantes.findIndex((e) => e.id === id);
  const { nombre } = estudiantes[posicion];

  if (!confirm(`¿Eliminar a ${nombre}?`)) {
    return;
  }

  estudiantes.splice(posicion, 1);
  if (id === idEditando) {
    cancelarEdicion();
  }
  mostrarMensaje(`🗑️ ${nombre} fue eliminado.`, 'ok');
  actualizar();
}
```

▶️ Guardá y recargá. Pulsá **Editar** en Bruno Díaz: el formulario se pone amarillo, cambiá sus notas a `4, 4, 4` y pulsá **Guardar cambios**. Después eliminá a Carla Méndez.

- [ ] Bruno queda con `4.00 · Alto` y el formulario vuelve a «Nuevo estudiante».
- [ ] **Cancelar** deja el formulario vacío sin cambiar a nadie.
- [ ] Carla desaparece y el contador dice `Mostrando 5 de 5 estudiantes`.

## 🔃 Paso 4 · Ordenar

`sort` **modifica** el arreglo sobre el que se usa. Para no desordenar la lista original, ordenamos una **copia** hecha con spread: `[...lista].sort(...)`.

Cada opción del `<select>` de orden tiene su función de comparación. En vez de una cadena de `if`, las guardamos en un **`Map`**: la clave es el valor del `<select>` (`'edad-asc'`) y el valor es la función. Con `comparadores.get(orden)` obtenemos la que corresponde.

- Texto: `a.nombre.localeCompare(b.nombre)` ordena respetando las tildes del español.
- Números: `a.edad - b.edad` (de menor a mayor) o `b.edad - a.edad` (de mayor a menor).

`leerFiltros` vuelve a usar **`FormData`**, ahora sobre el formulario de filtros: un solo objeto con todos sus campos. Con desestructuración tomamos solo `orden`.

#### 📄 Pegá este bloque en `codigo/js/estudiantes.js`, **justo arriba** de la línea `// ─── Arranque`

```js
// ─── Paso 4 · Ordenar ─────────────────────────────────────────

// Cada criterio del <select> con su función de comparación
const comparadores = new Map([
  ['nombre-asc', (a, b) => a.nombre.localeCompare(b.nombre)],
  ['nombre-desc', (a, b) => b.nombre.localeCompare(a.nombre)],
  ['edad-asc', (a, b) => a.edad - b.edad],
  ['edad-desc', (a, b) => b.edad - a.edad],
  ['promedio-desc', (a, b) => promedio(b.notas) - promedio(a.notas)],
  ['promedio-asc', (a, b) => promedio(a.notas) - promedio(b.notas)],
]);

function leerFiltros() {
  return Object.fromEntries(new FormData(document.getElementById('filtros')));
}

// Ordena una copia: la lista original no cambia
function ordenar(lista) {
  const { orden } = leerFiltros();
  return [...lista].sort(comparadores.get(orden));
}
```

#### 🔁 En `codigo/js/estudiantes.js`, reemplazá la función `vista()` (con su comentario) por esta

```js
// La lista que se ve: ordenada (en el paso 5 también se filtra)
function vista() {
  return ordenar(estudiantes);
}
```

▶️ Guardá y recargá. Cambiá **Ordenar por**.

- [ ] Con `Edad (menor primero)` el orden es Carla (17), Ana (19), Elena (21), Bruno (23), Diego (28), Felipe (31).
- [ ] Con `Promedio (mayor primero)` el primero es Elena Gómez y el último Carla Méndez.
- [ ] Con la tabla ordenada por edad, escribí `estudiantes[0].nombre` en la consola: sigue siendo `Ana Torres`. La lista original no cambió.

## 🔎 Paso 5 · Filtrar

`filtrar` usa **`filter`**: se queda con los estudiantes para los que la función devuelve `true`. Cada condición se une con `&&`, así que el estudiante tiene que cumplirlas **todas**:

| Filtro | Condición | Si el campo está vacío |
|---|---|---|
| Buscar | el nombre (en minúsculas) **incluye** el texto | `''` está incluido en todo: pasan todos |
| Curso | `e.curso === curso` | `curso === ''` → pasan todos |
| Edad desde / hasta | `e.edad >= Number(edadMin)` / `<=` | `edadMin === ''` → pasan todos |
| Promedio desde | `prom >= Number(notaMin)` | `notaMin === ''` → pasan todos |
| Estado | aprobado si el promedio es `>= 3` | `'todos'` → pasan todos |

Ahora `vista` **primero filtra y después ordena**: `ordenar(filtrar(estudiantes))`.

Las opciones del filtro **Curso** salen de los datos. `pintarCursos` mete cada curso en un **`Set`**: aunque «Python» aparezca en dos estudiantes, queda una sola vez. Las mismas opciones se usan como sugerencias (`<datalist>`) del campo Curso del formulario.

#### 📄 Pegá este bloque en `codigo/js/estudiantes.js`, **justo arriba** de la línea `// ─── Arranque`

```js
// ─── Paso 5 · Filtrar ─────────────────────────────────────────

function filtrar(lista) {
  const { buscar, curso, edadMin, edadMax, notaMin, estado } = leerFiltros();
  const texto = buscar.trim().toLowerCase();

  return lista.filter((e) => {
    const prom = promedio(e.notas);
    const aprobado = prom >= NOTA_APROBATORIA;

    return e.nombre.toLowerCase().includes(texto)
      && (curso === '' || e.curso === curso)
      && (edadMin === '' || e.edad >= Number(edadMin))
      && (edadMax === '' || e.edad <= Number(edadMax))
      && (notaMin === '' || prom >= Number(notaMin))
      && (estado === 'todos'
        || (estado === 'aprobados' && aprobado)
        || (estado === 'reprobados' && !aprobado));
  });
}

// Un Set guarda cada curso una sola vez
function pintarCursos() {
  const cursos = new Set();
  for (const { curso } of estudiantes) {
    cursos.add(curso);
  }

  const select = document.getElementById('filtro-curso');
  const elegido = select.value;

  let opciones = '<option value="">Todos</option>';
  let sugerencias = '';
  for (const curso of [...cursos].sort((a, b) => a.localeCompare(b))) {
    opciones += `<option value="${escapar(curso)}">${escapar(curso)}</option>`;
    sugerencias += `<option value="${escapar(curso)}">`;
  }
  select.innerHTML = opciones;
  document.getElementById('lista-cursos').innerHTML = sugerencias;

  // Si el curso elegido todavía existe, se deja elegido
  select.value = cursos.has(elegido) ? elegido : '';
}
```

#### 🔁 En `codigo/js/estudiantes.js`, reemplazá la función `vista()` (con su comentario) por esta

```js
// La lista que se ve: primero se filtra y después se ordena
function vista() {
  return ordenar(filtrar(estudiantes));
}
```

#### 🔁 En `codigo/js/estudiantes.js`, reemplazá la función `actualizar()` (con su comentario) por esta

```js
// Vuelve a dibujar todo después de cada cambio
function actualizar() {
  pintarCursos();
  pintarTabla(vista());
}
```

▶️ Guardá y recargá. Probá los filtros uno a la vez y pulsá **Limpiar filtros** entre cada prueba.

- [ ] Edad desde `20` hasta `25` → Bruno Díaz y Elena Gómez.
- [ ] Promedio desde `4` → Ana Torres, Diego Ruiz y Elena Gómez.
- [ ] Estado `Reprobados` → solo Carla Méndez. Bruno (promedio exacto `3.00`) cuenta como aprobado.
- [ ] Buscar `ez` → Carla Méndez y Elena Gómez.
- [ ] El filtro Curso ofrece `Bases de datos`, `JavaScript` y `Python`, sin repetidos.

## 📊 Paso 6 · Resumen por curso

`resumenPorCurso` cuenta estudiantes y suma promedios **por curso** con un **`Map`**:

1. `resumen.get(curso)` trae lo acumulado de ese curso. Si todavía no existe, `get` devuelve `undefined` y `|| { cantidad: 0, suma: 0 }` empieza de cero.
2. `resumen.set(curso, { ... })` guarda el valor nuevo.
3. Al final, `resumen.size` dice cuántos cursos distintos hay, y `for (const [curso, { cantidad, suma }] of resumen)` recorre cada par **desestructurando** la clave y el valor.

El resumen se calcula sobre la lista **que se ve**: si filtrás por edad, las tarjetas muestran los números de ese grupo.

#### 📄 Pegá este bloque en `codigo/js/estudiantes.js`, **justo arriba** de la línea `// ─── Arranque`

```js
// ─── Paso 6 · Resumen con Map ─────────────────────────────────

// Map: curso → { cantidad, suma de promedios }
function resumenPorCurso(lista) {
  const resumen = new Map();
  for (const { curso, notas } of lista) {
    const actual = resumen.get(curso) || { cantidad: 0, suma: 0 };
    resumen.set(curso, {
      cantidad: actual.cantidad + 1,
      suma: actual.suma + promedio(notas),
    });
  }
  return resumen;
}

function pintarResumen(lista) {
  let suma = 0;
  let aprobados = 0;
  for (const { notas } of lista) {
    const prom = promedio(notas);
    suma += prom;
    if (prom >= NOTA_APROBATORIA) {
      aprobados += 1;
    }
  }
  const general = lista.length === 0 ? 0 : suma / lista.length;
  const resumen = resumenPorCurso(lista);

  document.getElementById('tarjetas').innerHTML = `
    <div class="tarjeta"><span>👥 Estudiantes</span><strong>${lista.length}</strong></div>
    <div class="tarjeta"><span>📊 Promedio general</span><strong>${general.toFixed(2)}</strong></div>
    <div class="tarjeta"><span>✅ Aprobados</span><strong>${aprobados}</strong></div>
    <div class="tarjeta"><span>❌ Reprobados</span><strong>${lista.length - aprobados}</strong></div>
    <div class="tarjeta"><span>📚 Cursos</span><strong>${resumen.size}</strong></div>`;

  let html = '';
  for (const [curso, { cantidad, suma: sumaCurso }] of resumen) {
    html += `<span class="chip-curso">📘 ${escapar(curso)}: ${cantidad} · promedio ${(sumaCurso / cantidad).toFixed(2)}</span>`;
  }
  document.getElementById('por-curso').innerHTML = html;
}
```

#### 🔁 En `codigo/js/estudiantes.js`, reemplazá la función `actualizar()` (con su comentario) por esta

```js
// Vuelve a dibujar todo después de cada cambio
function actualizar() {
  pintarCursos();
  const lista = vista();
  pintarTabla(lista);
  pintarResumen(lista);
}
```

▶️ Guardá y recargá.

- [ ] Sin filtros: 6 estudiantes, promedio general `3.70`, 5 aprobados, 1 reprobado y 3 cursos.
- [ ] Los chips dicen `JavaScript: 2 · promedio 3.52`, `Python: 2 · promedio 3.93` y `Bases de datos: 2 · promedio 3.65`.
- [ ] Con el filtro `Python`, las tarjetas pasan a 2 estudiantes y 1 curso.

## 💾 Paso 7 · Guardar los datos con JSON

Hasta ahora, al recargar se pierde todo. `localStorage` es un espacio del navegador que **guarda texto** aunque cierres la página. Como solo acepta texto:

- `guardarDatos` convierte la lista en texto con **`JSON.stringify`** y lo guarda. Se llama al final de `actualizar`, así que se guarda después de **cada** cambio.
- `cargarDatos` lee ese texto y lo vuelve a convertir en objetos con **`JSON.parse`**. Se llama **una vez**, al arrancar. Si no hay nada guardado, `getItem` devuelve `null` y se quedan los 6 de ejemplo.
- Junto con la lista se guarda `siguienteId`, para que un estudiante nuevo nunca repita un `id` que ya existió.

El botón **Ver JSON** muestra la lista que se ve con `JSON.stringify(vista(), null, 2)`: el `2` agrega sangría para que se lea mejor. **Restablecer** borra lo guardado y recarga la página.

#### 📄 Pegá este bloque en `codigo/js/estudiantes.js`, **justo arriba** de la línea `// ─── Arranque`

```js
// ─── Paso 7 · Guardar con JSON ────────────────────────────────

const CLAVE = 'crud-estudiantes';

// Convierte los datos en texto JSON y los guarda en el navegador
function guardarDatos() {
  localStorage.setItem(CLAVE, JSON.stringify({ siguienteId, estudiantes }));
}

// Si hay datos guardados, los vuelve a convertir en objetos
function cargarDatos() {
  const texto = localStorage.getItem(CLAVE);
  if (texto !== null) {
    const datos = JSON.parse(texto);
    estudiantes = datos.estudiantes;
    siguienteId = datos.siguienteId;
  }
}

function verJson() {
  document.getElementById('json').textContent = JSON.stringify(vista(), null, 2);
  document.getElementById('ventana-json').showModal();
}

// Borra lo guardado y recarga: vuelven los 6 estudiantes de ejemplo
function restablecer() {
  if (confirm('¿Borrar los cambios y volver a los datos de ejemplo?')) {
    localStorage.removeItem(CLAVE);
    location.reload();
  }
}
```

#### 🔁 En `codigo/js/estudiantes.js`, reemplazá la función `actualizar()` (con su comentario) por esta

```js
// Vuelve a dibujar todo después de cada cambio
function actualizar() {
  pintarCursos();
  const lista = vista();
  pintarTabla(lista);
  pintarResumen(lista);
  guardarDatos();
}
```

Por último, cambiá la **última línea** del archivo para cargar los datos antes de dibujar:

```js
cargarDatos();
actualizar();
```

▶️ Guardá y recargá. Creá un estudiante, recargá la página (F5) y pulsá **Ver JSON**.

- [ ] El estudiante sigue ahí después de recargar.
- [ ] Ver JSON muestra algo como esto:

```json
[
  {
    "id": 1,
    "nombre": "Ana Torres",
    "edad": 19,
    "curso": "JavaScript",
    "notas": [
      4.5,
      4,
      4.8
    ]
  },
```

- [ ] **Restablecer** vuelve a los 6 estudiantes de ejemplo.

> 💡 `4.0` aparece como `4`: para JSON (y para JavaScript) son el mismo número. La tabla lo muestra como `4.0` porque usa `toFixed(1)`.

## 🧪 Casos de prueba

Con el código terminado y después de **Restablecer** (cada fila empieza sin filtros):

| Acción | Resultado esperado |
|---|---|
| Ninguna | 6 estudiantes, promedio general `3.70`, 5 aprobados, 1 reprobado, 3 cursos |
| Ordenar `Nombre (Z → A)` | Felipe, Elena, Diego, Carla, Bruno, Ana |
| Ordenar `Promedio (menor primero)` | Carla, Bruno, Felipe, Diego, Ana, Elena |
| Edad desde `18` | 5 estudiantes (sale Carla, de 17) |
| Curso `JavaScript` + Estado `Aprobados` | Solo Ana Torres |
| Crear `Gabriel Soto`, 25, `Python`, `4, 4.5, 3.5` | Aparece con `4.00 · Alto`; Python pasa a 3 estudiantes |
| Crear con edad `2.5` | `La edad debe ser un número entero entre 5 y 100.` |
| Crear con notas `3, 7` o `3, seis` | `Cada calificación debe ser un número entre 0 y 5.` |
| Crear `ana torres` (en minúsculas) | `Ya existe un estudiante llamado ana torres.` |
| Editar a Bruno con notas `4, 4, 4` | `4.00 · Alto`; su `id` sigue siendo `2` en Ver JSON |
| Eliminar a Carla y recargar | Sigue eliminada; 0 reprobados |
| Crear `<b>Hack</b>` | Se ve el texto `<b>Hack</b>`, no una palabra en negrita |

## 🆘 Si algo falla

| Síntoma | Causa probable |
|---|---|
| Se ve sin diseño | La ruta `css/estilos.css` no coincide. |
| La tabla está vacía | `estudiantes.js` no cargó o tiene un error: mirá la consola. |
| `... is not defined` | Estás en un paso anterior al que crea esa función. |
| `Identifier '...' has already been declared` | Pegaste una función nueva **sin borrar** la anterior: hay que **reemplazarla**. |
| `Cannot access '...' before initialization` | Pegaste un bloque **debajo** de `actualizar();`: va arriba de la línea `// ─── Arranque`. |
| Los cambios no se ven después de recargar | En el paso 7 los datos quedan guardados: pulsá **Restablecer**. |
| `Unexpected token` en `JSON.parse` | Lo guardado se dañó (por ejemplo, lo editaste a mano): pulsá **Restablecer**. |

## 🏁 Retos

1. Agregá un campo **correo** al formulario y a la tabla, y no permitas correos repetidos con un `Set`.
2. Agregá el orden **por curso y, dentro de cada curso, por nombre** (una nueva entrada en el `Map` de comparadores).
3. Mostrá en cada chip de curso **el mejor estudiante** de ese curso.
4. Agregá un botón **Duplicar** que cree una copia de un estudiante con otro `id` y el nombre terminado en «(copia)».
5. Agregá un botón que descargue el JSON, o un campo para **pegar** un JSON y reemplazar la lista.

## 💻 Código terminado

Está en [`codigo/`](codigo/): [`index.html`](codigo/index.html), [`css/estilos.css`](codigo/css/estilos.css) y [`js/estudiantes.js`](codigo/js/estudiantes.js).
