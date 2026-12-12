<div style="background:rgba(135,131,120,0.12);border-radius:10px;padding:4px 18px 8px">

<h1 style="border:0;margin-bottom:0.4em;font-size:1.6em">DOM Lab – Guía práctica de desarrollo paso a paso</h1>

<p>
<strong>Proyecto:</strong> Gestión de estudiantes con JavaScript y manipulación avanzada del DOM<br>
<strong>Tecnologías:</strong> HTML5, CSS3 y JavaScript puro<br>
<strong>Metodología:</strong> El docente desarrolla cada paso y los estudiantes lo reproducen simultáneamente.
</p>

<hr>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">1. Objetivo del proyecto</h2></summary>

Construir una aplicación web para gestionar estudiantes y utilizarla para aprender, de forma práctica, las principales técnicas de manipulación del DOM.

La aplicación permitirá:

- Visualizar estudiantes en tarjetas.
- Registrar nuevos estudiantes.
- Eliminar y modificar estudiantes.
- Insertar elementos en diferentes posiciones.
- Clonar, reemplazar y mover nodos.
- Consultar propiedades y atributos.
- Recorrer y navegar por los elementos del DOM.
- Aplicar transiciones y animaciones.

**Regla de trabajo:** No avanzar al siguiente paso hasta que el código del paso actual funcione.

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">2. Estructura final del proyecto</h2></summary>

Primero crearemos las carpetas y archivos. Los iremos completando durante las sesiones.

```
dom-lab/
│
├── index.html
│
├── css/
│   └── styles.css
│
└── js/
    ├── app.js
    ├── estudiantes.js
    ├── manipulacion-dom.js
    ├── navegacion-dom.js
    └── animaciones.js
```

<details>
<summary><h3 style="display:inline;font-size:1.1em">¿Qué responsabilidad tiene cada archivo?</h3></summary>

| Archivo | Responsabilidad |
| --- | --- |
| `index.html` | Estructura de la página y elementos HTML. |
| `styles.css` | Diseño visual y estilos de la aplicación. |
| `estudiantes.js` | Datos y operaciones sobre estudiantes. |
| `manipulacion-dom.js` | Crear, insertar, clonar, reemplazar y eliminar elementos. |
| `navegacion-dom.js` | Recorrer y navegar por los elementos del DOM. |
| `animaciones.js` | Transiciones, animaciones y control de movimiento. |
| `app.js` | Conectar los eventos de la página con las funciones JavaScript. |

**Importante:** Los ejemplos de manipulación del DOM se desarrollarán principalmente en `manipulacion-dom.js`. Las funciones se ejecutarán desde `app.js` mediante eventos.

</details>

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">SESIÓN 1. Construcción y manipulación de elementos DOM</h2></summary>

Objetivo: aprender a crear elementos HTML desde JavaScript, insertarlos, moverlos, clonarlos, reemplazarlos y eliminarlos.

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 1. Crear el proyecto</h3></summary>

Crear la carpeta `dom-lab` y dentro de ella las carpetas `css` y `js`.

Crear los siguientes archivos:

```yaml
index.html
css/styles.css
js/app.js
js/estudiantes.js
js/manipulacion-dom.js
js/navegacion-dom.js
js/animaciones.js
```

### Estudiante

Reproducir la estructura de carpetas y archivos.

### Verificación

Comprobar que todos los archivos existen antes de continuar.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 2. Crear la estructura HTML</h3></summary>

**Archivo:** `index.html`

<details>
<summary>Abrir <code>index.html</code> y agregar el siguiente código:</summary>

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM Lab</title>
    <link rel="stylesheet" href="css/styles.css">
</head>
<body>

    <main class="contenedor">

        <h1>DOM Lab - Gestión de estudiantes</h1>

        <section class="panel">

            <h2>Registrar estudiante</h2>

            <form id="formEstudiante">

                <input
                    type="text"
                    id="nombre"
                    placeholder="Nombre del estudiante"
                    required
                >

                <input
                    type="number"
                    id="edad"
                    placeholder="Edad"
                    min="1"
                    required
                >

                <input
                    type="number"
                    id="nota"
                    placeholder="Nota"
                    min="0"
                    max="5"
                    step="0.1"
                    required
                >

                <button type="submit">Agregar estudiante</button>

            </form>

        </section>

        <section class="panel">

            <h2>Lista de estudiantes</h2>

            <div class="acciones">
                <button id="btnInsertarInicio">Insertar al inicio</button>
                <button id="btnClonar">Clonar primera tarjeta</button>
                <button id="btnMover">Mover primera al final</button>
                <button id="btnEliminarReprobados">Eliminar reprobados</button>
            </div>

            <div id="listaEstudiantes" class="lista-estudiantes"></div>

        </section>

        <section class="panel">
            <h2>Estadísticas</h2>
            <p id="totalEstudiantes">Total: 0</p>
        </section>

    </main>

    <script type="module" src="js/app.js"></script>

