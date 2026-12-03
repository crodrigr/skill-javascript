# 📘 Ejemplo 21 — Eventos no cancelables y listeners pasivos

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

`preventDefault()` solo cancela si el evento es **cancelable** y el manejador **no es pasivo**. Si no, se ignora sin error.

El HTML de partida, dentro del `<body>`:

```html
<div id="zona">Zona</div>
```

## 💻 Código

El archivo [`21-cancelable-y-passive.html`](../recursos/ejemplos/21-cancelable-y-passive.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const zona = document.getElementById('zona');

zona.addEventListener('prueba', (e) => e.preventDefault());

const cancelable = new Event('prueba', { cancelable: true });
zona.dispatchEvent(cancelable);
console.log('Evento cancelable → defaultPrevented: ' + cancelable.defaultPrevented);

const fijo = new Event('prueba', { cancelable: false });
zona.dispatchEvent(fijo);
console.log('Evento NO cancelable → defaultPrevented: ' + fijo.defaultPrevented);

zona.addEventListener('rueda', (e) => e.preventDefault(), { passive: true });
const rueda = new Event('rueda', { cancelable: true });
zona.dispatchEvent(rueda);
console.log('Listener pasivo → defaultPrevented: ' + rueda.defaultPrevented);
```

## 🔍 Análisis paso a paso

1. **Un evento cancelable** (`cancelable: true`) acepta `preventDefault()`: `defaultPrevented` queda en `true`.
2. **Un evento no cancelable** lo ignora: `defaultPrevented` sigue en `false`.
3. **`{ passive: true }`** es una promesa de que el manejador **no** llamará a `preventDefault()`; si lo hace, el navegador lo ignora (y avisa en la consola).
4. **¿Para qué sirve?** Eventos como `scroll` o `touchmove` pueden ser lentos si el navegador debe esperar a ver si se cancelan; un manejador pasivo le permite desplazar la página sin esperar.
5. **Los eventos personalizados** (sección 6) son cancelables solo si se pide con `cancelable: true`.

## ✅ Resultado esperado

Al abrir `21-cancelable-y-passive.html`, la consola muestra:

```text
Evento cancelable → defaultPrevented: true
Evento NO cancelable → defaultPrevented: false
Listener pasivo → defaultPrevented: false
```

- `preventDefault()` solo actúa en eventos cancelables y en manejadores no pasivos.
- `{ passive: true }` es una promesa de no cancelar el evento.
