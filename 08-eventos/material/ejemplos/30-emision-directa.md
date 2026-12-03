# 📘 Ejemplo 30 — Emisión directa con dispatchEvent

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

**Emisión directa:** se emite el evento sobre el elemento que lo origina y solo escucha ese elemento (el evento no burbujea). Veamos qué devuelve `dispatchEvent` y cuándo se ejecutan los manejadores.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`30-emision-directa.html`](../recursos/ejemplos/30-emision-directa.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

pedir.addEventListener('click', () => console.log('manejador de click'));
pedir.addEventListener('aviso', () => console.log('manejador de aviso'));

console.log('1. Antes de emitir');
const resultado = pedir.dispatchEvent(new Event('aviso'));
console.log('2. dispatchEvent devolvió: ' + resultado);

pedir.dispatchEvent(new Event('click'));
pedir.click();
console.log('3. Fin');
```

## 🔍 Análisis paso a paso

1. **`dispatchEvent` es síncrono:** el manejador termina **antes** de que se imprima la línea 2.
2. **Devuelve `true`** si ningún manejador canceló el evento (`false` si alguno llamó a `preventDefault` en un evento cancelable).
3. **Se puede emitir un evento nativo:** `new Event('click')` ejecuta los manejadores de `click`, pero **no** activa el comportamiento del botón (por ejemplo, no envía un formulario).
4. **`pedir.click()`** sí simula un clic completo, también con su acción por defecto.
5. **El evento no burbujea** porque no se pidió: solo lo escucha el propio botón.

## ✅ Resultado esperado

Al abrir `30-emision-directa.html`, la consola muestra:

```text
1. Antes de emitir
manejador de aviso
2. dispatchEvent devolvió: true
manejador de click
manejador de click
3. Fin
```

- `dispatchEvent` ejecuta los manejadores en el acto y devuelve `true` o `false` según se haya cancelado.
- Emitir sin `bubbles` solo avisa al propio elemento.