</body>
</html>
```

</details>

### Explicación

Identificar los elementos importantes:

- `formEstudiante`: formulario de registro.
- `nombre`: campo del nombre.
- `edad`: campo de edad.
- `nota`: campo de nota.
- `listaEstudiantes`: contenedor donde aparecerán las tarjetas.
- `totalEstudiantes`: elemento donde mostraremos el total.

La aplicación utiliza módulos de JavaScript porque el archivo principal tiene `type="module"`.

### Estudiante

Reproducir el HTML y verificar que los elementos aparezcan en el navegador.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 3. Crear los estilos iniciales</h3></summary>

**Archivo:** `css/styles.css`

**Tiempo:** 10 minutos.

### Docente

Agregar el siguiente código:

```css
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f3f4f6;
    margin: 0;
    padding: 20px;
}

.contenedor {
    max-width: 1000px;
    margin: auto;
}

.panel {
    background: white;
    padding: 20px;
    margin-bottom: 20px;
    border-radius: 10px;
}

form {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

input {
    padding: 10px;
    flex: 1;
    min-width: 150px;
}

button {
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    background: #2563eb;
    color: white;
}

.acciones {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 20px;
}

.lista-estudiantes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 15px;
}

.tarjeta {
    background: #e5e7eb;
    padding: 15px;
    border-radius: 8px;
    transition: transform 0.3s, opacity 0.3s;
}

.tarjeta:hover {
    transform: translateY(-3px);
}

.tarjeta.aprobado {
    border-left: 5px solid #16a34a;
}

.tarjeta.reprobado {
    border-left: 5px solid #dc2626;
}

.tarjeta button {
    margin: 5px 5px 0 0;
}

.oculto {
    display: none;
}

.resaltado {
    background: #fef3c7;
}
```

### Estudiante

Copiar los estilos y verificar que la página tenga una presentación básica.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 4. Crear los datos de estudiantes</h3></summary>

**Archivo:** `js/estudiantes.js`

**Tiempo:** 10 minutos.

Agregar el arreglo inicial:

```jsx
export let estudiantes = [
    {
        id: 1,
        nombre: "Ana",
        edad: 20,
        nota: 4.5
    },
    {
        id: 2,
        nombre: "Carlos",
        edad: 22,
        nota: 2.8
    },
    {
        id: 3,
        nombre: "María",
        edad: 19,
        nota: 3.8
    }
];
```

### Explicación

Tenemos un arreglo de objetos. Cada objeto representa un estudiante.

Cada estudiante tiene:

- `id`: identificador.
- `nombre`: nombre del estudiante.
- `edad`: edad.
- `nota`: calificación.

### Estudiante

Reproducir el arreglo y reconocer su estructura.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 5. Crear elementos HTML desde JavaScript</h3></summary>

**Conceptos:** `createElement()`, `classList.add()`, `textContent`, `appendChild()`.

**Archivo:** `js/manipulacion-dom.js`

**Función:** `crearTarjeta()` y `mostrarEstudiantes()`.

**Tiempo:** 15 minutos.

Este es el primer momento en el que vamos a crear elementos HTML utilizando JavaScript.

### Docente

Abrir `js/manipulacion-dom.js` y agregar:

```jsx
export function crearTarjeta(estudiante) {

    const tarjeta = document.createElement("article");

    tarjeta.classList.add("tarjeta");

    if (estudiante.nota >= 3) {
        tarjeta.classList.add("aprobado");
    } else {
        tarjeta.classList.add("reprobado");
    }

    tarjeta.dataset.id = estudiante.id;
    tarjeta.dataset.nota = estudiante.nota;

    const titulo = document.createElement("h3");
    titulo.textContent = estudiante.nombre;

    const edad = document.createElement("p");
    edad.textContent = `Edad: ${estudiante.edad}`;

    const nota = document.createElement("p");
    nota.textContent = `Nota: ${estudiante.nota}`;

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.dataset.accion = "eliminar";

    tarjeta.appendChild(titulo);
    tarjeta.appendChild(edad);
    tarjeta.appendChild(nota);
    tarjeta.appendChild(botonEliminar);

    return tarjeta;
}

export function mostrarEstudiantes(estudiantes, contenedor) {

    contenedor.innerHTML = "";

    estudiantes.forEach(estudiante => {

        const tarjeta = crearTarjeta(estudiante);

        contenedor.appendChild(tarjeta);

    });

}
```

### Explicación del docente

1. `createElement()` crea un elemento HTML.
2. `classList.add()` agrega una clase CSS.
3. `textContent` asigna contenido de texto.
4. `dataset` permite almacenar datos personalizados en el elemento.
5. `appendChild()` agrega un elemento dentro de otro.
6. `return` devuelve la tarjeta creada.

**Pregunta para los estudiantes:** ¿Qué diferencia existe entre crear un elemento con `createElement()` y escribir directamente una etiqueta en HTML?

### Ahora conectar las funciones

**Archivo:** `js/app.js`

Agregar:

```
import { estudiantes } from "./estudiantes.js";

import {
    mostrarEstudiantes
} from "./manipulacion-dom.js";

const listaEstudiantes = document.getElementById("listaEstudiantes");

