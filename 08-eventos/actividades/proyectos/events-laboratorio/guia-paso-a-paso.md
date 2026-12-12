<div style="background:rgba(135,131,120,0.12);border-radius:10px;padding:4px 18px 8px">

<h1 style="border:0;margin-bottom:0.4em;font-size:1.6em">🧪 Taller práctico — Eventos en JavaScript</h1>

<p>
<strong>Duración estimada:</strong> 2 horas.<br>
<strong>Tecnologías:</strong> HTML, CSS y JavaScript puro.<br>
<strong>Metodología:</strong> construir cada funcionalidad, explicar el concepto y probar inmediatamente en el navegador.
</p>

<hr>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">🎯 Objetivo</h2></summary>

Aprender a gestionar eventos en JavaScript mediante la construcción de un laboratorio interactivo llamado **Event Lab**.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">1. Preparación del proyecto</h2></summary>

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 1. Crear la estructura</h3></summary>

```text
event-lab/
├── index.html
├── styles.css
└── app.js
```

</details>

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 2. Crear el HTML base</h3></summary>

📁 Archivo: `index.html`

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Event Lab</title>
    <link rel="stylesheet" href="styles.css">
    <script src="app.js" defer></script>
</head>
<body>

    <h1>Event Lab</h1>

    <main>
        <!-- Agregar los ejemplos aquí -->
    </main>

</body>
</html>
```

</details>

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 3. Agregar los estilos</h3></summary>

📁 Archivo: `styles.css`

```css
body {
    font-family: Arial, sans-serif;
    background: #f1f5f9;
    max-width: 900px;
    margin: 20px auto;
    padding: 15px;
}

section {
    background: white;
    padding: 20px;
    margin-bottom: 15px;
    border-radius: 8px;
}

h2 {
    color: #2563eb;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 10px;
    border-radius: 5px;
    cursor: pointer;
    margin: 3px;
}

