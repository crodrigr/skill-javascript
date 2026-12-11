# 🎓 Proyecto 01 — Tablero de estudiantes con Web Components

> ⏱️ **Duración:** 2 horas · 🧩 **Módulo 09:** Custom Elements, Shadow DOM y Templates

Vas a construir, **desde un archivo vacío**, un tablero con las notas de un curso. Lo especial es **cómo** está hecho: cada parte es un **componente propio**, una etiqueta HTML inventada por vos que trae su HTML, su CSS y su comportamiento, y que se usa como cualquier otra etiqueta:

```html
<ficha-estudiante nombre="Ana" nota="4.5"></ficha-estudiante>
```

Al terminar vas a tener **tres componentes** que trabajan juntos **sin conocerse**:

- 🪪 **`<ficha-estudiante>`**: muestra un estudiante, su nota y si aprobó; con dos botones sube o baja la nota y **avisa** con un evento.
- 📋 **`<lista-estudiantes>`**: recibe un **arreglo** de estudiantes y dibuja una ficha por cada uno.
- 📊 **`<resumen-curso>`**: escucha los cambios y muestra el total, los aprobados y el promedio.

![Vista del proyecto terminado: una ficha suelta, la lista de cuatro fichas con borde verde o rojo, el resumen azul, el formulario y el registro de cambios](img/vista-final.png)

## 🗺️ Recorrido

| Paso | Tiempo | Qué construís | Lo que practicás |
|---|---|---|---|
| 0 | 10 min | La carpeta, el HTML con las plantillas y el CSS | `<template>`, `<slot>` |
| 1 | 10 min | Tu primer componente: `<ficha-estudiante>` | `class`, `extends HTMLElement`, `super()`, `customElements.define`, `connectedCallback` |
| 2 | 15 min | La ficha con su propia sombra | `attachShadow`, `shadowRoot`, `cloneNode(true)`, estilos aislados, slots |
| 3 | 20 min | La ficha reacciona a sus atributos | `observedAttributes`, `attributeChangedCallback`, `get`/`set`, `:host([...])` |
| 4 | 15 min | Botones y un evento propio | `CustomEvent`, `detail`, `bubbles`, `composed` |
| 5 | 15 min | `<lista-estudiantes>`: muchas fichas desde un arreglo | propiedad con `set`, `createElement`, `replaceChildren`, `dataset` |
| 6 | 10 min | `<resumen-curso>`: escuchar sin conocerse | `disconnectedCallback`, `removeEventListener` |
| 7 | 15 min | La página: registro, formulario y color | *retargeting*, `composedPath()`, variables CSS |
| ✅ | 10 min | Prueba final y repaso | |

> 🧰 **Qué necesitás:** un editor (VS Code), **Google Chrome** y la consola abierta (**F12** → pestaña *Console*). No hace falta servidor: abrís `index.html` con doble clic.

### 🧭 El mapa del proyecto

Así quedan las piezas. Las flechas muestran **quién le habla a quién**:

```text
index.html (la página) ───── pagina.js le da los datos y escucha eventos
│
├── <ficha-estudiante>  (ficha suelta, escrita a mano)
│
├── <lista-estudiantes>     ◄── propiedad: lista.estudiantes = [ … ]
│     └── #shadow-root
│           ├── <ficha-estudiante>   ── evento "nota-cambiada" ──► sube hasta document
│           ├── <ficha-estudiante>
│           └── …
│     (la lista emite "lista-cambiada" ──► sube hasta document)
│
└── <resumen-curso>          ◄── escucha "lista-cambiada" en document
```

La lista **no sabe** que existe el resumen y el resumen **no sabe** que existe la lista: se comunican solo con **eventos**. Esa es la idea central de los componentes: piezas independientes que se pueden reutilizar.

## 0️⃣ Paso 0 · Preparación (10 min)

### 📁 Creá esta estructura

```text
01-tablero-estudiantes/
├── index.html
├── css/
│   └── estilos.css
└── js/
    ├── ficha-estudiante.js    ← pasos 1 a 4
    ├── lista-estudiantes.js   ← paso 5
    ├── resumen-curso.js       ← paso 6
    └── pagina.js              ← pasos 5 y 7
```

Creá los **cuatro archivos `.js` vacíos** desde ya: el HTML los carga a todos y, si falta alguno, la consola muestra un error `ERR_FILE_NOT_FOUND`.

### 📄 `index.html`