mostrarEstudiantes(estudiantes, listaEstudiantes);
```

### Verificación

Ejecutar el proyecto:

```
python3 -m http.server 8000
```

Abrir en el navegador:

```
http://localhost:8000
```

Deben aparecer las tres tarjetas de estudiantes.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 6. Insertar elementos en posiciones específicas</h3></summary>

**Conceptos:** `insertBefore()`, `prepend()`, `append()`.

**Archivo:** `js/manipulacion-dom.js`

**Función nueva:** `insertarEstudianteAlInicio()`.

**Tiempo:** 15 minutos.

Este paso se realiza después de tener funcionando `mostrarEstudiantes()`.

### ¿Qué vamos a aprender?

Hasta ahora agregamos las tarjetas al final del contenedor utilizando `appendChild()`.

Ahora vamos a insertar una tarjeta al principio de la lista.

### Docente

Abrir `js/manipulacion-dom.js`.

Debajo de la función `mostrarEstudiantes()`, agregar esta nueva función:

```jsx
export function insertarEstudianteAlInicio(estudiante, contenedor) {

    const tarjeta = crearTarjeta(estudiante);

    const primeraTarjeta = contenedor.firstElementChild;

    if (primeraTarjeta) {

        contenedor.insertBefore(tarjeta, primeraTarjeta);

    } else {

        contenedor.appendChild(tarjeta);

    }

}
```

### Explicación

La instrucción:

```jsx
const primeraTarjeta = contenedor.firstElementChild;
```

Obtiene el primer elemento hijo del contenedor.

La instrucción:

```
contenedor.insertBefore(tarjeta, primeraTarjeta);
```

Inserta la nueva tarjeta antes de la primera tarjeta existente.

Si el contenedor está vacío, utilizamos `appendChild()`.

### Ahora conectar la función con un botón

**Archivo:** `js/app.js`

Primero, agregar la función al import:

```
import {
    mostrarEstudiantes,
    insertarEstudianteAlInicio
} from "./manipulacion-dom.js";
```

Después, debajo del código que ya tenemos, agregar:

```
const btnInsertarInicio = document.getElementById("btnInsertarInicio");

btnInsertarInicio.addEventListener("click", () => {

    const nuevoEstudiante = {
        id: 100,
        nombre: "Estudiante nuevo",
        edad: 21,
        nota: 4.2
    };

    insertarEstudianteAlInicio(nuevoEstudiante, listaEstudiantes);

});
```

### Verificación

1. Ejecutar la aplicación.
2. Observar las tres tarjetas iniciales.
3. Presionar el botón **Insertar al inicio**.
4. Comprobar que la nueva tarjeta aparece en la primera posición.

### Reto del estudiante

Modificar la función para insertar una tarjeta al final utilizando `appendChild()`.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 7. Mover elementos dentro del DOM</h3></summary>

**Concepto:** mover nodos existentes.

**Archivo:** `js/manipulacion-dom.js`

**Función nueva:** `moverPrimeraAlFinal()`.

**Tiempo:** 10 minutos.

### Docente

Debajo de la función anterior, agregar:

```
export function moverPrimeraAlFinal(contenedor) {

    const primeraTarjeta = contenedor.firstElementChild;

    if (!primeraTarjeta) {
        return;
    }

    contenedor.appendChild(primeraTarjeta);

}
```

### Explicación

Cuando utilizamos `appendChild()` con un elemento que ya existe en el DOM, el navegador no crea una copia.

El elemento se mueve desde su posición original hasta la nueva posición.

### Conectar con el botón

**Archivo:** `js/app.js`

Agregar la función al import:

```
import {
    mostrarEstudiantes,
    insertarEstudianteAlInicio,
    moverPrimeraAlFinal
} from "./manipulacion-dom.js";
```

Agregar el evento:

```
const btnMover = document.getElementById("btnMover");

btnMover.addEventListener("click", () => {

    moverPrimeraAlFinal(listaEstudiantes);

});
```

### Verificación

Presionar varias veces el botón **Mover primera al final**.

Observar cómo cambia el orden de las tarjetas.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 8. Clonar elementos con cloneNode()</h3></summary>

**Concepto:** `cloneNode(true)`.

**Archivo:** `js/manipulacion-dom.js`

**Función nueva:** `clonarPrimeraTarjeta()`.

**Tiempo:** 10 minutos.

### Docente

Agregar:

```
export function clonarPrimeraTarjeta(contenedor) {

    const primeraTarjeta = contenedor.firstElementChild;

    if (!primeraTarjeta) {
        return;
    }

    const copia = primeraTarjeta.cloneNode(true);

    contenedor.appendChild(copia);

}
```

### Explicación

`cloneNode(true)` crea una copia del elemento y de todos sus elementos descendientes.

Diferencia:

```
elemento.cloneNode(false);
```

Copia solamente el elemento principal.

```
elemento.cloneNode(true);
```

Copia el elemento principal y sus descendientes.

**Importante:** `cloneNode()` no copia los eventos registrados mediante `addEventListener()`.

En este proyecto utilizaremos delegación de eventos para que los botones de las tarjetas también funcionen en los elementos clonados.

### Conectar con el botón

**Archivo:** `js/app.js`

Agregar la función al import y después:

```
const btnClonar = document.getElementById("btnClonar");

