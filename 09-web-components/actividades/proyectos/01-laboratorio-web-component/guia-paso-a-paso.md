<div style="background:rgba(135,131,120,0.12);border-radius:10px;padding:4px 18px 8px">

<h1 style="border:0;margin-bottom:0.4em;font-size:1.6em">Taller práctico — Web Components con JavaScript</h1>

<p>
<strong>Duración estimada:</strong> 2 a 3 horas.<br>
<strong>Tecnologías:</strong> HTML, CSS y JavaScript puro.<br>
<strong>Metodología:</strong> explicar, implementar y probar cada concepto inmediatamente en el navegador.
</p>

<hr>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">🎯 Objetivo</strong></summary>

Aprender a construir componentes web reutilizables utilizando las APIs nativas de JavaScript, sin frameworks ni librerías externas.

Construiremos un proyecto llamado **Component Lab**, en el que cada componente permitirá comprender uno o varios conceptos de Web Components.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">1. Preparación del proyecto</strong></summary>

<details>
<summary><strong style="font-size:1.1em">Paso 1. Crear la estructura</strong></summary>

```text
component-lab/
├── index.html
├── styles.css
└── components.js
```

</details>

<details>
<summary><strong style="font-size:1.1em">Paso 2. Crear el HTML base</strong></summary>

📁 Archivo: `index.html`

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Component Lab</title>
    <link rel="stylesheet" href="styles.css">
    <script src="components.js" defer></script>
</head>
<body>

    <h1>Component Lab</h1>

    <main>
        <!-- Agregar los ejemplos aquí -->
    </main>

</body>
</html>
```

</details>

<details>
<summary><strong style="font-size:1.1em">Paso 3. Agregar los estilos</strong></summary>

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
    padding: 10px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

input {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
}
```

📌 Abre directamente `index.html` en el navegador.

**Regla del taller:** cada bloque HTML se agrega dentro de `main` y cada bloque JavaScript al final de `components.js`, excepto cuando se indique que debes modificar una clase existente.

</details>

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">2. Repaso mínimo de clases</strong></summary>

### Concepto

Una clase es una plantilla que permite crear objetos con propiedades y comportamientos.

### JavaScript — `components.js`

```js
class Persona {

    constructor(nombre) {
        this.nombre = nombre;
    }

    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}

const persona = new Persona("Carlos");

console.log(persona.saludar());
```

### Herencia

```js
class Estudiante extends Persona {

    constructor(nombre, curso) {
        super(nombre);
        this.curso = curso;
    }

    estudiar() {
        return `Estudiando ${this.curso}`;
    }
}

const estudiante = new Estudiante("Ana", "JavaScript");

console.log(estudiante.saludar());
console.log(estudiante.estudiar());
```

| Concepto | Descripción |
| --- | --- |
| `class` | Define una clase |
| `constructor` | Inicializa el objeto |
| `this` | Referencia a la instancia |
| `extends` | Permite heredar de otra clase |
| `super()` | Invoca el constructor de la clase padre |
| `new` | Crea una instancia |

**Prueba:** abrir la consola con `F12` y observar los resultados.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">3. Tu primer Custom Element</strong></summary>

### Concepto

Un Custom Element permite crear nuestras propias etiquetas HTML y definir su comportamiento mediante JavaScript.

### HTML — `index.html`

```html
<section>
    <h2>1. Primer componente</h2>

    <mi-saludo></mi-saludo>
    <mi-saludo></mi-saludo>
</section>
```

### JavaScript — `components.js`

```js
class MiSaludo extends HTMLElement {

    connectedCallback() {
        this.innerHTML = "<h3>Hola desde Web Components</h3>";
    }
}

customElements.define("mi-saludo", MiSaludo);
```

| Concepto | Descripción |
| --- | --- |
| `HTMLElement` | Clase base de los elementos HTML |
| `extends HTMLElement` | Permite crear un elemento HTML personalizado |
| `customElements.define()` | Registra el componente |
| `connectedCallback()` | Se ejecuta cuando el componente se conecta al DOM |