Copialo completo. Tiene **todo el HTML del proyecto**: en los pasos siguientes solo vas a escribir JavaScript.

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Tablero de estudiantes con componentes</title>
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <h1>🎓 Tablero de estudiantes</h1>
    <p>Cada ficha es un <strong>componente</strong>: tiene su propio HTML, su propio CSS y sus propios botones.</p>

    <!-- ─── Plantilla de la ficha (no se muestra: es un molde) ─── -->
    <template id="tpl-ficha">
      <style>
        :host {
          display: block;
          padding: 0.8rem 1rem;
          border-left: 6px solid rgb(185, 28, 28);
          border-radius: 10px;
          background: white;
          box-shadow: 0 1px 3px rgb(0 0 0 / 0.15);
        }

        :host([aprobado]) {
          border-left-color: rgb(21, 128, 61);
        }

        .cabecera {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
        }

        h3 {
          margin: 0;
          color: var(--color-curso, rgb(30, 64, 175));
        }

        .nota {
          font-size: 1.6rem;
          font-weight: bold;
        }

        p {
          margin: 0.3rem 0;
        }

        .curso {
          color: rgb(100, 116, 139);
          font-size: 0.9rem;
        }

        .comentario {
          font-style: italic;
        }

        button {
          padding: 0.3rem 0.7rem;
          border: 1px solid rgb(203, 213, 225);
          border-radius: 6px;
          background: rgb(241, 245, 249);
          cursor: pointer;
        }
      </style>
      <div class="cabecera">
        <h3 class="nombre"></h3>
        <span class="nota"></span>
      </div>
      <p class="curso"><slot name="curso">Sin curso</slot></p>
      <p class="comentario"><slot>Sin comentarios</slot></p>
      <p class="estado"></p>
      <button class="bajar" type="button">− 0.5</button>
      <button class="subir" type="button">+ 0.5</button>
    </template>

    <!-- ─── Plantilla del resumen ─── -->
    <template id="tpl-resumen">
      <style>
        :host {
          display: block;
          padding: 0.8rem 1rem;
          border-radius: 10px;
          background: var(--color-curso, rgb(30, 64, 175));
          color: white;
        }

        :host([alerta]) {
          background: rgb(185, 28, 28);
        }

        h2 {
          margin: 0 0 0.5rem;
          font-size: 1.1rem;
        }

        p {
          margin: 0.2rem 0;
        }
      </style>
      <h2><slot>Resumen</slot></h2>
      <p>Estudiantes: <strong class="total">0</strong></p>
      <p>Aprobados: <strong class="aprobados">0</strong></p>
      <p>Promedio: <strong class="promedio">0.00</strong></p>
    </template>

    <main class="tablero">
      <section>
        <h2>Ficha suelta (escrita a mano en el HTML)</h2>
        <ficha-estudiante id="ficha-prueba" nombre="Valentina" nota="3">
          <span slot="curso">Laboratorio</span>
          Esta ficha no está dentro de la lista
        </ficha-estudiante>

        <h2>Estudiantes del curso</h2>
        <lista-estudiantes id="lista"></lista-estudiantes>
      </section>

      <aside id="lateral">
        <resumen-curso id="resumen">Resumen del curso</resumen-curso>

        <div class="botones">
          <button id="alternar-resumen" type="button">Quitar / poner resumen</button>
          <button id="cambiar-color" type="button">Cambiar color</button>
        </div>

        <h2>Agregar estudiante</h2>
        <form id="form-nuevo">
          <input name="nombre" placeholder="Nombre" required>
          <input name="nota" type="number" min="0" max="5" step="0.5" value="3" required>
          <input name="curso" placeholder="Curso (opcional)">
          <button type="submit">Agregar</button>
        </form>

        <h2>Registro de cambios</h2>
        <ul id="registro"></ul>
      </aside>
    </main>

    <!-- El orden importa: primero los componentes, al final la página -->
    <script src="js/ficha-estudiante.js"></script>
    <script src="js/lista-estudiantes.js"></script>
    <script src="js/resumen-curso.js"></script>
    <script src="js/pagina.js"></script>
  </body>
</html>
```

Mirá las **cuatro partes** del HTML:

1. **Dos `<template>`** (`#tpl-ficha` y `#tpl-resumen`): son **moldes**. El navegador los lee pero **no los muestra ni ejecuta** su contenido (el `<style>` de adentro no se aplica a la página). Cada componente va a **copiar** su molde.
2. **Los `<slot>` de la plantilla de la ficha** son **huecos** que se llenan con lo que la página escribe **entre** las etiquetas del componente:
   - `<slot name="curso">` recibe el hijo que tenga `slot="curso"` (el `<span>Laboratorio</span>`).
   - `<slot>` sin nombre recibe el **resto** de los hijos (el texto «Esta ficha no está dentro de la lista»).
   - El texto que está **dentro** del slot (`Sin curso`, `Sin comentarios`) es el **de reserva**: se ve si nadie llena el hueco.
3. **Las etiquetas propias:** `<ficha-estudiante>`, `<lista-estudiantes>` y `<resumen-curso>`. Por ahora el navegador **no las conoce**.
4. **Los `<script>` al final**, en orden: primero los componentes y al final la página, que los usa.

### 🎨 `css/estilos.css`

Copialo tal cual. Son los estilos de **la página**; fijate en los comentarios: algunas reglas están ahí **a propósito** para comprobar en el paso 2 que **no entran** en los componentes.

```css
/* Estilos de la PÁGINA: no entran en la sombra de los componentes */

body {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
  background: rgb(245, 247, 251);
  color: rgb(31, 41, 55);
  font-family: system-ui, sans-serif;
}

h2 {
  margin: 1.2rem 0 0.6rem;
  color: rgb(71, 85, 105);
  font-size: 1rem;
}

/* Esta regla pinta los h3 de la página… pero no el h3 de la ficha */
h3 {
  color: rgb(219, 39, 119);
}

.tablero {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 1.5rem;
  align-items: start;
}

/* Estos botones son de la página: no cambian los de las fichas */
button {
  padding: 0.5rem 0.8rem;
  border: none;
  border-radius: 6px;
  background: rgb(79, 70, 229);
  color: white;
  font-size: 0.95rem;
  cursor: pointer;
}

.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.8rem;
}

form {
  display: grid;
  gap: 0.5rem;
}

input {
  padding: 0.5rem;
  border: 1px solid rgb(203, 213, 225);
  border-radius: 6px;
  font-size: 0.95rem;
}

#registro {
  padding-left: 1.2rem;
  font-size: 0.9rem;
}

@media (max-width: 700px) {
  .tablero {
    grid-template-columns: 1fr;
  }
}
```

### 🔍 Probá

Abrí `index.html` en Chrome con la consola abierta:

- ✔️ Se ven los títulos, el formulario y, como **texto suelto**, «Laboratorio Esta ficha no está dentro de la lista» y «Resumen del curso».
- ✔️ **No** se ven las plantillas.
- ✔️ La consola **no** muestra errores.

> 💡 **¿Por qué se ve el texto suelto?** Para el navegador, `<ficha-estudiante>` todavía es una etiqueta **desconocida**: la trata como un `<span>` y muestra sus hijos. En cuanto la definas, el componente decidirá qué mostrar.

## 1️⃣ Paso 1 · Tu primer Custom Element (10 min)

Un **Custom Element** es una **clase** de JavaScript que **hereda de `HTMLElement`** y que se **registra** con un nombre de etiqueta. Desde ese momento, cada `<ficha-estudiante>` de la página es un **objeto de esa clase**.

Tres reglas que no se pueden saltar:

1. La clase **`extends HTMLElement`**: así hereda todo lo que tiene un elemento (`getAttribute`, `addEventListener`, `textContent`…).
2. Si escribís un `constructor`, su **primera línea es `super()`**: construye la parte de `HTMLElement` antes de usar `this`.
3. El nombre de la etiqueta **lleva un guion** (`ficha-estudiante`). Así nunca choca con una etiqueta oficial de HTML (que no tienen guion).

El navegador llama a ciertos métodos **por su cuenta**, según lo que le pasa al elemento. Son los **callbacks del ciclo de vida**:

| Método | Cuándo lo llama el navegador |
|---|---|
| `constructor()` | Cuando **nace** el elemento (al leer el HTML o con `createElement`) |
| `connectedCallback()` | Cuando el elemento **entra en la página** |
| `disconnectedCallback()` | Cuando **sale** de la página (lo usás en el paso 6) |
| `attributeChangedCallback()` | Cuando **cambia** un atributo vigilado (lo usás en el paso 3) |

#### ✍️ Escribí en `js/ficha-estudiante.js`

```js
class FichaEstudiante extends HTMLElement {
  constructor() {
    super(); // Siempre primero: construye el HTMLElement
    console.log('constructor: nace una ficha');
  }

  connectedCallback() {
    console.log('Ficha conectada: ' + this.getAttribute('nombre'));
  }
}

customElements.define('ficha-estudiante', FichaEstudiante);
```

- `customElements.define('ficha-estudiante', FichaEstudiante)` une el **nombre** de la etiqueta con la **clase**. Al ejecutarse, el navegador **actualiza** (*upgrade*) las `<ficha-estudiante>` que ya estaban en la página: les corre el `constructor` y, como ya están en la página, el `connectedCallback`.

### 🔍 Probá

Recargá la página (**F5**). La consola muestra:

```text
constructor: nace una ficha
Ficha conectada: Valentina
```

Ahora escribí estas líneas **en la consola**, una por una:

```js
const f = document.getElementById('ficha-prueba');
f instanceof FichaEstudiante           // true: la etiqueta es un objeto de tu clase
customElements.get('ficha-estudiante') // muestra tu clase

const otra = document.createElement('ficha-estudiante'); // "constructor: nace una ficha"
document.body.append(otra);                              // "Ficha conectada: null"
```

Con `createElement` se ve la diferencia: el **constructor** corre al **crear** el elemento y el **`connectedCallback`** recién cuando lo **agregás** a la página. Dice `null` porque esa ficha no tiene atributo `nombre`.

> 👀 La página todavía se ve **igual**: el componente existe pero aún no dibuja nada. Eso viene en el paso 2.

### ⚠️ Errores comunes

| Si escribís… | La consola dice… |
|---|---|
| `customElements.define('ficha', …)` (sin guion) | `SyntaxError: Failed to execute 'define' on 'CustomElementRegistry': "ficha" is not a valid custom element name` |
| Un `constructor` sin `super()` que usa `this` | `ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor` |
| Dos veces `define` con el mismo nombre | `NotSupportedError: … the name "ficha-estudiante" has already been used with this registry` |

## 2️⃣ Paso 2 · La ficha con su propia sombra (15 min)

Ahora la ficha va a **dibujarse**. Para eso le damos un **Shadow DOM** (una «sombra»): un **árbol de nodos privado**, pegado al elemento, que la página **no ve**.

- `this.attachShadow({ mode: 'open' })` crea la sombra y la deja en **`this.shadowRoot`**. Con `open`, el código de afuera puede entrar a propósito con `elemento.shadowRoot` (útil para depurar).
- Lo que ponés en la sombra **se muestra** en lugar de los hijos normales del elemento (salvo los que llegan por un **slot**).
- 🛡️ **Los estilos quedan aislados, en las dos direcciones:** el CSS de la página **no entra** en la sombra y el `<style>` de la sombra **no sale** a la página.

Para llenar la sombra **copiamos la plantilla**:

- `plantilla.content` es un **fragmento** con lo que hay dentro del `<template>`.
- `.cloneNode(true)` hace una **copia profunda** (con todos sus hijos). ¡Siempre se **clona**! Si agregaras `plantilla.content` directamente, el contenido **se mudaría** a la primera ficha y las siguientes quedarían vacías.

#### ✍️ Reemplazá todo `js/ficha-estudiante.js` por esto

Las líneas nuevas están marcadas con 🆕. Quitamos el `console.log` del constructor.

```js
class FichaEstudiante extends HTMLElement {
  constructor() {
    super(); // Siempre primero: construye el HTMLElement

    // 🆕 La sombra con una copia de la plantilla
    const plantilla = document.getElementById('tpl-ficha');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.append(plantilla.content.cloneNode(true));
  }

  connectedCallback() {
    console.log('Ficha conectada: ' + this.getAttribute('nombre'));

    // 🆕 Provisorio: lee los atributos UNA sola vez (en el paso 3 lo mejoramos)
    this.shadowRoot.querySelector('.nombre').textContent = this.getAttribute('nombre');
    this.shadowRoot.querySelector('.nota').textContent = this.getAttribute('nota');
  }
}

customElements.define('ficha-estudiante', FichaEstudiante);
```

### 🔍 Probá

Recargá. La ficha de **Valentina** aparece como una **tarjeta** con borde rojo a la izquierda, su nombre, su nota (`3`), el curso **Laboratorio**, el comentario y los botones. Comprobá el **aislamiento**:

- 🎨 El CSS de la página pinta los `h3` de **rosa**, pero «Valentina» es **azul**: la regla de afuera **no entra**.
- 🎨 Los botones de la página son **violetas**; los de la ficha son **grises**: cada uno con su CSS.
- 🧩 **Los slots:** «Laboratorio» y el comentario vienen de **la página** (son hijos de `<ficha-estudiante>`), pero se ven **dentro** de la tarjeta, en el lugar de cada `<slot>`.

En la pestaña **Elements** abrí `<ficha-estudiante>`: vas a ver `#shadow-root (open)` con la copia de la plantilla. Y en la consola:

```js
const f = document.getElementById('ficha-prueba');
document.querySelector('.nota')            // null: desde la página no se ve la sombra
f.shadowRoot.querySelector('.nota').textContent // "3": entrando por shadowRoot sí
```

#### 🐞 Un problema a propósito

Cambiá la nota desde la consola:

```js
f.setAttribute('nota', '5');
f.shadowRoot.querySelector('.nota').textContent // sigue en "3"
```

El atributo cambió pero la tarjeta **no se enteró**: `connectedCallback` lee los atributos **una sola vez**, al entrar a la página. El paso 3 lo arregla.

### ⚠️ Errores comunes

- `Cannot read properties of null (reading 'content')` → el `id` de la plantilla no coincide (`tpl-ficha`).
- `NotSupportedError: Failed to execute 'attachShadow' on 'Element': Shadow root cannot be created on a host which already hosts a shadow tree.` → llamaste dos veces a `attachShadow` en el mismo elemento.
- Buscás con `this.querySelector('.nota')` y da `null` → lo de la sombra se busca con **`this.shadowRoot.querySelector`**.

