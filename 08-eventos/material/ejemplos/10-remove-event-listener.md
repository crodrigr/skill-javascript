# 📘 Ejemplo 10 — removeEventListener: quitar un manejador

> 🎓 **Resultados de aprendizaje:** RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Para quitar un manejador hay que pasar **la misma función** (la misma referencia) que se registró. Una función de flecha escrita de nuevo **no** sirve: es otra función.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`10-remove-event-listener.html`](../recursos/ejemplos/10-remove-event-listener.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

function saludar() {
  console.log('saludar');
}

pedir.addEventListener('click', saludar);
pedir.addEventListener('click', () => console.log('flecha A'));

pedir.removeEventListener('click', saludar);
pedir.removeEventListener('click', () => console.log('flecha A'));

console.log('Quitados: saludar (con nombre) y una flecha igual pero distinta');
```

## 🔍 Análisis paso a paso

1. **`removeEventListener(tipo, función)`** quita el manejador **si** coincide el tipo, la **referencia de la función** y la opción `capture`.
2. **`saludar` se quitó:** es la misma función que se registró (por eso en el clic **no** aparece «saludar»).
3. **La flecha no se quitó:** `() => console.log('flecha A')` escrita por segunda vez es **otra función**, aunque se vea igual. En el clic sigue apareciendo «flecha A».
4. **Si no hay coincidencia, no pasa nada:** no da error.
5. **Para poder quitar un manejador,** guardalo en una función con nombre o en una variable.
6. **Alternativa:** `{ once: true }` si querés que se quite solo después de la primera vez.

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón una vez:

```text
Quitados: saludar (con nombre) y una flecha igual pero distinta
flecha A
```

- `removeEventListener` necesita la misma referencia de función (y la misma `capture`).
- Una función de flecha igual pero escrita de nuevo no se quita.