btnClonar.addEventListener("click", () => {

    clonarPrimeraTarjeta(listaEstudiantes);

});
```

### Verificación

Presionar **Clonar primera tarjeta** y comprobar que aparece una copia al final.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 9. Reemplazar y eliminar nodos</h3></summary>

**Conceptos:** `replaceWith()` y `remove()`.

**Archivo:** `js/manipulacion-dom.js`

**Funciones nuevas:** `reemplazarPrimeraTarjeta()` y `eliminarPrimeraTarjeta()`.

**Tiempo:** 10 minutos.

### Docente

Agregar:

```
export function reemplazarPrimeraTarjeta(contenedor) {

    const primeraTarjeta = contenedor.firstElementChild;

    if (!primeraTarjeta) {
        return;
    }

    const nuevaTarjeta = document.createElement("article");

    nuevaTarjeta.classList.add("tarjeta");

    nuevaTarjeta.textContent = "Esta tarjeta reemplazó a la anterior";

    primeraTarjeta.replaceWith(nuevaTarjeta);

}

export function eliminarPrimeraTarjeta(contenedor) {

    const primeraTarjeta = contenedor.firstElementChild;

    if (primeraTarjeta) {
        primeraTarjeta.remove();
    }

}
```

### Explicación

- `replaceWith()` reemplaza un elemento por otro.
- `remove()` elimina un elemento del DOM.

### Verificación

Desde la consola del navegador, ejecutar:

```
document.querySelector(".tarjeta")?.remove();
```

Observar que desaparece la primera tarjeta.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 10. Registrar estudiantes desde el formulario</h3></summary>

**Conceptos:** eventos, `value`, `push()` y renderizado.

**Archivo:** `js/estudiantes.js`

**Función nueva:** `agregarEstudiante()`.

**Tiempo:** 10 minutos.

### Docente

Debajo del arreglo de estudiantes, agregar:

```
export function agregarEstudiante(nombre, edad, nota) {

    const nuevoEstudiante = {

        id: Date.now(),

        nombre: nombre,

        edad: Number(edad),

        nota: Number(nota)

    };

    estudiantes.push(nuevoEstudiante);

    return nuevoEstudiante;

}
```

### Ahora conectar el formulario

**Archivo:** `js/app.js`

Reemplazar el import inicial de estudiantes por:

```
import {
    estudiantes,
    agregarEstudiante
} from "./estudiantes.js";
```

Agregar el evento:

```
const formulario = document.getElementById("formEstudiante");

formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const edad = document.getElementById("edad").value;

    const nota = document.getElementById("nota").value;

    agregarEstudiante(nombre, edad, nota);

    mostrarEstudiantes(estudiantes, listaEstudiantes);

    formulario.reset();

});
```

### Explicación

- `submit` detecta el envío del formulario.
- `preventDefault()` evita que la página se recargue.
- `value` obtiene el contenido de los campos.
- `push()` agrega un objeto al arreglo.
- `reset()` limpia el formulario.

### Verificación

Registrar un estudiante y comprobar que aparece en la lista.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Cierre de la sesión 1</h3></summary>

**Tiempo:** 10 minutos.

El estudiante debe poder explicar y demostrar:

- Crear elementos con `createElement()`.
- Agregar elementos con `appendChild()`.
- Insertar elementos con `insertBefore()`.
- Mover elementos existentes.
- Clonar elementos con `cloneNode()`.
- Reemplazar elementos con `replaceWith()`.
- Eliminar elementos con `remove()`.

</details>

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">SESIÓN 2. Propiedades, atributos y navegación del DOM</h2></summary>

**Duración: 2 horas**

Objetivo: aprender a consultar y modificar propiedades, atributos, estilos y relaciones entre elementos.

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 11. Conocer las propiedades de los elementos</h3></summary>

**Conceptos:** `id`, `title`, `textContent`, `innerText`, `innerHTML`, `value`, `hidden`.

**Archivo:** `js/navegacion-dom.js`

**Función nueva:** `demostrarPropiedades()`.

**Tiempo:** 15 minutos.

### Docente

Abrir `js/navegacion-dom.js` y agregar:

```
export function demostrarPropiedades() {

    const lista = document.getElementById("listaEstudiantes");

    console.log("ID:", lista.id);

    console.log("Contenido:", lista.textContent);

    console.log("Texto visible:", lista.innerText);

    console.log("HTML interno:", lista.innerHTML);

    lista.title = "Lista de estudiantes";

    console.log("Título:", lista.title);

}
```

### Explicación

| Propiedad | Función |
| --- | --- |
| `id` | Consulta o modifica el identificador. |
| `title` | Define el texto informativo del elemento. |
| `textContent` | Obtiene o establece el texto. |
| `innerText` | Obtiene el texto visible. |
| `innerHTML` | Obtiene o modifica el HTML interno. |
| `value` | Obtiene el valor de un campo de formulario. |
| `hidden` | Oculta o muestra un elemento. |

### Estudiante

Reproducir la función y ejecutarla desde `app.js`.

Agregar al inicio de `app.js`:

```
import {
    demostrarPropiedades
} from "./navegacion-dom.js";
```

Después, agregar:

```
demostrarPropiedades();
```

Abrir la consola del navegador para observar los resultados.

**Nota de seguridad:** no se deben insertar datos externos o ingresados por usuarios directamente mediante `innerHTML`. Para texto dinámico, es preferible utilizar `textContent`.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 12. Trabajar con href, src y dataset</h3></summary>

**Conceptos:** atributos y datos personalizados.

**Archivo:** `js/navegacion-dom.js`

**Función nueva:** `demostrarAtributos()`.

**Tiempo:** 10 minutos.

### Docente

Agregar:

```
export function demostrarAtributos() {

    const enlace = document.createElement("a");

    enlace.textContent = "Consultar documentación";

    enlace.href = "https://developer.mozilla.org/";

    enlace.target = "_blank";

    document.body.appendChild(enlace);

    const imagen = document.createElement("img");

    imagen.src = "https://placehold.co/150";

    imagen.alt = "Imagen de ejemplo";

    document.body.appendChild(imagen);

    const tarjeta = document.querySelector(".tarjeta");

    if (tarjeta) {

        console.log("ID del estudiante:", tarjeta.dataset.id);

        console.log("Nota:", tarjeta.dataset.nota);

    }

}
```

### Explicación

- `href`: dirección de un enlace.
- `src`: dirección de una imagen.
- `alt`: descripción alternativa de una imagen.
- `dataset`: permite consultar los atributos `data-*`.

Ejemplo:

```
<article data-id="10" data-nota="4.5">
```

Se consulta con:

```
elemento.dataset.id;
elemento.dataset.nota;
```

### Estudiante

Reproducir la función y observar el enlace, la imagen y los datos en consola.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 13. Modificar estilos desde JavaScript</h3></summary>

**Conceptos:** `style` y `getComputedStyle()`.

**Archivo:** `js/navegacion-dom.js`

**Función nueva:** `demostrarEstilos()`.

**Tiempo:** 10 minutos.

### Docente

Agregar:

```
export function demostrarEstilos() {

    const tarjeta = document.querySelector(".tarjeta");

    if (!tarjeta) {
        return;
    }

    tarjeta.style.backgroundColor = "lightblue";

    tarjeta.style.padding = "25px";

    tarjeta.style.borderRadius = "15px";

    const estilos = getComputedStyle(tarjeta);

    console.log("Color de fondo:", estilos.backgroundColor);

    console.log("Padding:", estilos.padding);

    console.log("Ancho:", estilos.width);

}
```

### Explicación

`element.style` permite modificar estilos directamente desde JavaScript.

`getComputedStyle()` permite consultar los estilos calculados por el navegador, incluidos los provenientes de CSS.

### Estudiante

Cambiar el color de fondo y consultar los estilos desde la consola.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 14. Insertar elementos antes, después y dentro de otros elementos</h3></summary>

**Conceptos:** `before()`, `after()`, `prepend()`, `append()` e `insertAdjacentHTML()`.

**Archivo:** `js/navegacion-dom.js`

**Función nueva:** `demostrarInserciones()`.

**Tiempo:** 15 minutos.

### Docente

Agregar:

```
export function demostrarInserciones() {

    const lista = document.getElementById("listaEstudiantes");

    const mensaje = document.createElement("p");

    mensaje.textContent = "Mensaje insertado antes de la lista";

    lista.before(mensaje);

    const mensajeFinal = document.createElement("p");

    mensajeFinal.textContent = "Mensaje después de la lista";

    lista.after(mensajeFinal);

    const encabezado = document.createElement("h3");

    encabezado.textContent = "Estudiantes registrados";

    lista.prepend(encabezado);

    const pie = document.createElement("p");

    pie.textContent = "Fin de la lista";

    lista.append(pie);

}
```

### Explicación de las posiciones

```
ANTES DEL ELEMENTO
        |
        v
   [ CONTENEDOR ]
        |
        v