## 3️⃣ Paso 3 · La ficha reacciona a sus atributos (20 min)

Queremos que la ficha **se actualice sola** cada vez que cambie `nombre` o `nota`. El navegador lo hace por nosotros si le decimos **qué atributos vigilar**:

- **`static get observedAttributes()`** devuelve la lista de atributos vigilados. Es `static` porque pertenece a la **clase**, no a cada ficha.
- **`attributeChangedCallback(atributo, anterior, nuevo)`** se ejecuta **cada vez** que cambia uno de ellos, y también **al principio**, por cada atributo que ya viene escrito en el HTML. Por eso ya no hace falta leerlos en `connectedCallback`.

Además agregamos **propiedades** con `get` y `set` para usar la ficha como un objeto (`ficha.nota = 4`) en lugar de escribir `setAttribute`:

| | Atributo | Propiedad |
|---|---|---|
| Dónde vive | En el HTML: `nota="4.5"` | En el objeto JavaScript: `ficha.nota` |
| Tipo | Siempre **texto** (`"4.5"`) | El que quieras: el `get` devuelve un **número** |
| Cómo se cambia | `setAttribute('nota', 4)` | `ficha.nota = 4` (el `set` llama a `setAttribute`) |

Como el `set` escribe el atributo, **las dos formas terminan en `attributeChangedCallback`**: hay **un solo lugar** que actualiza la vista.

Por último, la ficha se pone **a sí misma** el atributo booleano **`aprobado`** con `toggleAttribute(nombre, forzar)`: lo agrega si `forzar` es `true` y lo quita si es `false`. En la plantilla, la regla **`:host([aprobado])`** pinta el borde de **verde** solo cuando el anfitrión tiene ese atributo. (`:host` es el elemento `<ficha-estudiante>` visto desde **adentro** de su sombra.)

#### ✍️ Reemplazá todo `js/ficha-estudiante.js` por esto

```js
const NOTA_MINIMA = 3;

class FichaEstudiante extends HTMLElement {
  // Los atributos que el navegador vigila por nosotros
  static get observedAttributes() {
    return ['nombre', 'nota'];
  }

  constructor() {
    super(); // Siempre primero: construye el HTMLElement

    // La sombra con una copia de la plantilla
    const plantilla = document.getElementById('tpl-ficha');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.append(plantilla.content.cloneNode(true));
  }

  connectedCallback() {
    console.log('Ficha conectada: ' + this.nombre);
  }

  // ─── Propiedades que reflejan los atributos ───

  get nombre() {
    return this.getAttribute('nombre');
  }

  set nombre(valor) {
    this.setAttribute('nombre', valor);
  }

  get nota() {
    return Number(this.getAttribute('nota')); // El atributo es texto: lo pasamos a número
  }

  set nota(valor) {
    this.setAttribute('nota', valor);
  }

  // ─── Se ejecuta cada vez que cambia un atributo vigilado ───

  attributeChangedCallback(atributo, anterior, nuevo) {
    if (atributo === 'nombre') {
      this.shadowRoot.querySelector('.nombre').textContent = nuevo;
    }
    if (atributo === 'nota') {
      const aprobado = this.nota >= NOTA_MINIMA;
      this.shadowRoot.querySelector('.nota').textContent = this.nota.toFixed(1);
      this.shadowRoot.querySelector('.estado').textContent = aprobado ? '✅ Aprobado' : '❌ Reprobado';
      this.toggleAttribute('aprobado', aprobado); // :host([aprobado]) cambia el borde
    }
  }
}

customElements.define('ficha-estudiante', FichaEstudiante);
```

- `NOTA_MINIMA` queda **fuera** de la clase porque la va a usar también el resumen (paso 6). Los `<script>` comunes comparten las variables globales.
- `this.nota.toFixed(1)` muestra siempre un decimal (`3.0`, `4.5`).
- Se quitaron las dos líneas provisorias del `connectedCallback`.

### 🔍 Probá

Recargá: Valentina ahora muestra **3.0**, «✅ Aprobado» y el borde **verde**. En la consola:

```js
const f = document.getElementById('ficha-prueba');
typeof f.getAttribute('nota') // "string": el atributo es texto
typeof f.nota                 // "number": la propiedad lo convierte

f.nota = 2.5;                 // con la propiedad…
f.getAttribute('nota')        // "2.5": …cambió el atributo
                              // la tarjeta muestra 2.5, ❌ Reprobado y borde rojo

f.setAttribute('nombre', 'Vale'); // con el atributo…
f.nombre                          // "Vale": …la propiedad lo lee
```

En la pestaña **Elements** mirá cómo **aparece y desaparece** el atributo `aprobado` en `<ficha-estudiante>` cuando cambiás la nota.

### ⚠️ Errores comunes

- El callback nunca se ejecuta → el nombre en `observedAttributes` no coincide **exactamente** con el atributo, o escribiste `observedAttributes` sin `static get`.
- La nota se muestra como `NaN` → el atributo no es un número válido (por ejemplo `nota="cuatro"`).
- `Maximum call stack size exceeded` → dentro de `attributeChangedCallback` cambiaste **el mismo atributo** que lo dispara (por ejemplo `this.nota = …`): se llama a sí mismo sin fin.

## 4️⃣ Paso 4 · Botones y un evento propio (15 min)

Los botones **− 0.5** y **+ 0.5** están en la sombra, así que sus oyentes se registran en el **constructor** buscándolos en `this.shadowRoot`. Cada clic llama a `cambiarNota`, que:

1. Calcula la nota nueva **entre 0 y 5**.
2. La guarda con `this.nota = nueva` (el `set` cambia el atributo y la vista se actualiza sola, gracias al paso 3).
3. **Avisa afuera** con un **evento propio**: `new CustomEvent('nota-cambiada', opciones)` y `this.dispatchEvent(evento)`.

Las opciones del evento:

| Opción | Qué hace |
|---|---|
| `detail` | Los **datos** que viajan con el evento: `{ nombre, nota, aprobado }` |
| `bubbles: true` | El evento **sube** por los antepasados hasta `document` |
| `composed: true` | El evento puede **salir de una sombra**. Sin esto, un evento que nace dentro de una sombra se queda ahí (lo vas a necesitar en el paso 7) |

