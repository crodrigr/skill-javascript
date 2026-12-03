# 📘 Ejemplo 27 — Clonar el contenido: cloneNode(true) frente a mover

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Para usar la plantilla hay que **clonar** su contenido con `template.content.cloneNode(true)`. Si se agrega `template.content` **sin clonar**, el contenido **se mueve** y la plantilla queda vacía (Clase 07).

El HTML de partida, dentro del `<body>`:

```html
<template id="tp"><p class="item">Café</p></template>
<div id="lista"></div>
```

## 💻 Código

El archivo [`27-clonar-el-contenido.html`](../recursos/ejemplos/27-clonar-el-contenido.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const tp = document.getElementById('tp');
const lista = document.getElementById('lista');

console.log('Hijos de la plantilla al empezar: ' + tp.content.children.length);

const clon1 = tp.content.cloneNode(true);
console.log('El clon es un: ' + clon1.constructor.name + ' con ' + clon1.children.length + ' hijo');
lista.append(clon1);
lista.append(tp.content.cloneNode(true));
console.log('Con clones → plantilla: ' + tp.content.children.length + ', lista: ' + lista.children.length);

lista.append(tp.content);
console.log('Sin clonar → plantilla: ' + tp.content.children.length + ', lista: ' + lista.children.length);

lista.append(tp.content.cloneNode(true));
console.log('Un clon de la plantilla vacía → lista: ' + lista.children.length);
console.log('Los clones son distintos: ' + (lista.children[0] !== lista.children[1]));
```

## 🔍 Análisis paso a paso

1. **`cloneNode(true)`** copia el fragmento con todos sus hijos (`true` = copia profunda). El resultado es un `DocumentFragment`.
2. **Agregar un fragmento a la página** inserta **sus hijos** (el fragmento queda vacío).
3. **Dos clones, dos elementos distintos:** la plantilla sigue intacta y se puede usar muchas veces.
4. **`lista.append(tp.content)` sin clonar** mueve los hijos de la plantilla a la lista: la plantilla **queda vacía** y los clones siguientes no agregan nada.
5. **Regla:** siempre `template.content.cloneNode(true)`; nunca el `content` directo.

## ✅ Resultado esperado

Al abrir `27-clonar-el-contenido.html`, la consola muestra:

```text
Hijos de la plantilla al empezar: 1
El clon es un: DocumentFragment con 1 hijo
Con clones → plantilla: 1, lista: 2
Sin clonar → plantilla: 0, lista: 3
Un clon de la plantilla vacía → lista: 3
Los clones son distintos: true
```

- Hay que clonar `template.content` con `cloneNode(true)` cada vez que se usa.
- Agregar `template.content` sin clonar vacía la plantilla.