📌 El nombre de un Custom Element debe contener un guion, por ejemplo, `mi-saludo`.

**Prueba:** observar que el componente puede utilizarse varias veces sin duplicar su implementación.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">4. Ciclo de vida</strong></summary>

### Concepto

Los Web Components tienen métodos que se ejecutan automáticamente en diferentes momentos de su existencia.

Secuencia ilustrativa. Los cambios de atributos también pueden ocurrir antes de la conexión o repetirse durante la vida del componente.

### HTML — `index.html`

```html
<section>
    <h2>2. Ciclo de vida</h2>

    <button id="btnCrear">Crear componente</button>
    <button id="btnEliminar">Eliminar componente</button>

    <div id="contenedor"></div>
</section>
```

### JavaScript — `components.js`

```js
class MiCiclo extends HTMLElement {

    constructor() {
        super();
        console.log("Componente creado");
    }

    connectedCallback() {
        console.log("Componente conectado");
        this.textContent = "Estoy en el DOM";
    }

    disconnectedCallback() {
        console.log("Componente desconectado");
    }

    adoptedCallback() {
        console.log("Componente movido a otro documento");
    }
}

customElements.define("mi-ciclo", MiCiclo);

const contenedor = document.querySelector("#contenedor");

document.querySelector("#btnCrear")
    .addEventListener("click", () => {

        const componente = document.createElement("mi-ciclo");

        contenedor.appendChild(componente);
    });

document.querySelector("#btnEliminar")
    .addEventListener("click", () => {

        contenedor.replaceChildren();
    });
```

| Método | Cuándo se ejecuta |
| --- | --- |
| `constructor()` | Al crear la instancia |
| `connectedCallback()` | Al conectar el componente al DOM |
| `disconnectedCallback()` | Al desconectarlo del DOM |
| `adoptedCallback()` | Al moverlo a otro documento |
| `attributeChangedCallback()` | Al cambiar un atributo observado |

**Prueba:** crear y eliminar componentes observando la consola.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">5. observedAttributes y attributeChangedCallback</strong></summary>

### Concepto

Permiten detectar cambios en los atributos HTML de un componente.

### HTML — `index.html`

```html
<section>
    <h2>3. Atributos reactivos</h2>

    <mi-usuario id="usuario" nombre="Carlos"></mi-usuario>

    <button id="btnCambiarNombre">Cambiar nombre</button>
</section>
```

### JavaScript — `components.js`

```js
class MiUsuario extends HTMLElement {

    static get observedAttributes() {
        return ["nombre"];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback(nombre, anterior, nuevo) {

        console.log(nombre, anterior, nuevo);

        this.render();
    }

    render() {
        this.textContent = `Usuario: ${this.getAttribute("nombre")}`;
    }
}

customElements.define("mi-usuario", MiUsuario);

document.querySelector("#btnCambiarNombre")
    .addEventListener("click", () => {

        document.querySelector("#usuario")
            .setAttribute("nombre", "Ana");
    });
```

| Método | Responsabilidad |
| --- | --- |
| `observedAttributes` | Define los atributos que serán observados |
| `attributeChangedCallback()` | Responde a los cambios |
| `getAttribute()` | Obtiene un atributo |
| `setAttribute()` | Modifica un atributo |
| `render()` | Método propio para actualizar la interfaz |

**Prueba:** cambiar el nombre y observar cómo se actualiza automáticamente el componente.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">6. Atributos y propiedades sincronizados con get y set</strong></summary>

### Concepto

Los atributos pertenecen al HTML y sus valores son cadenas de texto. Las propiedades pertenecen al objeto JavaScript y pueden manejar diferentes tipos de datos.

### HTML — `index.html`

```html
<section>
    <h2>4. Atributos y propiedades</h2>

    <mi-producto id="producto" precio="1000"></mi-producto>

    <button id="btnPrecio">Aumentar precio</button>
</section>
```

### JavaScript — `components.js`