> 🎯 La ficha **no sabe quién la escucha**: solo avisa. Quien quiera enterarse, se suscribe al evento. Así la ficha sirve en cualquier página.

#### ✍️ Reemplazá todo `js/ficha-estudiante.js` por la versión final

```js
// <ficha-estudiante nombre="Ana" nota="4.5">
//   <span slot="curso">Programación</span>   ← va al slot "curso"
//   Comentario libre                         ← va al slot por defecto
// </ficha-estudiante>
//
// Atributos: nombre, nota · Propiedades: nombre, nota
// Atributo que pone ella misma: aprobado · Evento: nota-cambiada

const NOTA_MINIMA = 3;

class FichaEstudiante extends HTMLElement {
  // Los atributos que el navegador vigila por nosotros
  static get observedAttributes() {
    return ['nombre', 'nota'];
  }

  constructor() {
    super(); // Siempre primero: construye el HTMLElement

    // La sombra con una copia de la plantilla
    const plantilla = document.getElementById('tpl-ficha');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.append(plantilla.content.cloneNode(true));

    // Los botones viven en la sombra: se buscan en this.shadowRoot
    this.shadowRoot.querySelector('.subir').addEventListener('click', () => this.cambiarNota(0.5));
    this.shadowRoot.querySelector('.bajar').addEventListener('click', () => this.cambiarNota(-0.5));
  }

  connectedCallback() {
    console.log('Ficha conectada: ' + this.nombre);
  }

  // ─── Propiedades que reflejan los atributos ───

  get nombre() {
    return this.getAttribute('nombre');
  }

  set nombre(valor) {
    this.setAttribute('nombre', valor);
  }

  get nota() {
    return Number(this.getAttribute('nota')); // El atributo es texto: lo pasamos a número
  }

  set nota(valor) {
    this.setAttribute('nota', valor);
  }

  // ─── Se ejecuta cada vez que cambia un atributo vigilado ───

  attributeChangedCallback(atributo, anterior, nuevo) {
    if (atributo === 'nombre') {
      this.shadowRoot.querySelector('.nombre').textContent = nuevo;
    }
    if (atributo === 'nota') {
      const aprobado = this.nota >= NOTA_MINIMA;
      this.shadowRoot.querySelector('.nota').textContent = this.nota.toFixed(1);
      this.shadowRoot.querySelector('.estado').textContent = aprobado ? '✅ Aprobado' : '❌ Reprobado';
      this.toggleAttribute('aprobado', aprobado); // :host([aprobado]) cambia el borde
    }
  }

  // ─── Botones: cambian la nota y avisan afuera con un evento ───

  cambiarNota(cambio) {
    let nueva = this.nota + cambio;
    if (nueva > 5) {
      nueva = 5;
    }
    if (nueva < 0) {
      nueva = 0;
    }
    if (nueva === this.nota) {
      return; // Ya estaba en el límite: no hay cambio que avisar
    }

    this.nota = nueva; // Cambia el atributo → attributeChangedCallback actualiza la vista

    this.dispatchEvent(new CustomEvent('nota-cambiada', {
      detail: { nombre: this.nombre, nota: this.nota, aprobado: this.hasAttribute('aprobado') },
      bubbles: true, // Sube por los antepasados
      composed: true // Cruza el borde de la sombra
    }));
  }
}

customElements.define('ficha-estudiante', FichaEstudiante);
```

### 🔍 Probá

Recargá y, en la consola, suscribite al evento **antes** de hacer clic:

```js
document.addEventListener('nota-cambiada', (e) => console.log('Llegó:', e.detail));
```

Tocá **+ 0.5** en la ficha de Valentina varias veces. Cada clic actualiza la tarjeta y la consola muestra algo como:

```text
Llegó: {nombre: 'Valentina', nota: 3.5, aprobado: true}
```

Al llegar a **5.0** los clics en **+ 0.5** ya no hacen nada ni emiten eventos (el `return` del límite). Con **− 0.5** hasta bajar de 3 cambia a «❌ Reprobado».

✅ **La ficha está terminada.** No vas a volver a tocar este archivo.

## 5️⃣ Paso 5 · `<lista-estudiantes>`: muchas fichas desde un arreglo (15 min)

Escribir cada ficha a mano en el HTML no sirve si los datos vienen de un arreglo. La **lista** recibe el arreglo por una **propiedad** y **dibuja** una ficha por cada estudiante:

```js
lista.estudiantes = [{ nombre: 'Ana', nota: 4.5 }, …]; // ← esto ejecuta el set
```

Cómo funciona la lista:

- **`set estudiantes(valor)`** guarda una **copia** de cada objeto (`{ ...estudiante }`), así la lista no cambia el arreglo de quien se lo dio. Después **dibuja** y **avisa**.
- **`get estudiantes()`** devuelve una **copia** del arreglo (`[...this.datos]`).
- **`dibujar()`** arma los nodos con **`document.createElement('ficha-estudiante')`**: como la ficha ya está **definida**, el elemento nace siendo un `FichaEstudiante` y `setAttribute` dispara su `attributeChangedCallback`. Para el curso crea un `<span slot="curso">`; el comentario se agrega como **texto suelto** y va al slot sin nombre.
- **`replaceChildren(...nodos)`** **borra** todo lo que había en la sombra y pone los nodos nuevos. Si dibujás dos veces, **no se duplican** las fichas.
- **`ficha.dataset.indice = i`** escribe el atributo `data-indice`: cuando una ficha avise un cambio, la lista sabrá **qué posición** del arreglo actualizar.
- **La lista escucha a sus fichas en su propia sombra** (`this.shadowRoot.addEventListener('nota-cambiada', …)`), guarda la nota nueva y emite **`lista-cambiada`** con todos los datos. Ahí `e.target` es la ficha que avisó.
- **`lista-cambiada` no necesita `composed`**: lo emite la lista desde sí misma, y `<lista-estudiantes>` está en la página, no dentro de una sombra.

#### ✍️ Escribí en `js/lista-estudiantes.js`