DESPUÉS DEL ELEMENTO
```

Dentro del contenedor:

```
prepend()  → Inserta al principio
append()   → Inserta al final
```

`insertAdjacentHTML()` permite insertar HTML en una posición específica:

```
lista.insertAdjacentHTML(
    "beforeend",
    "<p>Nuevo mensaje</p>"
);
```

Sus posiciones posibles son:

| Posición | Ubicación |
| --- | --- |
| `beforebegin` | Antes del elemento. |
| `afterbegin` | Al principio del contenido interno. |
| `beforeend` | Al final del contenido interno. |
| `afterend` | Después del elemento. |

**Precaución:** `insertAdjacentHTML()` debe utilizarse únicamente con HTML confiable. Para contenido dinámico de usuarios, utilizar `createElement()` y `textContent`.

### Estudiante

Probar las cuatro posiciones de `insertAdjacentHTML()` con contenido fijo.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 15. Navegar entre elementos del DOM</h3></summary>

**Conceptos:** `parentElement`, `children`, `firstElementChild`, `lastElementChild`, `nextElementSibling` y `previousElementSibling`.

**Archivo:** `js/navegacion-dom.js`

**Función nueva:** `recorrerElementos()`.

**Tiempo:** 15 minutos.

### Docente

Agregar:

```
export function recorrerElementos() {

    const lista = document.getElementById("listaEstudiantes");

    console.log("Contenedor:", lista);

    console.log("Padre:", lista.parentElement);

    console.log("Hijos:", lista.children);

    console.log("Primer hijo:", lista.firstElementChild);

    console.log("Último hijo:", lista.lastElementChild);

    const primeraTarjeta = lista.querySelector(".tarjeta");

    if (primeraTarjeta) {

        console.log(
            "Siguiente elemento:",
            primeraTarjeta.nextElementSibling
        );

        console.log(
            "Elemento anterior:",
            primeraTarjeta.previousElementSibling
        );

    }

}
```

### Explicación

Estas propiedades permiten desplazarse entre elementos relacionados del DOM.

Por ejemplo:

- `parentElement`: obtiene el elemento padre.
- `children`: obtiene los elementos hijos.
- `firstElementChild`: obtiene el primer hijo.
- `lastElementChild`: obtiene el último hijo.
- `nextElementSibling`: obtiene el siguiente hermano.
- `previousElementSibling`: obtiene el hermano anterior.

### Estudiante

Ejecutar la función y explorar los resultados en la consola.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 16. Utilizar closest() para encontrar un elemento padre</h3></summary>

**Concepto:** `closest()`.

**Archivo:** `js/navegacion-dom.js`

**Función nueva:** `obtenerTarjeta()`.

**Tiempo:** 10 minutos.

### Docente

Agregar:

```
export function obtenerTarjeta(elemento) {

    const tarjeta = elemento.closest(".tarjeta");

    return tarjeta;

}
```

### Explicación

Supongamos que el usuario presiona un botón dentro de una tarjeta.

El botón está dentro de un elemento `article`.

Con `closest(".tarjeta")` podemos encontrar la tarjeta más cercana que tenga esa clase.

### Estudiante

En la consola, ejecutar:

```
const boton = document.querySelector(".tarjeta button");

boton.closest(".tarjeta");
```

Observar que devuelve la tarjeta completa.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 17. Recorrer y eliminar elementos sin romper la lista</h3></summary>

**Conceptos:** `querySelectorAll()`, `forEach()` y `remove()`.

**Archivo:** `js/navegacion-dom.js`

**Función nueva:** `eliminarReprobados()`.

**Tiempo:** 15 minutos.

### Docente

Agregar:

```
export function eliminarReprobados() {

    const tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach(tarjeta => {

        const nota = Number(tarjeta.dataset.nota);

        if (nota < 3) {

            tarjeta.remove();

        }

    });

}
```

### Explicación

1. `querySelectorAll()` obtiene los elementos que cumplen un selector.
2. `forEach()` permite recorrer los resultados.
3. `dataset.nota` obtiene la nota almacenada.
4. `Number()` convierte el dato a número.
5. `remove()` elimina las tarjetas que cumplen la condición.

**Importante:** `querySelectorAll()` devuelve una NodeList estática. Esto permite recorrer los elementos encontrados y eliminar algunos durante el recorrido sin alterar la colección que estamos iterando.

### Conectar la función con el botón

**Archivo:** `js/app.js`

Agregar al import de `navegacion-dom.js`:

```
import {
    eliminarReprobados
} from "./navegacion-dom.js";
```

Agregar el evento:

```
const btnEliminarReprobados = document.getElementById(
    "btnEliminarReprobados"
);

btnEliminarReprobados.addEventListener("click", () => {

    eliminarReprobados();

});
```

### Verificación

Presionar el botón **Eliminar reprobados**.

Las tarjetas con nota inferior a 3 deben desaparecer.

**Observación:** en este ejercicio eliminamos las tarjetas del DOM. En una aplicación real también debemos sincronizar el arreglo de datos para evitar que reaparezcan al volver a renderizar.

</details>

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">SESIÓN 3. Transiciones y animaciones</h2></summary>

**Duración: 2 horas**

Objetivo: utilizar CSS y JavaScript para animar elementos HTML y controlar su movimiento.

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 18. Crear transiciones utilizando clases CSS</h3></summary>

**Conceptos:** `classList.add()`, `classList.remove()`, `classList.toggle()` y `transition`.

**Archivo:** `css/styles.css`

**Archivo JavaScript:** `js/animaciones.js`

**Función nueva:** `aplicarTransicion()`.

**Tiempo:** 15 minutos.

### Docente

Primero, agregar al final de `css/styles.css`:

```
.tarjeta.animada {
    transform: scale(1.05);
    background: #bfdbfe;
    opacity: 0.8;
}
```

Después, abrir `js/animaciones.js` y agregar:

```
export function aplicarTransicion(tarjeta) {

    tarjeta.classList.toggle("animada");

}
```

### Explicación

CSS define cómo se verá el elemento cuando tenga la clase `animada`.

La propiedad `transition`, que ya agregamos en el paso 3, permite que los cambios de estilo se realicen progresivamente.

JavaScript únicamente agrega o quita la clase.

### Estudiante

En la consola, ejecutar:

```
const tarjeta = document.querySelector(".tarjeta");