input {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

.zona {
    padding: 30px;
    background: lightblue;
    text-align: center;
}

.seleccionado {
    background: lightgreen;
}

li {
    padding: 8px;
    cursor: pointer;
}
```

📌 Abre directamente `index.html` en el navegador.

**Regla para todo el taller:** cada bloque HTML se agrega dentro de `main` y cada bloque JavaScript se agrega al final de `app.js`, sin eliminar el código anterior.

</details>

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">2. Eventos básicos</h2></summary>

### Concepto

Un evento representa una acción que ocurre en la aplicación. El manejador es la función que responde a esa acción.

### HTML — `index.html`

```html
<section>
    <h2>1. Eventos básicos</h2>

    <button id="btnSaludar">Saludar</button>

    <p id="resultado"></p>
</section>
```

### JavaScript — `app.js`

```js
const btnSaludar = document.querySelector("#btnSaludar");
const resultado = document.querySelector("#resultado");

btnSaludar.addEventListener("click", function () {
    resultado.textContent = "Hola estudiante";
});
```

### Sintaxis

```js
elemento.addEventListener("evento", manejador);
```

**Prueba:** presionar el botón Saludar.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">3. Parámetros, this y event</h2></summary>

### Concepto

Un manejador puede recibir información mediante parámetros y acceder al elemento HTML y al objeto del evento.

### HTML — `index.html`

```html
<section>
    <h2>2. Parámetros, this y event</h2>

    <button id="btnParametro">Parámetros</button>
    <button id="btnThis">Probar this</button>
    <button id="btnEvent">Probar event</button>
</section>
```

### JavaScript — `app.js`

```js
function saludar(nombre) {
    alert(`Hola ${nombre}`);
}

// Pasar parámetros
document.querySelector("#btnParametro")
    .addEventListener("click", () => {
        saludar("Carlos");
    });

// Utilizar this
document.querySelector("#btnThis")
    .addEventListener("click", function () {
        this.style.backgroundColor = "green";
    });

// Utilizar event
document.querySelector("#btnEvent")
    .addEventListener("click", event => {
        console.log(event);
        console.log(event.type);
        console.log(event.target);
    });
```

| Concepto   | Descripción                                                    |
| ---------- | -------------------------------------------------------------- |
| Parámetros | Información enviada a una función                              |
| `this`     | Elemento que tiene el listener, usando una función tradicional |
| `event`    | Objeto con información del evento                              |

**Prueba:** presionar los tres botones y revisar la consola.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">4. onclick vs. addEventListener</h2></summary>

### Concepto

`onclick` permite asignar un manejador mediante una propiedad, mientras que `addEventListener()` permite registrar múltiples manejadores.

### HTML — `index.html`

```html
<section>
    <h2>3. Registro de eventos</h2>

    <button id="btnRegistro">Probar registro</button>
</section>
```

### JavaScript — `app.js`

```js
const btnRegistro = document.querySelector("#btnRegistro");

// Reemplaza el manejador anterior
btnRegistro.onclick = () => console.log("Primero");
btnRegistro.onclick = () => console.log("Segundo");

// Registra múltiples manejadores
btnRegistro.addEventListener("click", () => {
    console.log("Listener 1");
});

btnRegistro.addEventListener("click", () => {
    console.log("Listener 2");
});
```

**Resultado en consola:**

```text
Segundo
Listener 1
Listener 2
```

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">5. once y removeEventListener</h2></summary>

### Concepto

Permiten controlar cuánto tiempo permanece registrado un manejador.

### HTML — `index.html`

```html
<section>
    <h2>4. Control de eventos</h2>

    <button id="btnOnce">Una sola vez</button>
    <button id="btnAccion">Ejecutar</button>
    <button id="btnActivar">Activar</button>
    <button id="btnDesactivar">Desactivar</button>
</section>
```

### JavaScript — `app.js`

```js
// Ejecutar una sola vez
document.querySelector("#btnOnce")
    .addEventListener("click", () => {
        alert("Ejecutado una vez");
    }, { once: true });

const btnAccion = document.querySelector("#btnAccion");

function ejecutar() {
    alert("Acción ejecutada");
}

// Activar listener
document.querySelector("#btnActivar")
    .addEventListener("click", () => {
        btnAccion.addEventListener("click", ejecutar);
    });

// Eliminar listener
document.querySelector("#btnDesactivar")
    .addEventListener("click", () => {
        btnAccion.removeEventListener("click", ejecutar);
    });
```

📌 Para eliminar un listener debemos utilizar la misma referencia de la función registrada.

**Prueba:** activar, ejecutar y desactivar el listener.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">6. Eventos del ratón y objeto event</h2></summary>

### HTML — `index.html`

```html
<section>
    <h2>5. Eventos del ratón</h2>

    <div id="zona" class="zona">
        Mueve el ratón aquí
    </div>

    <p id="resultadoRaton"></p>
</section>
```

### JavaScript — `app.js`

```js
const zona = document.querySelector("#zona");
const resultadoRaton = document.querySelector("#resultadoRaton");

zona.addEventListener("click", event => {
    console.log(event.target);
    console.log(event.currentTarget);
    resultadoRaton.textContent = "Click";
});

zona.addEventListener("dblclick", () => {
    resultadoRaton.textContent = "Doble click";
});

zona.addEventListener("mouseenter", () => {
    zona.style.backgroundColor = "orange";
});

zona.addEventListener("mouseleave", () => {
    zona.style.backgroundColor = "lightblue";
});

zona.addEventListener("mousemove", event => {
    resultadoRaton.textContent =
        `X: ${event.clientX} - Y: ${event.clientY}`;
});
```

### Eventos principales

| Evento       | Descripción          |
| ------------ | -------------------- |
| `click`      | Clic                 |
| `dblclick`   | Doble clic           |
| `mouseenter` | Entrada del ratón    |
| `mouseleave` | Salida del ratón     |
| `mousemove`  | Movimiento del ratón |

**Prueba:** interactuar con la zona de diferentes maneras.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">7. Eventos del teclado</h2></summary>

### HTML — `index.html`

```html
<section>
    <h2>6. Eventos del teclado</h2>

    <input id="campoTexto" placeholder="Escribe algo">

    <p id="resultadoTeclado"></p>
</section>
```

### JavaScript — `app.js`

```js
const campoTexto = document.querySelector("#campoTexto");
const resultadoTeclado = document.querySelector("#resultadoTeclado");

campoTexto.addEventListener("keydown", event => {
    console.log("Presionada:", event.key);
});

campoTexto.addEventListener("keyup", event => {
    console.log("Liberada:", event.key);
});

campoTexto.addEventListener("input", event => {
    resultadoTeclado.textContent = event.target.value;
});
```

| Evento    | Descripción                    |
| --------- | ------------------------------ |
| `keydown` | Presionar una tecla            |
| `keyup`   | Liberar una tecla              |
| `input`   | Modificar el valor de un campo |

**Prueba:** escribir un texto y observar la consola.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">8. Eventos de formulario y preventDefault</h2></summary>

### Concepto

`preventDefault()` permite cancelar el comportamiento predeterminado de un evento cancelable.

### HTML — `index.html`

```html
<section>
    <h2>7. Eventos de formulario</h2>

    <form id="formulario">
        <input id="actividad" placeholder="Actividad" required>
        <button type="submit">Agregar</button>
    </form>

    <ul id="lista"></ul>
</section>
```

### JavaScript — `app.js`

```js
const formulario = document.querySelector("#formulario");
const actividad = document.querySelector("#actividad");
const lista = document.querySelector("#lista");

formulario.addEventListener("submit", event => {

    event.preventDefault();

    const nombre = actividad.value.trim();

    if (!nombre) return;

    const li = document.createElement("li");

    li.textContent = nombre;

    lista.appendChild(li);

    formulario.reset();
});

actividad.addEventListener("focus", () => {
    actividad.style.backgroundColor = "lightblue";
});

actividad.addEventListener("blur", () => {
    actividad.style.backgroundColor = "white";
});

actividad.addEventListener("change", event => {
    console.log(event.target.value);
});
```

| Evento o método    | Descripción                               |
| ------------------ | ----------------------------------------- |
| `submit`           | Enviar formulario                         |
| `focus`            | Recibir el foco                           |
| `blur`             | Perder el foco                            |
| `change`           | Confirmar un cambio                       |
| `preventDefault()` | Cancelar el comportamiento predeterminado |

**Prueba:** agregar actividades sin recargar la página.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">9. Eventos del navegador</h2></summary>

### HTML — `index.html`

```html
<section>
    <h2>8. Eventos del navegador</h2>

    <p id="estadoConexion"></p>
    <p id="tamanoVentana"></p>
</section>
```

### JavaScript — `app.js`

```js
function mostrarConexion() {
    document.querySelector("#estadoConexion").textContent =
        navigator.onLine ? "Conectado" : "Desconectado";
}

function mostrarTamano() {
    document.querySelector("#tamanoVentana").textContent =
        `${window.innerWidth} x ${window.innerHeight}`;
}

window.addEventListener("online", mostrarConexion);
window.addEventListener("offline", mostrarConexion);
window.addEventListener("resize", mostrarTamano);

window.addEventListener("load", () => {
    console.log("Página cargada");
});

document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM disponible");
});