```js
// <lista-estudiantes></lista-estudiantes>
//
// Propiedad: estudiantes (arreglo de { nombre, nota, curso, comentario })
// Evento: lista-cambiada (detail: { estudiantes })

class ListaEstudiantes extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.datos = [];

    // Las fichas están en MI sombra: escucho sus avisos acá
    this.shadowRoot.addEventListener('nota-cambiada', (e) => {
      const indice = Number(e.target.dataset.indice);
      this.datos[indice].nota = e.detail.nota; // Guardo la nota nueva
      this.avisarCambio();
    });
  }

  get estudiantes() {
    return [...this.datos]; // Una copia: desde afuera no se cambia el original
  }

  set estudiantes(valor) {
    this.datos = [];
    for (const estudiante of valor) {
      this.datos.push({ ...estudiante });
    }
    this.dibujar();
    this.avisarCambio();
  }

  dibujar() {
    const estilo = document.createElement('style');
    estilo.textContent = ':host { display: grid; gap: 0.8rem; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); }';
    const nodos = [estilo];

    for (let i = 0; i < this.datos.length; i++) {
      const estudiante = this.datos[i];
      const ficha = document.createElement('ficha-estudiante');
      ficha.setAttribute('nombre', estudiante.nombre);
      ficha.setAttribute('nota', estudiante.nota);
      ficha.dataset.indice = i; // Para saber qué dato cambió

      if (estudiante.curso) {
        const curso = document.createElement('span');
        curso.setAttribute('slot', 'curso');
        curso.textContent = estudiante.curso;
        ficha.append(curso);
      }
      if (estudiante.comentario) {
        ficha.append(estudiante.comentario); // Texto suelto → slot por defecto
      }
      nodos.push(ficha);
    }

    this.shadowRoot.replaceChildren(...nodos); // Borra lo anterior y pone lo nuevo
    console.log('Lista: ' + this.datos.length + ' fichas');
  }

  avisarCambio() {
    this.dispatchEvent(new CustomEvent('lista-cambiada', {
      detail: { estudiantes: this.estudiantes },
      bubbles: true
    }));
  }
}

customElements.define('lista-estudiantes', ListaEstudiantes);
```

#### ✍️ Escribí en `js/pagina.js`

La página le da los datos a la lista. (Las variables `resumen` y `registro` se usan en el paso 7.)

```js
// La página USA los componentes: les da datos y escucha sus eventos

const lista = document.getElementById('lista');
const resumen = document.getElementById('resumen');
const registro = document.getElementById('registro');

// ─── Datos iniciales ───

lista.estudiantes = [
  { nombre: 'Ana', nota: 4.5, curso: 'Programación', comentario: 'Siempre entrega a tiempo' },
  { nombre: 'Bruno', nota: 2.5, curso: 'Programación' },
  { nombre: 'Carla', nota: 3.5, curso: 'Bases de datos', comentario: 'Lidera su equipo' },
  { nombre: 'Diego', nota: 2.5 },
];
```

### 🔍 Probá

Recargá. Aparecen **cuatro fichas en dos columnas**: Ana y Carla en verde, Bruno y Diego en rojo. Diego muestra «Sin curso» y «Sin comentarios» (los textos de reserva de los slots). La consola:

```text
Ficha conectada: Valentina
Ficha conectada: Ana
Ficha conectada: Bruno
Ficha conectada: Carla
Ficha conectada: Diego
Lista: 4 fichas
```

En la consola (la variable `lista` ya existe porque la declaró `pagina.js`):

```js
lista.estudiantes            // el arreglo de 4 objetos
// Tocá dos veces "+ 0.5" en Bruno y después:
lista.estudiantes[1].nota    // 3.5: la lista guardó el cambio

lista.estudiantes = [{ nombre: 'Prueba', nota: 1 }]; // vuelve a dibujar: queda una ficha
lista.estudiantes = [];                              // queda vacía
```

### ⚠️ Errores comunes

- **Las fichas salen en una sola columna, sin separación.** La lista se pone `display: grid` con `:host`, pero **una regla de la página sobre la etiqueta gana a `:host`**. Si en `estilos.css` escribís `lista-estudiantes { display: block; }`, rompés la grilla. El estilo «de afuera» siempre tiene la última palabra sobre el anfitrión.
- **Las fichas salen vacías** → `ficha-estudiante.js` tiene que cargarse **antes** que `pagina.js` (revisá el orden de los `<script>`).
- **Se duplican las fichas al volver a dibujar** → usaste `append` en lugar de `replaceChildren`.

## 6️⃣ Paso 6 · `<resumen-curso>`: escuchar sin conocerse (10 min)

El resumen muestra **total**, **aprobados** y **promedio**. No le pregunta nada a la lista: **escucha** el evento `lista-cambiada` en `document` y recalcula con el `detail`.

El detalle importante es **cuándo** escucha:

- En **`connectedCallback`** se **suscribe** (`addEventListener`).
- En **`disconnectedCallback`** se **desuscribe** (`removeEventListener`). Si no lo hiciera, un resumen quitado de la página **seguiría trabajando** en segundo plano.
- `removeEventListener` solo quita un oyente si le pasás **la misma función** que a `addEventListener`. Por eso la función se crea **una vez** en el constructor y se guarda en `this.alCambiarLista`. (Una flecha escrita de nuevo en cada método sería **otra** función y no se quitaría.)

También usa:

- Su propia plantilla (`#tpl-resumen`), con un **slot** para el título: la página escribió `<resumen-curso>Resumen del curso</resumen-curso>`; sin texto mostraría «Resumen».
- El atributo **`alerta`**: si el promedio queda por debajo de `NOTA_MINIMA`, se lo pone y `:host([alerta])` pinta el fondo de rojo.
- El fondo usa **`var(--color-curso, …)`**: lo vas a cambiar desde la página en el paso 7.

#### ✍️ Escribí en `js/resumen-curso.js`