```js
class MiProducto extends HTMLElement {

    static get observedAttributes() {
        return ["precio"];
    }

    get precio() {
        return Number(this.getAttribute("precio"));
    }

    set precio(valor) {
        this.setAttribute("precio", valor);
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback() {
        this.render();
    }

    render() {
        this.textContent = `Precio: $${this.precio}`;
    }
}

customElements.define("mi-producto", MiProducto);

const producto = document.querySelector("#producto");

document.querySelector("#btnPrecio")
    .addEventListener("click", () => {

        producto.precio += 500;
    });
```

### Flujo de sincronización

```text
producto.precio = 1500
        ↓
set precio()
        ↓
setAttribute()
        ↓
attributeChangedCallback()
        ↓
render()
```

**Prueba:** aumentar el precio y revisar el atributo `precio` desde el inspector del navegador.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">7. Shadow DOM</strong></summary>

### Concepto

Shadow DOM permite encapsular la estructura HTML y los estilos CSS de un componente, evitando que los selectores CSS ordinarios de la página afecten directamente sus elementos internos.

### HTML — `index.html`

```html
<section>
    <h2>5. Shadow DOM</h2>

    <mi-tarjeta></mi-tarjeta>

    <button>Botón externo</button>
</section>
```

### JavaScript — `components.js`

```js
class MiTarjeta extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });
    }

    connectedCallback() {

        this.shadowRoot.innerHTML = `
            <style>
                button {
                    background: green;
                    color: white;
                    padding: 15px;
                    border: none;
                }
            </style>

            <h3>Mi tarjeta</h3>

            <button>Botón interno</button>
        `;
    }
}

customElements.define("mi-tarjeta", MiTarjeta);
```

**Prueba:** observar que el botón interno es verde y el externo es azul.

📌 Algunas propiedades CSS heredables y variables CSS sí pueden atravesar los límites de la sombra.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">8. Selectores en Shadow DOM</strong></summary>

### Concepto

Los elementos internos de Shadow DOM no se pueden seleccionar directamente utilizando `document.querySelector()`.

Debemos realizar la búsqueda dentro de `shadowRoot`.

### HTML — `index.html`

```html
<section>
    <h2>6. Selectores</h2>

    <mi-contador></mi-contador>
</section>
```

### JavaScript — `components.js`

```js
class MiContador extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.contador = 0;

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    padding: 15px;
                    border: 1px solid #ccc;
                }

                #valor {
                    color: blue;
                    font-size: 25px;
                }
            </style>

            <p id="valor">0</p>

            <button id="incrementar">Incrementar</button>
        `;

        const boton = this.shadowRoot.querySelector("#incrementar");

        boton.addEventListener("click", () => {

            this.contador++;

            this.shadowRoot.querySelector("#valor").textContent =
                this.contador;
        });
    }
}

customElements.define("mi-contador", MiContador);
```

### Selectores importantes

| Selector | Responsabilidad |
| --- | --- |
| `document.querySelector()` | Busca en el documento principal |
| `this.querySelector()` | Busca en los descendientes del componente fuera de la sombra |
| `this.shadowRoot.querySelector()` | Busca dentro de Shadow DOM |
| `:host` | Aplica estilos al elemento anfitrión |
| `:host([activo])` | Aplica estilos al anfitrión cuando tiene el atributo indicado |

### Prueba desde la consola

```js
document.querySelector("#valor");
```

Resultado:

```text
null
```

Ahora ejecuta:

```js
document.querySelector("mi-contador")
    .shadowRoot.querySelector("#valor");
```

Resultado: el elemento HTML interno del contador.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">9. Modo open frente a closed y límites de attachShadow</strong></summary>

### Concepto

Shadow DOM puede configurarse en dos modos: `open` y `closed`.

### HTML — `index.html`

```html
<section>
    <h2>7. Open vs. Closed</h2>

    <sombra-abierta></sombra-abierta>

    <sombra-cerrada></sombra-cerrada>