tarjeta.classList.add("animada");
```

Después:

```
tarjeta.classList.remove("animada");
```

Y finalmente:

```
tarjeta.classList.toggle("animada");
```

**Pregunta:** ¿Por qué no se produce una transición cuando agregamos una clase que no modifica ninguna propiedad animable?

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 19. Animar elementos con element.animate()</h3></summary>

**Concepto:** Web Animations API.

**Archivo:** `js/animaciones.js`

**Función nueva:** `animarTarjeta()`.

**Tiempo:** 15 minutos.

### Docente

Agregar:

```
export function animarTarjeta(tarjeta) {

    const animacion = tarjeta.animate(

        [
            {
                transform: "translateY(0)",
                opacity: 1
            },

            {
                transform: "translateY(-30px)",
                opacity: 0.5
            },

            {
                transform: "translateY(0)",
                opacity: 1
            }
        ],

        {
            duration: 1000,
            iterations: 1
        }

    );

    animacion.onfinish = () => {

        console.log("Animación terminada");

    };

    return animacion;

}
```

### Explicación

`element.animate()` permite animar un elemento directamente desde JavaScript.

Primer parámetro: los estados de la animación.

Segundo parámetro: las opciones de configuración.

Podemos controlar la animación:

```
animacion.pause();

animacion.play();

animacion.cancel();

animacion.reverse();
```

Consultar el estado:

```
console.log(animacion.playState);
```

### Estudiante

Seleccionar una tarjeta desde la consola y ejecutar:

```
const tarjeta = document.querySelector(".tarjeta");

const animacion = tarjeta.animate(
    [
        { transform: "scale(1)" },
        { transform: "scale(1.2)" },
        { transform: "scale(1)" }
    ],
    {
        duration: 1000
    }
);
```

Probar después `pause()`, `play()` y `reverse()`.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 20. Utilizar requestAnimationFrame()</h3></summary>

**Concepto:** ejecutar animaciones sincronizadas con el navegador.

**Archivo:** `js/animaciones.js`

**Función nueva:** `animarProgreso()`.

**Tiempo:** 15 minutos.

### Docente

Primero, agregar al final de `index.html`, dentro de la sección de estadísticas y antes de su cierre, lo siguiente:

```
<div class="barra-progreso">
    <div id="progreso"></div>
</div>

<button id="btnAnimarProgreso">Animar progreso</button>
```

Agregar en `css/styles.css`:

```
.barra-progreso {
    width: 100%;
    height: 20px;
    background: #e5e7eb;
    border-radius: 10px;
    overflow: hidden;
    margin: 15px 0;
}

#progreso {
    width: 0%;
    height: 100%;
    background: #16a34a;
}
```

Abrir `js/animaciones.js` y agregar:

```
export function animarProgreso(elemento) {

    let progreso = 0;

    let identificador;

    function actualizar() {

        progreso += 1;

        elemento.style.width = `${progreso}%`;

        if (progreso < 100) {

            identificador = requestAnimationFrame(actualizar);

        }

    }

    identificador = requestAnimationFrame(actualizar);

    return identificador;

}
```

### Explicación

`requestAnimationFrame()` solicita al navegador ejecutar una función antes del siguiente repintado de pantalla.

Es útil para animaciones que requieren actualizarse continuamente.

Para detener una animación pendiente se utiliza:

```
cancelAnimationFrame(identificador);
```

### Conectar el botón

**Archivo:** `js/app.js`

Importar la función:

```
import {
    animarProgreso
} from "./animaciones.js";
```

Agregar:

```
const btnAnimarProgreso = document.getElementById("btnAnimarProgreso");

const barraProgreso = document.getElementById("progreso");

btnAnimarProgreso.addEventListener("click", () => {

    barraProgreso.style.width = "0%";

    animarProgreso(barraProgreso);

});
```

### Verificación

Presionar el botón y observar cómo aumenta el ancho de la barra.

**Reto:** agregar un botón para cancelar la animación utilizando `cancelAnimationFrame()`.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 21. Crear animaciones con @keyframes</h3></summary>

**Concepto:** animaciones definidas en CSS.

**Archivo:** `css/styles.css`

**Tiempo:** 10 minutos.

### Docente

Agregar:

```
@keyframes aparecer {

    0% {
        opacity: 0;
        transform: translateY(20px);
    }

    50% {
        opacity: 0.5;
        transform: translateY(10px);
    }

    100% {
        opacity: 1;
        transform: translateY(0);
    }

}
```

Crear una clase:

```
.tarjeta.aparecer {
    animation: aparecer 1s ease-in-out;
}
```

### Explicación

`@keyframes` permite definir diferentes estados de una animación.

- `0%`: estado inicial.
- `50%`: estado intermedio.
- `100%`: estado final.

### Estudiante

Seleccionar una tarjeta desde la consola:

```
const tarjeta = document.querySelector(".tarjeta");

