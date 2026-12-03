# 📘 Ejemplo 14 — Propiedades del objeto event

> 🎓 **Resultados de aprendizaje:** RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Todo manejador recibe un **objeto evento** con información: de qué tipo es, dónde ocurrió, si se puede cancelar, si lo provocó una persona…

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`14-propiedades-del-evento.html`](../recursos/ejemplos/14-propiedades-del-evento.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

pedir.addEventListener('click', (evento) => {
  console.log('type: ' + evento.type);
  console.log('target: ' + evento.target.id);
  console.log('currentTarget: ' + evento.currentTarget.id);
  console.log('bubbles: ' + evento.bubbles);
  console.log('cancelable: ' + evento.cancelable);
  console.log('defaultPrevented: ' + evento.defaultPrevented);
  console.log('isTrusted: ' + evento.isTrusted);
  console.log('timeStamp es un número: ' + (typeof evento.timeStamp === 'number'));
});
```

## 🔍 Análisis paso a paso

1. **`type`:** el nombre del evento (`'click'`).
2. **`target`:** el elemento donde **ocurrió**. **`currentTarget`:** el elemento que **tiene el manejador** (aquí coinciden).
3. **`bubbles`:** si el evento sube a los ancestros (sección 9). **`cancelable`:** si se puede cancelar su acción por defecto (sección 5.2). **`defaultPrevented`:** si ya se canceló.
4. **`isTrusted`:** `true` si lo provocó una persona; **`false`** si lo emitió código (como aquí, con `click()`). Por eso en esta verificación sale `false`; en una página real, al hacer clic con el ratón, sería `true`.
5. **`timeStamp`:** marca de tiempo del evento (un número en milisegundos).

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra:

```text
type: click
target: pedir
currentTarget: pedir
bubbles: true
cancelable: true
defaultPrevented: false
isTrusted: false
timeStamp es un número: true
```

- El objeto evento informa del tipo, el origen (`target`), el dueño del manejador (`currentTarget`) y si se puede cancelar.
- `isTrusted` es `false` cuando el evento lo emitió código.