</section>
```

### JavaScript — `components.js`

```js
class SombraAbierta extends HTMLElement {

    constructor() {
        super();

        const sombra = this.attachShadow({ mode: "open" });

        sombra.innerHTML = "<p>Sombra abierta</p>";
    }
}

class SombraCerrada extends HTMLElement {

    constructor() {
        super();

        const sombra = this.attachShadow({ mode: "closed" });

        sombra.innerHTML = "<p>Sombra cerrada</p>";
    }
}

customElements.define("sombra-abierta", SombraAbierta);
customElements.define("sombra-cerrada", SombraCerrada);
```

### Prueba desde la consola

```js
document.querySelector("sombra-abierta").shadowRoot;
```

Resultado: `ShadowRoot`.

```js
document.querySelector("sombra-cerrada").shadowRoot;
```

Resultado: `null`.

### Diferencias

| Característica | open | closed |
| --- | --- | --- |
| Encapsula HTML y CSS | Sí | Sí |
| Acceso mediante `elemento.shadowRoot` | Sí | No |
| Acceso mediante la referencia retornada por `attachShadow()` | Sí | Sí |
| Es una barrera de seguridad | No | No |

### Límites de attachShadow

- No todos los elementos HTML admiten Shadow DOM.
- Normalmente se invoca una sola vez por elemento.
- El modo `closed` no constituye un mecanismo de seguridad.
- `attachShadow()` devuelve una referencia al ShadowRoot creado.

**Prueba:** intentar ejecutar nuevamente `attachShadow()` sobre `sombra-abierta` y observar el error en consola.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">10. Eventos en la sombra</strong></summary>

### Concepto

Los eventos que atraviesan Shadow DOM pueden cambiar su `target` visible para los elementos externos. Este comportamiento se conoce como **event retargeting**.

### HTML — `index.html`

```html
<section>
    <h2>8. Eventos en la sombra</h2>

    <mi-boton></mi-boton>
</section>
```

### JavaScript — `components.js`

```js
class MiBoton extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <button>Presionar</button>
        `;

        const boton = this.shadowRoot.querySelector("button");

        boton.addEventListener("click", event => {

            console.log("Interno:", event.target);
        });
    }
}

customElements.define("mi-boton", MiBoton);

document.querySelector("mi-boton")
    .addEventListener("click", event => {

        console.log("Externo:", event.target);

        console.log(event.composedPath());
    });
```

### Resultado esperado

```text
Interno: <button>
Externo: <mi-boton>
```

| Propiedad o método | Descripción |
| --- | --- |
| `event.target` | Objetivo del evento, ajustado según el contexto |
| `event.currentTarget` | Elemento que tiene registrado el listener |
| `event.composed` | Indica si el evento puede atravesar Shadow DOM |
| `event.composedPath()` | Devuelve la ruta visible del evento |

**Prueba:** presionar el botón y comparar los resultados internos y externos en la consola.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">11. Eventos propios que salen del componente</strong></summary>

### Concepto

Un Web Component puede comunicar información al exterior mediante `CustomEvent`.

### HTML — `index.html`

```html
<section>
    <h2>9. Comunicación mediante eventos</h2>

    <selector-producto></selector-producto>

    <p id="resultadoProducto"></p>
</section>
```

### JavaScript — `components.js`

```js
class SelectorProducto extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <button>Seleccionar portátil</button>
        `;

        const boton = this.shadowRoot.querySelector("button");

        boton.addEventListener("click", () => {

            const evento = new CustomEvent("productoSeleccionado", {
                detail: {
                    id: 1,
                    nombre: "Portátil",
                    precio: 2500000
                },
                bubbles: true,
                composed: true
            });

            boton.dispatchEvent(evento);
        });
    }
}

customElements.define("selector-producto", SelectorProducto);

