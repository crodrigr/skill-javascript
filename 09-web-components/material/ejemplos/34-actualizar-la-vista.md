# 📘 Ejemplo 34 — Actualizar la vista cuando cambian los datos

> 🎓 **Resultados de aprendizaje:** RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un componente puede tener una **propiedad `productos`** (un arreglo; no cabe en un atributo). Cada vez que se asigna, el componente **vuelve a dibujar** su lista con `replaceChildren`.

El HTML de partida, dentro del `<body>`:

```html
<template id="tpl-tarjeta">
  <article class="tarjeta">
    <h3 class="nombre"></h3>
    <p class="precio"></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<lista-menu id="lista"></lista-menu>
```

## 💻 Código

El archivo [`34-actualizar-la-vista.html`](../recursos/ejemplos/34-actualizar-la-vista.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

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
    this._productos = [];
  }

  get productos() {
    return this._productos;
  }

  set productos(valor) {
    this._productos = valor;
    this.dibujar();
  }

  dibujar() {
    const tarjetas = [];
    for (const producto of this._productos) {
      const copia = document.getElementById('tpl-tarjeta').content.cloneNode(true);
      copia.querySelector('.nombre').textContent = producto.nombre;
      copia.querySelector('.precio').textContent = '$' + producto.precio;
      tarjetas.push(copia);
    }
    this.shadowRoot.replaceChildren(...tarjetas);
    console.log('Dibujado: ' + this.shadowRoot.children.length + ' tarjetas');
  }
}

customElements.define('lista-menu', ListaMenu);

const lista = document.getElementById('lista');
console.log('Al empezar: ' + lista.shadowRoot.children.length + ' tarjetas');
lista.productos = productos;
lista.productos = productos.slice(0, 2);
lista.productos = [];
console.log('Propiedad guardada: ' + lista.productos.length + ' productos');
```

## 🔍 Análisis paso a paso

1. **`productos` es una propiedad con `get`/`set`:** un arreglo no cabe en un atributo (los atributos son texto), así que se pasa por propiedad.
2. **El `set` guarda los datos y llama a `dibujar()`:** cada asignación vuelve a dibujar la vista.
3. **`replaceChildren(...tarjetas)`** reemplaza **todo** el contenido de la sombra por las tarjetas nuevas (si no hay ninguna, la deja vacía). No se duplican.
4. **`productos.slice(0, 2)`** crea una copia con los dos primeros (Clase 03).
5. **Cuándo conviene** volver a dibujar todo (pocas tarjetas, simple) y cuándo actualizar solo lo que cambió (listas largas): para este módulo, volver a dibujar.

## ✅ Resultado esperado

Al abrir `34-actualizar-la-vista.html`, la consola muestra:

```text
Al empezar: 0 tarjetas
Dibujado: 4 tarjetas
Dibujado: 2 tarjetas
Dibujado: 0 tarjetas
Propiedad guardada: 0 productos
```

- Una propiedad con `set` puede volver a dibujar la vista cada vez que cambian los datos.
- `replaceChildren` reemplaza todo el contenido sin duplicar.