tarjeta.classList.add("aparecer");
```

Observar el efecto.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">Paso 22. Respetar prefers-reduced-motion</h3></summary>

**Concepto:** accesibilidad y preferencias de movimiento.

**Archivo:** `css/styles.css`

**Archivo:** `js/animaciones.js`

**Tiempo:** 10 minutos.

### Docente

Agregar al final de `css/styles.css`:

```
@media (prefers-reduced-motion: reduce) {

    *,
    *::before,
    *::after {

        animation-duration: 0.01ms !important;

        transition-duration: 0.01ms !important;

        scroll-behavior: auto !important;

    }

}
```

En `js/animaciones.js`, agregar:

```
export function usuarioPrefiereMovimientoReducido() {

    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

}
```

### Explicación

Algunas personas prefieren reducir los movimientos y animaciones de las páginas.

Con `prefers-reduced-motion` podemos detectar esa preferencia y adaptar la experiencia.

Ejemplo:

```
if (usuarioPrefiereMovimientoReducido()) {

    console.log("El usuario prefiere menos movimiento");

} else {

    console.log("Se pueden utilizar animaciones");

}
```

### Estudiante

Reproducir el código y consultar el resultado en la consola.

</details>

<details>
<summary><h3 style="display:inline;font-size:1.1em">3. Ejercicio integrador final</h3></summary>

**Tiempo:** 20 minutos.

## Objetivo

Construir una funcionalidad que permita gestionar estudiantes utilizando varias técnicas aprendidas.

### Requerimiento

La aplicación debe permitir:

1. Registrar estudiantes.
2. Crear tarjetas dinámicamente.
3. Insertar una tarjeta al principio de la lista.
4. Clonar una tarjeta.
5. Mover una tarjeta al final.
6. Eliminar estudiantes reprobados.
7. Consultar los datos de una tarjeta utilizando `dataset`.
8. Encontrar una tarjeta utilizando `closest()`.
9. Aplicar una animación cuando se crea un estudiante.

### Actividad del estudiante

Modificar la función `crearTarjeta()` del archivo `manipulacion-dom.js` para que cada tarjeta tenga un botón adicional:

```
const botonAnimar = document.createElement("button");

botonAnimar.textContent = "Animar";

botonAnimar.dataset.accion = "animar";

tarjeta.appendChild(botonAnimar);
```

Después, abrir `js/app.js` y agregar un evento delegado al contenedor:

```
listaEstudiantes.addEventListener("click", (event) => {

    const boton = event.target.closest("button");

    if (!boton) {
        return;
    }

    const tarjeta = boton.closest(".tarjeta");

    if (!tarjeta) {
        return;
    }

    const accion = boton.dataset.accion;

    if (accion === "animar") {

        animarTarjeta(tarjeta);

    }

});
```

Agregar `animarTarjeta` al import correspondiente de `animaciones.js`.

**Explicación:** este evento se registra una sola vez en el contenedor. Por eso también funciona con las tarjetas que se creen o clonen posteriormente.

</details>

---

<details>
<summary><h3 style="display:inline;font-size:1.1em">4. Evaluación del proyecto</h3></summary>

| Criterio | Porcentaje |
| --- | --- |
| Crea y agrega elementos dinámicamente. | 20 % |
| Inserta, mueve, clona, reemplaza y elimina nodos. | 20 % |
| Consulta propiedades, atributos y navega por el DOM. | 20 % |
| Utiliza eventos y funciones correctamente. | 20 % |
| Implementa transiciones y animaciones. | 20 % |
| **Total** | **100 %** |

## Lista de verificación del estudiante

- [ ] Puedo crear elementos con `createElement()`.
- [ ] Puedo agregar elementos con `appendChild()`.
- [ ] Puedo insertar elementos con `insertBefore()`.
- [ ] Puedo mover elementos existentes.
- [ ] Puedo clonar elementos con `cloneNode()`.
- [ ] Puedo reemplazar elementos con `replaceWith()`.
- [ ] Puedo eliminar elementos con `remove()`.
- [ ] Puedo consultar propiedades y atributos.
- [ ] Puedo utilizar `dataset`.
- [ ] Puedo navegar por los elementos del DOM.
- [ ] Puedo utilizar `closest()`.
- [ ] Puedo recorrer una colección de elementos.
- [ ] Puedo aplicar transiciones con CSS.
- [ ] Puedo utilizar `element.animate()`.
- [ ] Puedo utilizar `requestAnimationFrame()`.
- [ ] Puedo crear animaciones con `@keyframes`.
- [ ] Puedo respetar `prefers-reduced-motion`.

</details>

</details>

<details style="margin:1.4em 0">
<summary><h2 style="display:inline;border:0;font-size:1.25em">6. Correspondencia con los temas del DOM avanzado</h2></summary>

| Tema original | Paso de la guía |
| --- | --- |
| Crear elementos y agregarlos a la página | 5 |
| Insertar en un lugar exacto y mover nodos | 6 y 7 |
| Clonar nodos con `cloneNode()` | 8 |
| Reemplazar y eliminar nodos | 9 |
| Crear nodos o escribir con `innerHTML` | 5 y 14 |
| Propiedades de los elementos | 11 |
| `href`, `src` y `dataset` | 12 |
| `style` y estilos calculados | 13 |
| Inserción adyacente | 14 |
| Navegación por el DOM | 15 |
| `closest()` | 16 |
| Recorrer y eliminar elementos | 17 |
| Transición con una clase | 18 |
| `element.animate()` | 19 |
| `requestAnimationFrame()` | 20 |
| `@keyframes` y `prefers-reduced-motion` | 21 y 22 |
| Ejercicio integrador | Sección 3 |

**Resultado esperado:** al terminar las tres sesiones, el estudiante habrá construido una aplicación funcional y habrá utilizado los principales métodos y propiedades del DOM dentro de un mismo proyecto.

</details>

</div>