// Escuchar desde el exterior
document.addEventListener("productoSeleccionado", event => {

    const producto = event.detail;

    document.querySelector("#resultadoProducto").textContent =
        `Seleccionado: ${producto.nombre} - $${producto.precio}`;
});
```

| Propiedad | Responsabilidad |
| --- | --- |
| `detail` | Transporta información |
| `bubbles: true` | Permite que el evento se propague hacia los ancestros |
| `composed: true` | Permite atravesar el límite de Shadow DOM |
| `dispatchEvent()` | Emite el evento |

**Prueba:** seleccionar el producto y verificar que el documento principal recibe la información.

📌 Cambia `composed` a `false` y observa que el evento emitido desde el botón interno ya no llega al documento.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">12. HTML Templates</strong></summary>

### Concepto

La etiqueta `template` permite definir estructuras HTML reutilizables que no se renderizan directamente hasta que son utilizadas.

### HTML — `index.html`

```html
<section>
    <h2>10. HTML Templates</h2>

    <template id="templateTarjeta">

        <style>
            article {
                background: #dbeafe;
                padding: 15px;
                margin: 10px;
                border-radius: 8px;
            }
        </style>

        <article>
            <h3>Tarjeta reutilizable</h3>
            <p>Contenido del componente</p>
        </article>

    </template>

    <tarjeta-template></tarjeta-template>
    <tarjeta-template></tarjeta-template>
</section>
```

### JavaScript — `components.js`

```js
class TarjetaTemplate extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        const template = document.querySelector("#templateTarjeta");

        const contenido = template.content.cloneNode(true);

        this.shadowRoot.appendChild(contenido);
    }
}

customElements.define("tarjeta-template", TarjetaTemplate);
```

| Concepto | Descripción |
| --- | --- |
| `template` | Define una estructura reutilizable |
| `template.content` | Obtiene el fragmento HTML |
| `cloneNode(true)` | Realiza una copia profunda |
| `appendChild()` | Agrega el contenido al DOM |

**Prueba:** observar que se crean dos tarjetas utilizando una sola plantilla HTML.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">13. Slots</strong></summary>

### Concepto

Los slots permiten enviar contenido HTML desde el exterior hacia el interior de un Web Component.

### HTML — `index.html`

```html
<section>
    <h2>11. Slots</h2>

    <tarjeta-slot>

        <h3 slot="titulo">Curso JavaScript</h3>

        <p>Aprende programación web.</p>

        <button slot="acciones">Inscribirse</button>

    </tarjeta-slot>

    <tarjeta-slot>

        <h3 slot="titulo">Curso Java</h3>

        <p>Aprende programación backend.</p>

    </tarjeta-slot>
</section>
```

### JavaScript — `components.js`

```js
class TarjetaSlot extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <style>
                article {
                    border: 1px solid #ccc;
                    padding: 15px;
                    margin: 10px;
                    border-radius: 8px;
                }

                ::slotted(h3) {
                    color: blue;
                }
            </style>

            <article>

                <header>
                    <slot name="titulo">Sin título</slot>
                </header>

                <main>
                    <slot>Sin contenido</slot>
                </main>

                <footer>
                    <slot name="acciones">Sin acciones</slot>
                </footer>

            </article>
        `;
    }
}

customElements.define("tarjeta-slot", TarjetaSlot);
```

### Resultado esperado

```text
Curso JavaScript
Aprende programación web.
[Inscribirse]

Curso Java
Aprende programación backend.
Sin acciones
```

### Conceptos importantes

| Concepto | Descripción |
| --- | --- |
| `<slot>` | Recibe contenido sin nombre |
| `<slot name="titulo">` | Recibe contenido con un nombre específico |
| `slot="titulo"` | Asigna contenido a un slot |
| `::slotted()` | Aplica estilos a elementos asignados directamente al slot |
| Fallback | Contenido mostrado cuando no se asignan nodos al slot |

**Prueba:** crear una tercera tarjeta con contenido diferente.

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">14. Renderizar datos</strong></summary>

### Concepto

Un componente puede recibir objetos o arreglos mediante propiedades y generar dinámicamente su interfaz.

Construiremos un componente reutilizable para mostrar una lista de productos.