```js
// <resumen-curso>Título opcional</resumen-curso>
//
// Escucha en document el evento lista-cambiada y muestra total, aprobados y promedio.
// Atributo que pone él mismo: alerta (promedio por debajo de NOTA_MINIMA)

class ResumenCurso extends HTMLElement {
  constructor() {
    super();
    const plantilla = document.getElementById('tpl-resumen');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.append(plantilla.content.cloneNode(true));

    // Guardamos la función en una propiedad para poder quitarla después
    this.alCambiarLista = (e) => this.actualizar(e.detail.estudiantes);
  }

  connectedCallback() {
    document.addEventListener('lista-cambiada', this.alCambiarLista);
    console.log('Resumen: escuchando');
  }

  disconnectedCallback() {
    document.removeEventListener('lista-cambiada', this.alCambiarLista);
    console.log('Resumen: ya no escucha');
  }

  actualizar(estudiantes) {
    let suma = 0;
    let aprobados = 0;
    for (const estudiante of estudiantes) {
      suma += estudiante.nota;
      if (estudiante.nota >= NOTA_MINIMA) {
        aprobados++;
      }
    }
    const promedio = estudiantes.length === 0 ? 0 : suma / estudiantes.length;

    this.shadowRoot.querySelector('.total').textContent = estudiantes.length;
    this.shadowRoot.querySelector('.aprobados').textContent = aprobados;
    this.shadowRoot.querySelector('.promedio').textContent = promedio.toFixed(2);
    this.toggleAttribute('alerta', promedio < NOTA_MINIMA);
    console.log('Resumen: ' + estudiantes.length + ' estudiantes, ' + aprobados + ' aprobados, promedio ' + promedio.toFixed(2));
  }
}

customElements.define('resumen-curso', ResumenCurso);
```

### 🔍 Probá

Recargá. El resumen muestra **Estudiantes: 4 · Aprobados: 2 · Promedio: 3.25** y la consola agrega:

```text
Resumen: escuchando
…
Lista: 4 fichas
Resumen: 4 estudiantes, 2 aprobados, promedio 3.25
```

> 💡 «Resumen: escuchando» aparece **antes** que la lista: los componentes se **definen** primero y `pagina.js` da los datos al final. Si el resumen se definiera después de que la lista avisó, se perdería el primer aviso. **Por eso importa el orden de los `<script>`.**

Tocá **+ 0.5** en Bruno: el resumen pasa a **3 aprobados** y **3.38** al instante. Bajá varias notas hasta que el promedio quede por debajo de 3: el fondo se vuelve **rojo**.

Ahora probá la desuscripción en la consola:

```js
resumen.remove();   // "Resumen: ya no escucha"
// Tocá botones de varias fichas: el resumen ya no se entera (no aparece "Resumen: …")
document.getElementById('lateral').prepend(resumen); // "Resumen: escuchando"
// Tocá un botón: vuelve a actualizarse
```

## 7️⃣ Paso 7 · La página: registro, formulario y color (15 min)

Ya están los tres componentes. Ahora la página **los usa**: escucha sus eventos, les da datos nuevos y cambia su aspecto **desde afuera**.

#### ✍️ Reemplazá todo `js/pagina.js` por la versión final

```js
// La página USA los componentes: les da datos y escucha sus eventos

const lista = document.getElementById('lista');
const resumen = document.getElementById('resumen');
const registro = document.getElementById('registro');

// ─── Datos iniciales ───

lista.estudiantes = [
  { nombre: 'Ana', nota: 4.5, curso: 'Programación', comentario: 'Siempre entrega a tiempo' },
  { nombre: 'Bruno', nota: 2.5, curso: 'Programación' },
  { nombre: 'Carla', nota: 3.5, curso: 'Bases de datos', comentario: 'Lidera su equipo' },
  { nombre: 'Diego', nota: 2.5 },
];

// ─── Registro: el evento de las fichas llega hasta document ───

document.addEventListener('nota-cambiada', (e) => {
  // e.target se "retargetea": desde afuera no se ve lo que hay dentro de una sombra
  console.log('nota-cambiada → e.target: ' + e.target.tagName + ' · origen real: ' + e.composedPath()[0].tagName);

  const linea = document.createElement('li');
  linea.textContent = e.detail.nombre + ' → ' + e.detail.nota.toFixed(1) + (e.detail.aprobado ? ' ✅' : ' ❌');
  registro.prepend(linea);
});

// ─── Formulario: agregar un estudiante ───

document.getElementById('form-nuevo').addEventListener('submit', (e) => {
  e.preventDefault(); // Sin recargar la página
  const datos = new FormData(e.target);
  const nuevo = {
    nombre: datos.get('nombre').trim(),
    nota: Number(datos.get('nota')),
    curso: datos.get('curso').trim(),
  };
  if (nuevo.nombre === '') {
    return;
  }
  lista.estudiantes = [...lista.estudiantes, nuevo]; // El set vuelve a dibujar
  e.target.reset();
});

// ─── Quitar / poner el resumen: prueba de disconnectedCallback ───

document.getElementById('alternar-resumen').addEventListener('click', () => {
  if (resumen.isConnected) {
    resumen.remove();
  } else {
    document.getElementById('lateral').prepend(resumen);
  }
});

// ─── Cambiar color: una variable CSS sí entra en la sombra ───

document.getElementById('cambiar-color').addEventListener('click', () => {
  const raiz = document.documentElement;
  if (raiz.style.getPropertyValue('--color-curso') === '') {
    raiz.style.setProperty('--color-curso', 'rgb(126, 34, 206)');
  } else {
    raiz.style.removeProperty('--color-curso');
  }
});
```

Qué hace cada parte:

1. **Registro de cambios.** Escucha `nota-cambiada` en `document` y agrega una línea arriba de la lista (`prepend`) con `textContent`: los datos entran **como texto**, nunca como HTML.
2. **Formulario.** `FormData` lee los campos; `[...lista.estudiantes, nuevo]` arma un arreglo **nuevo** con el estudiante agregado. Al **asignarlo**, el `set` de la lista **vuelve a dibujar** todo (y como guardaba las notas cambiadas, no se pierden).
3. **Quitar / poner resumen.** Con `remove()` y `prepend()` disparás `disconnectedCallback` y `connectedCallback` desde un botón.
4. **Cambiar color.** Escribe la variable `--color-curso` en `<html>`. El CSS de la página **no entra** en la sombra… pero las **variables CSS sí**: se **heredan** a través del borde. Es la forma prevista de dejar que la página personalice un componente.

### 🔎 El *retargeting*: ¿quién disparó el evento?

Tocá **+ 0.5** en **Ana** y después en **Valentina**. La consola muestra:

```text
nota-cambiada → e.target: LISTA-ESTUDIANTES · origen real: FICHA-ESTUDIANTE
nota-cambiada → e.target: FICHA-ESTUDIANTE · origen real: FICHA-ESTUDIANTE
```

- La ficha de **Ana** vive **dentro de la sombra** de la lista. Cuando el evento sale de esa sombra, el navegador **cambia `e.target`** por el anfitrión (`<lista-estudiantes>`): desde afuera no se ve lo que hay adentro. Eso es el **retargeting**.
- **`e.composedPath()`** devuelve el **camino completo** del evento; su primer elemento es quien lo disparó de verdad.
- La ficha de **Valentina** está directamente en la página: no hay sombra que cruzar, así que `e.target` es la propia ficha.

