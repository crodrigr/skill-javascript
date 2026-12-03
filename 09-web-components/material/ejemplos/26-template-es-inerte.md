# 📘 Ejemplo 26 — El contenido de un template es inerte

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un **`<template>`** (*plantilla*) guarda HTML que **no se muestra**, **no se carga** y **no se encuentra** con los selectores de la página, hasta que se lo **clona y se lo agrega**. Es un molde, no un contenido.

El HTML de partida, dentro del `<body>`:

```html
<template id="tp">
  <img id="imagen" src="img/cafe.svg" alt="Taza de café">
  <p class="texto">Hola desde la plantilla</p>
</template>
<div id="menu"></div>
```

## 💻 Código

El archivo [`26-template-es-inerte.html`](../recursos/ejemplos/26-template-es-inerte.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const tp = document.getElementById('tp');
console.log('Hijos del <template>: ' + tp.children.length);
console.log('Hijos de template.content: ' + tp.content.children.length);
console.log('document.querySelector(".texto"): ' + document.querySelector('.texto'));
console.log('template.content.querySelector(".texto"): ' + tp.content.querySelector('.texto').textContent);
console.log('content es un: ' + tp.content.constructor.name);

setTimeout(() => {
  console.log('Ancho de la imagen dentro del template: ' + tp.content.querySelector('img').naturalWidth);
  document.getElementById('menu').append(tp.content.cloneNode(true));
  setTimeout(() => {
    console.log('Ancho de la imagen del clon, ya en la página: ' + document.querySelector('#menu img').naturalWidth);
  }, 200);
}, 200);
```

## 🔍 Análisis paso a paso

1. **El `<template>` no tiene hijos** en el árbol de la página (`children` es `0`): su contenido vive en **`template.content`**, un `DocumentFragment` aparte.
2. **`document.querySelector('.texto')`** no lo encuentra (`null`): no está en el documento.
3. **`template.content.querySelector`** sí lo encuentra: se busca dentro del fragmento.
4. **La imagen no se carga:** mientras el contenido está en la plantilla, el navegador **no** pide el archivo: `naturalWidth` (el ancho real de la imagen) es `0`. Al agregar un **clon** a la página, recién ahí se carga y `naturalWidth` pasa a `64`.
5. **Lo mismo ocurre con los `<script>`** y los estilos de la plantilla: no se ejecutan ni se aplican hasta que el clon entra en la página.
6. **Conclusión:** la plantilla es un molde reutilizable y gratuito: no cuesta nada hasta que se usa.

## ✅ Resultado esperado

Al abrir `26-template-es-inerte.html`, la consola muestra:

```text
Hijos del <template>: 0
Hijos de template.content: 2
document.querySelector(".texto"): null
template.content.querySelector(".texto"): Hola desde la plantilla
content es un: DocumentFragment
Ancho de la imagen dentro del template: 0
Ancho de la imagen del clon, ya en la página: 64
```

- El contenido de un `<template>` está en `template.content` y es inerte: no se muestra, no se carga y no se encuentra.
- Al clonarlo y agregarlo a la página, se activa.