### HTML — `index.html`

```html
<section>
    <h2>12. Renderizar datos</h2>

    <lista-productos id="catalogo"></lista-productos>

    <button id="btnAgregarProducto">Agregar producto</button>
</section>
```

### JavaScript — `components.js`

```js
class ListaProductos extends HTMLElement {

    constructor() {
        super();

        this.attachShadow({ mode: "open" });

        this._productos = [];

        this.shadowRoot.innerHTML = `
            <style>
                article {
                    background: #eff6ff;
                    padding: 15px;
                    margin: 10px;
                    border-radius: 8px;
                }
            </style>

            <div id="lista"></div>
        `;
    }

    get productos() {
        return this._productos;
    }

    set productos(datos) {
        this._productos = datos;
        this.render();
    }

    connectedCallback() {
        this.render();
    }

    render() {

        const lista = this.shadowRoot.querySelector("#lista");

        lista.replaceChildren();

        this._productos.forEach(producto => {

            const tarjeta = document.createElement("article");

            const titulo = document.createElement("h3");
            titulo.textContent = producto.nombre;

            const precio = document.createElement("p");
            precio.textContent = `Precio: $${producto.precio}`;

            tarjeta.append(titulo, precio);

            lista.appendChild(tarjeta);
        });
    }
}

customElements.define("lista-productos", ListaProductos);
```

### Enviar datos al componente

📁 Archivo: `components.js`

Agregar al final.

```js
const catalogo = document.querySelector("#catalogo");

catalogo.productos = [
    { id: 1, nombre: "Portátil", precio: 2500000 },
    { id: 2, nombre: "Teclado", precio: 150000 },
    { id: 3, nombre: "Monitor", precio: 800000 }
];
```

### Actualizar los datos

📁 Archivo: `components.js`

Agregar al final.

```js
document.querySelector("#btnAgregarProducto")
    .addEventListener("click", () => {

        catalogo.productos = [
            ...catalogo.productos,
            {
                id: Date.now(),
                nombre: "Mouse",
                precio: 50000
            }
        ];
    });
```

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">15. Resumen de los 13 temas</strong></summary>

| N.º | Tema | Concepto principal |
| --- | --- | --- |
| 1 | Clases | `class`, `extends`, `super` |
| 2 | Custom Elements | `customElements.define()` |
| 3 | Ciclo de vida | `connectedCallback()` |
| 4 | Atributos observados | `observedAttributes` |
| 5 | Atributos y propiedades | `get`, `set` |
| 6 | Shadow DOM | `attachShadow()` |
| 7 | Selectores | `shadowRoot.querySelector()` |
| 8 | Modos de sombra | `open`, `closed` |
| 9 | Eventos en la sombra | Event retargeting |
| 10 | Eventos propios | `CustomEvent`, `composed` |
| 11 | HTML Templates | `template`, `cloneNode()` |
| 12 | Slots | `slot`, `::slotted()` |
| 13 | Renderizar datos | Propiedades y `render()` |

</details>

<details style="margin:1.4em 0">
<summary><strong style="font-size:1.25em">16. Reto práctico</strong></summary>

### Construir un componente `producto-card`

El estudiante deberá construir un componente reutilizable que pueda utilizarse de la siguiente manera:

```html
<producto-card nombre="Portátil" precio="2500000">

    <p slot="descripcion">
        Portátil con 16 GB de RAM.
    </p>

</producto-card>
```

### Requerimientos

- [ ]  Registrar el Custom Element.
- [ ]  Utilizar Shadow DOM.
- [ ]  Observar los atributos `nombre` y `precio`.
- [ ]  Sincronizar atributos y propiedades mediante `get` y `set`.
- [ ]  Utilizar un HTML Template.
- [ ]  Recibir la descripción mediante un slot.
- [ ]  Agregar un botón Comprar.
- [ ]  Emitir un evento personalizado llamado `productoComprado`.
- [ ]  Actualizar la interfaz cuando cambien los datos.

</details>

</div>