### 🧪 Experimento: ¿para qué sirve `composed: true`?

1. En `ficha-estudiante.js` cambiá `composed: true` por `composed: false` y recargá.
2. Tocá **+ 0.5** en **Ana**: la tarjeta cambia y **el resumen se actualiza** (la lista escucha **en su propia sombra**), pero **el registro no** (el evento ya no sale de la sombra de la lista y nunca llega a `document`).
3. Tocá **+ 0.5** en **Valentina**: el registro **sí** la anota (ella no está dentro de ninguna sombra).
4. **Volvé a poner `composed: true`.**

### 🔍 Probá

- ✔️ Agregá a **Elena** con nota **2** y curso **Redes**: aparece una quinta ficha roja y el resumen pasa a **5 estudiantes**. Las notas que habías cambiado se mantienen.
- ✔️ **Cambiar color**: los nombres de todas las fichas y el fondo del resumen pasan a **violeta**; otro clic los devuelve al azul.
- ✔️ **Quitar / poner resumen**: desaparece y vuelve, y la consola muestra «ya no escucha» / «escuchando».

## ✅ Prueba final (10 min)

Recargá la página y recorré esta lista. Si todo se cumple, **terminaste**:

- [ ] Al cargar: 1 ficha suelta + 4 fichas en la lista; resumen **4 · 2 · 3.25**; sin errores en la consola.
- [ ] Los `h3` de las fichas son **azules** aunque la página pinta los `h3` de rosa (estilos aislados).
- [ ] Diego muestra los textos de **reserva** de los dos slots.
- [ ] Los botones cambian la nota entre **0.0** y **5.0**, el estado y el color del borde.
- [ ] Cada cambio de una ficha de la lista actualiza el **resumen** y el **registro**.
- [ ] El formulario agrega fichas **sin duplicar** ni perder las notas cambiadas.
- [ ] Con el resumen quitado, los cambios **no** lo actualizan; al volver a ponerlo, sí.
- [ ] **Cambiar color** afecta a fichas y resumen.

Si algo no anda, compará con el [código terminado](codigo/) y mirá la consola (**F12**).

### 🧩 La interfaz de cada componente

Un componente bien hecho se usa **sin mirar su código**, solo conociendo su interfaz:

| Componente | Atributos | Propiedades | Slots | Eventos que emite | Escucha |
|---|---|---|---|---|---|
| `<ficha-estudiante>` | `nombre`, `nota` (y pone `aprobado`) | `nombre`, `nota` | `curso`, por defecto (comentario) | `nota-cambiada` `{ nombre, nota, aprobado }` | clics de sus botones |
| `<lista-estudiantes>` | — | `estudiantes` | — | `lista-cambiada` `{ estudiantes }` | `nota-cambiada` de sus fichas |
| `<resumen-curso>` | (pone `alerta`) | — | por defecto (título) | — | `lista-cambiada` en `document` |

Y las tres tecnologías del módulo, en el proyecto:

| Tecnología | Dónde la usaste |
|---|---|
| 🏷️ **Custom Elements** | Las tres clases, `customElements.define`, el ciclo de vida y `observedAttributes` |
| 🌑 **Shadow DOM** | `attachShadow` en los tres; `:host`; estilos aislados; eventos con `composed`; retargeting |
| 📄 **Templates** | `#tpl-ficha` y `#tpl-resumen` clonados con `cloneNode(true)`; slots con nombre, por defecto y de reserva |

## 📝 Para repasar

1. ¿Por qué el `constructor` de un componente empieza siempre con `super()`?
2. ¿Qué diferencia hay entre el momento en que corre el `constructor` y el `connectedCallback`? ¿Cómo lo comprobaste en el paso 1?
3. ¿Por qué en el paso 2 la nota no cambiaba con `setAttribute` y en el paso 3 sí?
4. Si la página tiene `h3 { color: pink }`, ¿por qué el nombre de la ficha no es rosa? ¿Y por qué **Cambiar color** sí logra cambiarlo?
5. ¿Qué pasaría si `dibujar()` usara `this.shadowRoot.append(...nodos)` en lugar de `replaceChildren`?
6. En el registro, ¿por qué `e.target` es `LISTA-ESTUDIANTES` para Ana y `FICHA-ESTUDIANTE` para Valentina?
7. ¿Qué pasaría si el resumen no quitara su oyente en `disconnectedCallback`?

## 🚀 Retos

1. **Atributo `destacado`.** Que una ficha con el atributo `destacado` tenga fondo amarillo claro (pista: `:host([destacado])` en `#tpl-ficha`). Agregá `destacado: true` a Ana en los datos y hacé que la lista lo pase con `toggleAttribute`.
2. **Nota mínima configurable.** Que el resumen acepte un atributo `minima` (por ejemplo `<resumen-curso minima="3.5">`) y lo use en lugar de `NOTA_MINIMA`. Pista: `observedAttributes` + `attributeChangedCallback`.
3. **Botón «Quitar».** Agregá a la plantilla de la ficha un botón que emita `ficha-quitada` con el nombre en `detail`. Hacé que la lista lo escuche y vuelva a dibujar sin ese estudiante.
4. **Mejor y peor.** Mostrá en el resumen el nombre del estudiante con **la nota más alta** y el de **la más baja**.

## 🆘 Si algo no anda

| Síntoma | Causa probable |
|---|---|
| La ficha se ve como texto suelto | No se ejecutó `customElements.define` (error antes en el archivo, o el `<script>` apunta mal) |
| `Cannot read properties of null (reading 'content')` | El `id` del `<template>` no coincide con el de `getElementById` |
| `Cannot read properties of null (reading 'textContent')` | La clase (`.nota`, `.estado`…) no existe en la plantilla, o buscaste con `this.querySelector` en vez de `this.shadowRoot.querySelector` |
| La vista no cambia al cambiar un atributo | Falta en `observedAttributes` o está mal escrito |
| El registro no recibe los cambios de la lista | Falta `composed: true` (o `bubbles: true`) en `nota-cambiada` |
| El resumen nunca se actualiza | `resumen-curso.js` no carga, o el nombre del evento no coincide (`lista-cambiada`) |
