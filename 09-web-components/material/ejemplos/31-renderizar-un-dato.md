# 📘 Ejemplo 31 — Renderizar un dato con una plantilla

> 🎓 **Resultados de aprendizaje:** RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

**Renderizar** es **dibujar datos**: clonar la plantilla, completar los huecos con los datos del producto y agregar el resultado a la página.

El HTML de partida, dentro del `<body>`:

```html
<template id="tpl-tarjeta">
  <article class="tarjeta">
    <h3 class="nombre"></h3>
    <p class="precio"></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<div id="menu"></div>
```

## 💻 Código

El archivo [`31-renderizar-un-dato.html`](../recursos/ejemplos/31-renderizar-un-dato.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
function crearTarjeta(producto) {
  const molde = document.getElementById('tpl-tarjeta');
  const copia = molde.content.cloneNode(true);
  copia.querySelector('.nombre').textContent = producto.nombre;
  copia.querySelector('.precio').textContent = '$' + producto.precio;
  copia.querySelector('.tarjeta').dataset.precio = producto.precio;
  return copia;
}

const menu = document.getElementById('menu');
menu.append(crearTarjeta({ nombre: 'Café', precio: 4.5 }));

console.log('Tarjetas en el menú: ' + menu.children.length);
console.log(menu.firstElementChild.outerHTML.replace(/\s+/g, ' '));
console.log('La plantilla no cambió: ' + document.getElementById('tpl-tarjeta').content.querySelector('.nombre').textContent.length + ' caracteres en su nombre');
```

## 🔍 Análisis paso a paso

1. **`crearTarjeta(producto)`** es una función con una sola tarea: clonar, completar y **devolver** la copia.
2. **`copia.querySelector(…)`** busca dentro del fragmento clonado (todavía fuera de la página).
3. **`textContent` y `dataset`** completan los huecos con los datos (Clase 07).
4. **`menu.append(copia)`** agrega los hijos del fragmento a la página.
5. **La plantilla queda intacta** (su nombre sigue vacío): se puede volver a clonar.
6. **Separar** «el molde» (HTML) de «los datos» (JavaScript) es la idea central de la renderización.

## ✅ Resultado esperado

Al abrir `31-renderizar-un-dato.html`, la consola muestra:

```text
Tarjetas en el menú: 1
<article class="tarjeta" data-precio="4.5"> <h3 class="nombre">Café</h3> <p class="precio">$4.5</p> <button class="pedir">Pedir</button> </article>
La plantilla no cambió: 0 caracteres en su nombre
```

- Renderizar es clonar la plantilla, completar los huecos con los datos y agregar el resultado.
- Una función `crearTarjeta(dato)` mantiene el código ordenado.
