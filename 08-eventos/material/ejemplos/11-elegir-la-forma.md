# 📘 Ejemplo 11 — Elegir la forma de asociar un manejador

> 🎓 **Resultados de aprendizaje:** RA-2, RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Las tres formas sobre **el mismo botón**: el atributo HTML, la propiedad `onclick` y `addEventListener`. Veamos cuáles conviven y en qué orden se ejecutan.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir" onclick="console.log('1. atributo HTML')">Pedir</button>
```

## 💻 Código

El archivo [`11-elegir-la-forma.html`](../recursos/ejemplos/11-elegir-la-forma.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

pedir.addEventListener('click', () => console.log('2. addEventListener (registrado primero)'));
pedir.addEventListener('click', () => console.log('3. addEventListener (registrado después)'));

console.log('typeof onclick: ' + typeof pedir.onclick);
pedir.onclick = () => console.log('1b. propiedad onclick (reemplaza al atributo)');
console.log('El atributo HTML sigue escrito: ' + pedir.getAttribute('onclick'));
```

## 🔍 Análisis paso a paso

1. **El atributo HTML y la propiedad `onclick` son la misma «ranura»:** asignar la propiedad **reemplaza** al manejador del atributo (aunque el texto del atributo siga escrito).
2. **`addEventListener` es independiente:** sus manejadores conviven con la ranura `onclick` y entre sí.
3. **El orden de ejecución** es el del **primer registro**: la ranura `onclick` se registró al leer el HTML (antes que los dos `addEventListener`), así que se ejecuta primero.
4. **Resumen:** el atributo es el más simple y el más limitado; la propiedad permite un solo manejador; `addEventListener` permite varios, opciones y `removeEventListener`.
5. **Recomendación del curso:** `addEventListener`; el atributo solo para ejemplos muy chicos.

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón una vez:

```text
typeof onclick: function
El atributo HTML sigue escrito: console.log('1. atributo HTML')
1b. propiedad onclick (reemplaza al atributo)
2. addEventListener (registrado primero)
3. addEventListener (registrado después)
```

- La propiedad `onclick` y el atributo comparten una sola ranura; `addEventListener` es independiente.
- Preferí `addEventListener`: varios manejadores, opciones y `removeEventListener`.
