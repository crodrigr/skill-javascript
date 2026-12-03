# 🟢 Básico 03 — Clonar una plantilla

> 🟢 **Nivel:** Básico · 🎓 **Resultados de aprendizaje:** RA-9 · 🗓️ **Sesión 3**

## 🧱 Estado inicial

Abrí [`basico-03.html`](../recursos/practica/basico-03.html) y su archivo [`js/basico-03.js`](../recursos/practica/js/basico-03.js), de la carpeta `practica`. La página trae este HTML:

```html
<template id="tpl-item"><p class="item"></p></template>
<div id="lista"></div>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Guardá la plantilla `#tpl-item` y la lista `#lista`. Mostrá `Hijos de la plantilla antes:` con `plantilla.content.children.length`.
2. Por cada nombre del arreglo `['Café', 'Té', 'Galleta']`, clonás el contenido de la plantilla, escribís el nombre en el `.item` con `textContent` y agregás el clon a la lista.
3. Mostrá `Elementos en la lista:`, `Primero:` (su texto), `Hijos de la plantilla después:` y `document.querySelectorAll(".item"):` con la cantidad de elementos con clase `item` que encuentra `document`.

**Respondé:** ¿Por qué hay que clonar `plantilla.content` con `cloneNode(true)` y no agregarlo directamente?

## ✅ Resultado esperado

Abrí la página.

La consola muestra:

```text
Hijos de la plantilla antes: 1
Elementos en la lista: 3
Primero: Café
Hijos de la plantilla después: 1
document.querySelectorAll(".item"): 3
```

## 🚧 Restricciones

- 🚫 No uses `innerHTML` para armar los elementos.
- 🚫 No cambies el HTML.

## 🎓 Resultados de aprendizaje

- RA-9