mostrarConexion();
mostrarTamano();
```

| Evento             | Descripción                 |
| ------------------ | --------------------------- |
| `load`             | Página y recursos cargados  |
| `DOMContentLoaded` | DOM disponible              |
| `resize`           | Cambio de tamaño de ventana |
| `online`           | Conexión detectada          |
| `offline`          | Desconexión detectada       |

**Prueba:** cambiar el tamaño de la ventana.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">10. Eventos personalizados — CustomEvent</h2></summary>

### Concepto

Permite crear nuestros propios eventos para comunicar diferentes partes de una aplicación.

### HTML — `index.html`

```html
<section>
    <h2>9. Eventos personalizados</h2>

    <button id="btnCustom">Emitir evento</button>
</section>
```

### JavaScript — `app.js`

```js
// Escuchar el evento
document.addEventListener("actividadCreada", event => {
    alert(event.detail.nombre);
});

// Crear y emitir el evento
document.querySelector("#btnCustom")
    .addEventListener("click", () => {

        const evento = new CustomEvent("actividadCreada", {
            detail: {
                nombre: "Estudiar JavaScript"
            }
        });

        document.dispatchEvent(evento);
    });
```

### Flujo

```text
Crear evento
     ↓
dispatchEvent()
     ↓
addEventListener()
     ↓
