# 🔴 Desafío 03 — Lista del menú con plantilla y eventos

> 🔴 **Nivel:** Desafío · 🎓 **Resultados de aprendizaje:** RA-8, RA-10 · 🗓️ **Sesión 3**

## 🧱 Estado inicial

Abrí [`desafio-03.html`](../recursos/practica/desafio-03.html) y su archivo [`js/desafio-03.js`](../recursos/practica/js/desafio-03.js), de la carpeta `practica`. La página trae este HTML:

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

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí `ListaMenu` (sombra `open`) y registrala como `lista-menu`. Tiene una propiedad `productos` (con `get` y `set`).
2. El `set` guarda el arreglo y **vuelve a dibujar**: clona la plantilla `#tpl-tarjeta` una vez por producto, completa el nombre y el precio (`$PRECIO`) con `textContent`, guarda el nombre y el precio en el `dataset` de la tarjeta y reemplaza el contenido de la sombra con `replaceChildren`. Mostrá `Dibujadas: N | elementos dentro de los nombres: M`, con `M` igual a la cantidad total de elementos hijos que hay dentro de todos los `.nombre` (con los datos como texto, debe ser `0`).
3. Con **un solo** oyente de `click` en la raíz de la sombra, si el clic fue en un botón `.pedir`, emití desde el anfitrión el evento `producto-agregado` con `detail` `{ nombre, precio }` (el precio como número), que suba y cruce la sombra.
4. En `document` escuchá `producto-agregado` y mostrá `Pedido: NOMBRE a $PRECIO`.

**Respondé:** ¿Por qué `productos` se pasa como propiedad y no como atributo? ¿Qué evita `replaceChildren` al volver a dibujar?

## ✅ Resultado esperado

El resultado se comprueba con los tres casos de prueba (más abajo).

## 🚧 Restricciones

- 🚫 No uses `innerHTML` con los datos de los productos.
- 🚫 No registres un oyente por botón: usá delegación.
- 🚫 No cambies el HTML.

## 🧪 Casos de prueba

**Caso A.** asignar tres productos y pulsar «Pedir» del segundo.

La consola muestra (empezando por la línea de carga):

```text
Dibujadas: 3 | elementos dentro de los nombres: 0
Pedido: Té a $3.2
```

**Caso B.** asignar dos listas distintas seguidas y después una vacía.

La consola muestra (empezando por la línea de carga):

```text
Dibujadas: 2 | elementos dentro de los nombres: 0
Dibujadas: 1 | elementos dentro de los nombres: 0
Dibujadas: 0 | elementos dentro de los nombres: 0
```

**Caso C.** asignar un producto con etiquetas en el nombre (`Té <b>verde</b>`) y pulsar un precio (que no es un botón).

La consola muestra (empezando por la línea de carga):

```text
Dibujadas: 1 | elementos dentro de los nombres: 0
```

## 🎓 Resultados de aprendizaje

- RA-8, RA-10
