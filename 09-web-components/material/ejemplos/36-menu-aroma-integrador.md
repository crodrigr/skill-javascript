# 📘 Ejemplo 36 — Menú de Aroma con componentes: integrador de la sesión 3

> 🎓 **Resultados de aprendizaje:** RA-6, RA-7, RA-8, RA-9, RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Cierre del módulo: dos componentes que **no se conocen** colaboran a través de la página. `<lista-menu>` emite `producto-agregado`; `<carrito-aroma>` lo escucha, dibuja sus líneas con otra plantilla, calcula el total y tiene un **slot** para el título y un método para vaciarse.

El HTML de partida, dentro del `<body>`:

```html
<template id="tpl-tarjeta">
  <article class="tarjeta">
    <h3 class="nombre"></h3>
    <p class="precio"></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<template id="tpl-linea"><p class="linea"><span class="nombre"></span> <span class="precio"></span></p></template>
<lista-menu id="lista"></lista-menu>
<carrito-aroma id="carrito"></carrito-aroma>
```

## 💻 Código

El archivo [`36-menu-aroma-integrador.html`](../recursos/ejemplos/36-menu-aroma-integrador.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const productos = [
  { nombre: 'Café', precio: 4.5 },
  { nombre: 'Té', precio: 3.2 },
  { nombre: 'Galleta', precio: 1.8 },
  { nombre: 'Medialuna', precio: 2.2 }
];

class ListaMenu extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.addEventListener('click', (e) => {
      const boton = e.target.closest('.pedir');
      if (boton !== null) {
        const tarjeta = boton.closest('.tarjeta');
        this.dispatchEvent(new CustomEvent('producto-agregado', {
          detail: { nombre: tarjeta.dataset.nombre, precio: Number(tarjeta.dataset.precio) },
          bubbles: true,
          composed: true
        }));
      }
    });
  }

  set productos(valor) {
    const tarjetas = [];
    for (const producto of valor) {
      const copia = document.getElementById('tpl-tarjeta').content.cloneNode(true);
      copia.querySelector('.nombre').textContent = producto.nombre;
      copia.querySelector('.precio').textContent = '$' + producto.precio;
      copia.querySelector('.tarjeta').dataset.nombre = producto.nombre;
      copia.querySelector('.tarjeta').dataset.precio = producto.precio;
      tarjetas.push(copia);
    }
    this.shadowRoot.replaceChildren(...tarjetas);
  }
}

class CarritoAroma extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<h2><slot>Carrito</slot></h2><div class="lineas"></div><p>Total: $<span class="total">0</span></p>';
    this.lineas = [];
  }

  connectedCallback() {
    this.alAgregar = (e) => this.agregar(e.detail);
    document.addEventListener('producto-agregado', this.alAgregar);
  }

  disconnectedCallback() {
    document.removeEventListener('producto-agregado', this.alAgregar);
  }

  agregar(producto) {
    this.lineas.push(producto);
    const copia = document.getElementById('tpl-linea').content.cloneNode(true);
    copia.querySelector('.nombre').textContent = producto.nombre;
    copia.querySelector('.precio').textContent = '$' + producto.precio;
    this.shadowRoot.querySelector('.lineas').append(copia);
    let suma = 0;
    for (const linea of this.lineas) {
      suma = suma + linea.precio;
    }
    this.shadowRoot.querySelector('.total').textContent = Math.round(suma * 100) / 100;
    console.log('Carrito: ' + this.lineas.length + ' líneas, total $' + this.shadowRoot.querySelector('.total').textContent);
  }

  vaciar() {
    this.lineas = [];
    this.shadowRoot.querySelector('.lineas').replaceChildren();
    this.shadowRoot.querySelector('.total').textContent = 0;
    console.log('Carrito vacío');
  }
}

customElements.define('lista-menu', ListaMenu);
customElements.define('carrito-aroma', CarritoAroma);

document.getElementById('lista').productos = productos;
console.log('Menú: ' + document.getElementById('lista').shadowRoot.children.length + ' tarjetas');
```

## 🔍 Análisis paso a paso

1. **`<lista-menu>`** (entrada: la propiedad `productos`; salida: el evento `producto-agregado`) dibuja las tarjetas con una plantilla y delega los clics.
2. **`<carrito-aroma>`** escucha el evento en `document` (se registra en `connectedCallback` y se **quita en `disconnectedCallback`**, para no dejar oyentes de un componente que ya no está).
3. **Los dos componentes no se conocen:** se comunican solo por el evento (desacoplamiento, Clase 08).
4. **Otra plantilla** (`#tpl-linea`) dibuja cada línea del carrito; los datos entran con `textContent`.
5. **`<slot>`** en el carrito permite que la página ponga el título (`<carrito-aroma>Tu pedido</carrito-aroma>`); sin hijos queda `Carrito`.
6. **`vaciar()`** es un método público: parte de la interfaz del componente.
7. **Al quitar el carrito de la página,** el pedido del Té ya no llega a ninguna línea: el oyente se quitó en `disconnectedCallback`.
8. **Combina las tres tecnologías:** Custom Elements (clases y ciclo de vida), Shadow DOM (aislamiento y eventos) y Templates (moldes y datos).

## ✅ Resultado esperado

Las acciones de esta página se hicieron **por código** (en una página real las provocaría la persona). La consola muestra: pedir Café, Galleta y otro Café; vaciar el carrito, quitarlo de la página y pedir un Té:

```text
Menú: 4 tarjetas
Carrito: 1 líneas, total $4.5
Carrito: 2 líneas, total $6.3
Carrito: 3 líneas, total $10.8
Carrito vacío
Tras quitar el carrito de la página: nadie escucha el evento
```

- Los componentes colaboran por eventos públicos y propiedades, sin conocerse.
- Los oyentes de `document` se quitan en `disconnectedCallback`.
