# 📘 Ejemplo 35 — Lista del menú que emite eventos

> 🎓 **Resultados de aprendizaje:** RA-8, RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

La lista dibuja las tarjetas con la plantilla y **escucha los clics por delegación** dentro de su sombra; cuando se pulsa «Pedir» **emite el evento público `producto-agregado`** con los datos, para que la página (o otro componente) lo atienda.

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

El archivo [`35-lista-menu-con-eventos.html`](../recursos/ejemplos/35-lista-menu-con-eventos.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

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
    this.shadowRoot.addEventListener('click', (e) => {
      const boton = e.target.closest('.pedir');
      if (boton === null) {
        return;
      }
      const tarjeta = boton.closest('.tarjeta');
      this.dispatchEvent(new CustomEvent('producto-agregado', {
        detail: { nombre: tarjeta.dataset.nombre, precio: Number(tarjeta.dataset.precio) },
        bubbles: true,
        composed: true
      }));
    });
  }

  set productos(valor) {
    this._productos = valor;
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

customElements.define('lista-menu', ListaMenu);

const lista = document.getElementById('lista');
lista.productos = productos;
console.log('Tarjetas dibujadas: ' + lista.shadowRoot.children.length);

document.addEventListener('producto-agregado', (e) => {
  console.log('La página recibió: ' + e.detail.nombre + ' a $' + e.detail.precio + ' (target: ' + e.target.id + ')');
});
```

## 🔍 Análisis paso a paso

1. **Un solo oyente en la raíz de la sombra** atiende todas las tarjetas (delegación, Clase 08); `closest` encuentra el botón y la tarjeta.
2. **Los datos de cada tarjeta** viajan en su `dataset` (texto): el precio se convierte con `Number`.
3. **El evento público `producto-agregado`** se emite desde el **anfitrión** (`this.dispatchEvent`) con `detail`, `bubbles` y `composed`.
4. **La página lo escucha en `document`** sin conocer la estructura interna; `e.target` es la lista (el anfitrión).
5. **El clic en el precio** no hace nada: `closest('.pedir')` da `null` y se ignora.
6. **La interfaz del componente:** la propiedad `productos` (entrada) y el evento `producto-agregado` (salida).

## ✅ Resultado esperado

Las acciones de esta página se hicieron **por código** (en una página real las provocaría la persona). La consola muestra: clics en «Pedir» del Té y de la Medialuna, y un clic en un precio (que no es un botón):

```text
Tarjetas dibujadas: 4
La página recibió: Té a $3.2 (target: lista)
La página recibió: Medialuna a $2.2 (target: lista)
```

- Un componente de lista combina plantilla, delegación y un evento público con `detail`.
- La interfaz de un componente son sus atributos, propiedades, slots y eventos.