Procesar información
```

| Concepto          | Descripción                   |
| ----------------- | ----------------------------- |
| `CustomEvent`     | Crear un evento personalizado |
| `detail`          | Enviar información            |
| `dispatchEvent()` | Emitir el evento              |

**Prueba:** presionar el botón y verificar que el evento es recibido.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">11. EventTarget y eventos cancelables</h2></summary>

### Concepto

`EventTarget` permite crear objetos que pueden emitir y escuchar sus propios eventos.

### HTML — `index.html`

```html
<section>
    <h2>10. Emisor propio</h2>

    <input id="nombreEmisor" placeholder="Nombre">

    <button id="btnEmisor">Crear</button>

    <p id="resultadoEmisor"></p>
</section>
```

### JavaScript — `app.js`

```js
const emisor = new EventTarget();

// Escuchar y validar
emisor.addEventListener("antesDeCrear", event => {

    if (!event.detail.nombre ||
        event.detail.nombre === "prohibida") {

        event.preventDefault();
    }
});

// Emitir el evento
document.querySelector("#btnEmisor")
    .addEventListener("click", () => {

        const nombre = document.querySelector("#nombreEmisor")
            .value.trim();

        const evento = new CustomEvent("antesDeCrear", {
            detail: { nombre },
            cancelable: true
        });

        const permitido = emisor.dispatchEvent(evento);

        document.querySelector("#resultadoEmisor").textContent =
            permitido ? "Nombre aceptado" : "Operación cancelada";
    });
```

| Concepto           | Descripción                       |
| ------------------ | --------------------------------- |
| `EventTarget`      | Objeto emisor de eventos          |
| `cancelable: true` | Permite cancelar el evento        |
| `preventDefault()` | Cancela el evento                 |
| `dispatchEvent()`  | Devuelve `false` si fue cancelado |

**Prueba:** escribir `Carlos` y después escribir `prohibida`.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">12. Propagación y stopPropagation</h2></summary>

### Concepto

Un evento puede recorrer diferentes elementos de la jerarquía del DOM.

### HTML — `index.html`

```html
<section>
    <h2>11. Propagación</h2>

    <label>
        <input type="checkbox" id="detener">
        Detener propagación
    </label>

    <div id="padre" class="zona">
        Padre
        <button id="hijo">Hijo</button>
    </div>
</section>
```

### JavaScript — `app.js`

```js
const padre = document.querySelector("#padre");
const hijo = document.querySelector("#hijo");

// Captura
padre.addEventListener("click", () => {
    console.log("1. Captura");
}, { capture: true });

// Objetivo
hijo.addEventListener("click", event => {

    console.log("2. Hijo");

    if (document.querySelector("#detener").checked) {
        event.stopPropagation();
    }
});

