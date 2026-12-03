# 🚀 Proyecto de cierre — El menú de Aroma con componentes

> 🚀 **Sesión 3** · 🎓 **Resultados de aprendizaje:** RA-3 a RA-10

## 🌍 Contexto

Aroma quiere su menú armado con **tres componentes** que no se conocen entre sí: una **tarjeta** por producto, una **lista** que las dibuja a partir de un arreglo y un **carrito** que se entera de los pedidos. Todo con Web Components: Custom Elements, Shadow DOM y plantillas.

## 🧱 Punto de partida

Abrí [`proyecto-menu-componentes.html`](../../material/recursos/practica/proyecto-menu-componentes.html) y su archivo [`js/proyecto-menu-componentes.js`](../../material/recursos/practica/js/proyecto-menu-componentes.js). La página trae este HTML:

```html
<h1>Menú de Aroma</h1>
<template id="tpl-tarjeta">
  <article class="tarjeta">
    <h3 class="nombre"></h3>
    <p class="precio"></p>
    <p class="descripcion"><slot>Sin descripción</slot></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<template id="tpl-linea">
  <p class="linea"><span class="nombre"></span> <span class="precio"></span></p>
</template>
<lista-menu id="lista"></lista-menu>
<carrito-aroma id="carrito">Tu pedido</carrito-aroma>
```

y este CSS (dentro de un `<style>` en el `<head>`):

```css
:root { --color-marca: rgb(180, 83, 9); }
body { font-family: sans-serif; }
```

## 🛠️ Requisitos

1. **`<tarjeta-producto>`** (Custom Element con sombra `open`). Atributos: `nombre`, `precio` y `destacado` (booleano). En su sombra clona la plantilla `#tpl-tarjeta` y un `<style>` con: `:host` (`display: block`, un margen y un borde de color `var(--color-marca, rgb(30, 64, 175))`) y `:host([destacado])` (borde `rgb(185, 28, 28)`). Cuando cambian `nombre` o `precio`, actualiza el `<h3>` y el precio (`$PRECIO`) con `textContent`.
2. **Evento público de la tarjeta.** Al pulsar «Pedir», la tarjeta emite desde el anfitrión `producto-agregado` con `detail` `{ nombre, precio }` (el precio como **número**), que **sube** y **cruza la sombra**.
3. **`<lista-menu>`** (sombra `open`). Tiene la propiedad `productos` (con `get` y `set`), un arreglo de objetos `{ nombre, precio, destacado, descripcion }` (los dos últimos son opcionales). El `set` crea con `document.createElement` una `<tarjeta-producto>` por producto, escribe sus atributos (`destacado` con `toggleAttribute`) y, si hay `descripcion`, la agrega como un `<span>` hijo de la tarjeta (va al `<slot>`). Reemplaza el contenido de su sombra con `replaceChildren` y muestra `Lista: N tarjetas` en la consola.
4. **`<carrito-aroma>`** (sombra `open`). Su sombra tiene un `<h2>` con un `<slot>` (de reserva `Carrito`), un contenedor `.lineas` y `Total: $` con un `<span class="total">`. Escucha `producto-agregado` en `document`: agrega una línea con la plantilla `#tpl-linea` (datos con `textContent`), recalcula el total (redondeado a dos decimales) y muestra `Carrito: N líneas, total $T`.
5. **Escucha limpia.** El carrito registra su oyente en `connectedCallback` y lo **quita** en `disconnectedCallback`; así, un carrito quitado de la página deja de recibir pedidos.
6. **Interfaz del carrito.** Un método `vaciar()` quita todas las líneas, deja el total en `0` y muestra `Carrito vacío`.
7. **Datos de la página.** Al cargar, asigná a `#lista` los productos: Café (4.5, destacado, descripción `Recién molido`), Té (3.2) y Galleta (1.8, descripción `De avena`).

## 🚧 Restricciones

- 🚫 Los componentes **no se conocen**: la lista no llama al carrito ni al revés; se comunican solo con el evento.
- 🚫 Los datos se muestran con `textContent`; sin `innerHTML` con datos.
- 🚫 Un solo oyente de `click` por tarjeta (el de su botón) y ninguno en la página para los botones.
- 🚫 Sin `fetch`, `async`, `try`, campos privados ni bibliotecas.

## 📦 Entregable

El archivo `.js` terminado y una nota breve con: el texto de la consola de una sesión (pedir el Café y la Galleta, vaciar el carrito, quitar el carrito de la página y pedir el Té), la interfaz de cada componente (atributos, propiedades, métodos, slots y eventos) y una frase que explique por qué el evento lleva `composed: true`.

## 📋 Criterios de evaluación

- ✔️ Cada componente tiene su sombra y su estilo aislado; la variable `--color-marca` y el atributo `destacado` cambian el borde de la tarjeta.
- ✔️ La plantilla se clona (nunca se mueve) y los datos entran como texto.
- ✔️ El evento `producto-agregado` sale de la sombra con `detail` y lo recibe el carrito sin que los componentes se conozcan.
- ✔️ La lista vuelve a dibujar sin duplicar tarjetas.
- ✔️ El oyente del carrito se quita en `disconnectedCallback`.
- ✔️ El código es claro y cada componente tiene una interfaz definida.
