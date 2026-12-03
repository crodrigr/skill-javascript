# 📘 Ejemplo 22 — Eventos de carga de la página

> 🎓 **Resultados de aprendizaje:** RA-7
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

El navegador avisa en qué etapa está la carga: `DOMContentLoaded` (el HTML ya es un árbol) y `load` (también llegaron imágenes y estilos).

El HTML de partida, dentro del `<body>`:

```html
<p id="p">Hola</p>
```

## 💻 Código

El archivo [`22-eventos-de-carga.html`](../recursos/ejemplos/22-eventos-de-carga.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
console.log('1. Al ejecutarse el script, readyState: ' + document.readyState);

document.addEventListener('DOMContentLoaded', () => {
  console.log('3. DOMContentLoaded, readyState: ' + document.readyState);
});

window.addEventListener('load', () => {
  console.log('4. load, readyState: ' + document.readyState);
});

document.addEventListener('readystatechange', () => {
  console.log('(readystatechange → ' + document.readyState + ')');
});

console.log('2. Fin del script');
```

## 🔍 Análisis paso a paso

1. **El script está al final del `<body>`:** cuando se ejecuta, el HTML ya está leído, pero el documento sigue en `loading`.
2. **`DOMContentLoaded`** ocurre cuando el HTML terminó de convertirse en árbol: ahí ya se puede manipular el DOM. Con el `<script>` al final del `<body>` no hace falta esperarlo.
3. **`load`** (en `window`) ocurre cuando **todo** terminó de cargar (imágenes, estilos…).
4. **`readystatechange`** informa de los cambios de `document.readyState`: `loading` → `interactive` → `complete`.
5. **Orden:** el script termina primero (1 y 2), después `DOMContentLoaded` y por último `load`.

## ✅ Resultado esperado

Al abrir `22-eventos-de-carga.html`, la consola muestra:

```text
1. Al ejecutarse el script, readyState: loading
2. Fin del script
(readystatechange → interactive)
3. DOMContentLoaded, readyState: interactive
(readystatechange → complete)
4. load, readyState: complete
```

- `DOMContentLoaded` indica que el DOM está listo; `load`, que todo terminó de cargar.
- Con el script al final del `<body>` no hace falta esperar a `DOMContentLoaded`.