// Burbujeo
padre.addEventListener("click", () => {
    console.log("3. Burbujeo");
});
```

**Sin detener propagación:**

```text
1. Captura
2. Hijo
3. Burbujeo
```

**Deteniendo propagación:**

```text
1. Captura
2. Hijo
```

**Prueba:** presionar el botón hijo con el checkbox activado y desactivado.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">13. Delegación de eventos</h2></summary>

### Concepto

Consiste en registrar un único listener en el elemento padre para gestionar los eventos de sus hijos, incluso cuando se crean dinámicamente.

### HTML — `index.html`

```html
<section>
    <h2>12. Delegación de eventos</h2>

    <input id="nuevaActividad" placeholder="Actividad">

    <button id="btnAgregar">Agregar</button>

    <ul id="listaDelegada">
        <li>JavaScript</li>
        <li>HTML</li>
        <li>CSS</li>
    </ul>
</section>
```

### JavaScript — `app.js`

```js
const listaDelegada = document.querySelector("#listaDelegada");

// Un único listener
listaDelegada.addEventListener("click", event => {

    const li = event.target.closest("li");

    if (li) {
        li.classList.toggle("seleccionado");
    }
});

// Agregar elementos dinámicamente
document.querySelector("#btnAgregar")
    .addEventListener("click", () => {

        const campo = document.querySelector("#nuevaActividad");

        if (!campo.value.trim()) return;

        const li = document.createElement("li");

        li.textContent = campo.value.trim();

        listaDelegada.appendChild(li);

        campo.value = "";
    });
```

### Resultado esperado

- JavaScript
- HTML
- CSS

Presiona una actividad para seleccionarla. Los nuevos elementos también funcionan con el mismo listener.

**Prueba:** agregar nuevos elementos y seleccionarlos.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">14. Resumen de conceptos</h2></summary>

| N.º | Tema                          | Concepto principal            |
| --- | ----------------------------- | ----------------------------- |
| 1   | Qué es un evento              | `click`                       |
| 2   | Parámetros y contexto         | `this`, `event`               |
| 3   | Registro de eventos           | `onclick`, `addEventListener` |
| 4   | Control de eventos            | `once`, `removeEventListener` |
| 5   | Ratón                         | `mousemove`, `dblclick`       |
| 6   | Objeto evento                 | `target`, `currentTarget`     |
| 7   | Teclado                       | `keydown`, `keyup`, `input`   |
| 8   | Formularios                   | `submit`, `change`, `focus`   |
| 9   | Comportamiento predeterminado | `preventDefault()`            |
| 10  | Navegador                     | `resize`, `load`              |
| 11  | Eventos personalizados        | `CustomEvent`                 |
| 12  | Emisor propio                 | `EventTarget`                 |
| 13  | Propagación                   | Captura y burbujeo            |
| 14  | Detener propagación           | `stopPropagation()`           |
| 15  | Delegación                    | `closest()`                   |

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">15. Reto práctico</h2></summary>

Sobre el último ejemplo de delegación de eventos, implementar:

- Mostrar la cantidad de actividades.
- Agregar un botón para eliminar las actividades seleccionadas.
- Evitar agregar actividades duplicadas.
- Emitir un evento personalizado cuando se agregue una actividad.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">16. Distribución del tiempo</h2></summary>

| Actividad                              | Tiempo      |
| -------------------------------------- | ----------- |
| Preparación del proyecto               | 5 min       |
| Eventos básicos, parámetros y registro | 15 min      |
| Once y eliminación de listeners        | 10 min      |
| Ratón y teclado                        | 15 min      |
| Formularios y navegador                | 15 min      |
| CustomEvent y EventTarget              | 20 min      |
| Propagación y delegación               | 20 min      |
| Reto práctico                          | 20 min      |
| **Total**                              | **120 min** |

**Nota para el docente:** esta versión utiliza únicamente tres archivos, conserva los 15 temas originales y elimina configuraciones adicionales. Los ejemplos son independientes y acumulativos, para avanzar rápidamente durante la clase.

</details>

</div>
