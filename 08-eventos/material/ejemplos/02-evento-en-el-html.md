# 📘 Ejemplo 02 — Un evento mediante un atributo HTML

> 🎓 **Resultados de aprendizaje:** RA-2
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

La forma más simple de asociar un manejador es un **atributo HTML** con el nombre del evento (`onclick`, `onkeydown`…): su valor es **código JavaScript** que se ejecuta cuando ocurre el evento.

El HTML de partida, dentro del `<body>`:

```html
<button id="b1" onclick="pedir('Café')">Pedir café</button>
<button id="b2" onclick="pedir('Té')">Pedir té</button>
```

## 💻 Código

El archivo [`02-evento-en-el-html.html`](../recursos/ejemplos/02-evento-en-el-html.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
function pedir(producto) {
  console.log('Pedido: ' + producto);
}

console.log('typeof window.pedir: ' + typeof window.pedir);
console.log('Atributo del primer botón: ' + document.getElementById('b1').getAttribute('onclick'));
console.log('Tipo de la propiedad onclick: ' + typeof document.getElementById('b1').onclick);
```

La segunda página, [`02-evento-en-el-html-funcion-inexistente.html`](../recursos/ejemplos/02-evento-en-el-html-funcion-inexistente.html) (una función que no existe), tiene el mismo HTML y este código dentro de `<script>`:

```js
console.log('Antes de hacer clic: acá nunca se declaró la función pedir');
document.getElementById('b1').click();
console.log('Esta línea sí se ejecuta: un error en un manejador no corta el programa');
```

## 🔍 Análisis paso a paso

1. **`onclick="pedir('Café')"`:** el valor del atributo es **código**; al hacer clic, el navegador lo ejecuta, y aquí llama a `pedir` con el argumento `'Café'`.
2. **La función debe estar en el ámbito global:** `pedir` está declarada en el `<script>` (no dentro de otra función), por eso `window.pedir` existe y el atributo la encuentra.
3. **El navegador convierte el atributo en una función:** `onclick` pasa a ser una propiedad de tipo `function`, pero el atributo sigue guardando el **texto** original.
4. **La segunda página** muestra qué pasa si la función no existe (el mismo HTML, pero sin declarar `pedir`): al hacer clic da `ReferenceError: pedir is not defined` (*pedir no está definida*). El error **no corta** el resto del programa: la última línea sí se ejecuta.
5. **Cuándo se evita:** los atributos mezclan HTML y JavaScript y dependen de funciones globales; en proyectos reales se prefiere `addEventListener` (sección 4).

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón del café y después el del té:

```text
typeof window.pedir: function
Atributo del primer botón: pedir('Café')
Tipo de la propiedad onclick: function
Pedido: Café
Pedido: Té
```

Al abrir `02-evento-en-el-html-funcion-inexistente.html`, la consola muestra:

```text
Antes de hacer clic: acá nunca se declaró la función pedir
Uncaught ReferenceError: pedir is not defined (02-evento-en-el-html-funcion-inexistente.html:9)
Esta línea sí se ejecuta: un error en un manejador no corta el programa
```

- Un atributo `onclick="…"` contiene código que se ejecuta al ocurrir el evento.
- La función que llama debe ser global; si no existe, da `ReferenceError` al hacer clic.
