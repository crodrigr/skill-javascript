# 📘 Ejemplo 33 — Detener la propagación

> 🎓 **Resultados de aprendizaje:** RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un manejador puede **detener el viaje** del evento: `stopPropagation()` impide que llegue a **otros elementos**; `stopImmediatePropagation()` impide, además, que corran **otros manejadores del mismo elemento**.

El HTML de partida, dentro del `<body>`:

```html
<div id="a">
  <div id="b">
    <button id="c">Pedir</button>
  </div>
</div>
```

## 💻 Código

El archivo [`33-detener-la-propagacion.html`](../recursos/ejemplos/33-detener-la-propagacion.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
let modo = 'ninguno';

document.getElementById('a').addEventListener('click', () => console.log('  a'));

const b = document.getElementById('b');
b.addEventListener('click', (e) => {
  console.log('  b-1');
  if (modo === 'stop') {
    e.stopPropagation();
  }
  if (modo === 'inmediata') {
    e.stopImmediatePropagation();
  }
});
b.addEventListener('click', () => console.log('  b-2'));
```

## 🔍 Análisis paso a paso

1. **Sin detener** (`ninguno`): el clic pasa por `b-1`, `b-2` y llega a `a`.
2. **`stopPropagation()`:** el evento **no pasa a `a`**, pero `b-2` **sí** se ejecuta (es otro manejador del mismo elemento).
3. **`stopImmediatePropagation()`:** el evento no pasa a `a` **ni** ejecuta `b-2`.
4. **No confundir con `preventDefault()`:** este cancela la **acción por defecto**; `stopPropagation()` detiene el **viaje**. Son independientes.
5. **Usar con cuidado:** detener la propagación rompe a quienes dependen de oír el evento (menús que se cierran al hacer clic afuera, delegación…). Casi siempre hay una alternativa.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: un clic en el botón en cada uno de los tres modos:

```text
Modo: ninguno
  b-1
  b-2
  a
Modo: stop
  b-1
  b-2
Modo: inmediata
  b-1
```

- `stopPropagation()` detiene el viaje; `stopImmediatePropagation()` también frena los otros manejadores del mismo elemento.
- No se debe confundir con `preventDefault()`.
