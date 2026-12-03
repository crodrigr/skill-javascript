# 📘 Ejemplo 28 — Event frente a CustomEvent

> 🎓 **Resultados de aprendizaje:** RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Los dos crean eventos propios. La diferencia: `CustomEvent` agrega `detail`. Los demás valores por defecto son los mismos: **no burbujea** y **no es cancelable**.

El HTML de partida, dentro del `<body>`:

```html
<div id="zona">Zona</div>
```

## 💻 Código

El archivo [`28-event-frente-a-custom-event.html`](../recursos/ejemplos/28-event-frente-a-custom-event.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const a = new Event('aviso');
const b = new CustomEvent('aviso', { detail: { texto: 'Hola' } });

console.log('Event       → detail: ' + a.detail + ', bubbles: ' + a.bubbles + ', cancelable: ' + a.cancelable);
console.log('CustomEvent → detail: ' + JSON.stringify(b.detail) + ', bubbles: ' + b.bubbles + ', cancelable: ' + b.cancelable);
console.log('CustomEvent hereda de Event: ' + (b instanceof Event));

const c = new CustomEvent('aviso', { detail: 1, bubbles: true, cancelable: true });
console.log('Con opciones → bubbles: ' + c.bubbles + ', cancelable: ' + c.cancelable);
```

## 🔍 Análisis paso a paso

1. **`Event` no tiene `detail`:** leerlo da `undefined`. **`CustomEvent`** lo tiene (y vale `null` si no se pasa).
2. **Por defecto** ninguno de los dos burbujea ni se puede cancelar: hay que pedirlo con `bubbles: true` y `cancelable: true`.
3. **`CustomEvent` es un `Event`:** hereda todo (`type`, `target`, `preventDefault`…).
4. **Cuándo usar cada uno:** `Event` para avisos sin datos (`tienda-abierta`); `CustomEvent` cuando hay que enviar información (`producto-agregado`). Ante la duda, `CustomEvent`.
5. **Las opciones** (`bubbles`, `cancelable`, `detail`) se dan en el segundo argumento.

## ✅ Resultado esperado

Al abrir `28-event-frente-a-custom-event.html`, la consola muestra:

```text
Event       → detail: undefined, bubbles: false, cancelable: false
CustomEvent → detail: {"texto":"Hola"}, bubbles: false, cancelable: false
CustomEvent hereda de Event: true
Con opciones → bubbles: true, cancelable: true
```

- `CustomEvent` es un `Event` con `detail`; los dos son por defecto no burbujeantes ni cancelables.
- `bubbles` y `cancelable` se piden en las opciones.
