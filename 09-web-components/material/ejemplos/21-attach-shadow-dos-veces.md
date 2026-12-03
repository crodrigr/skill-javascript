# 📘 Ejemplo 21 — Una sola sombra por elemento

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un elemento tiene **a lo sumo una sombra**, y solo algunos elementos pueden tenerla. Intentarlo de nuevo, o en un elemento que no corresponde, da error.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t"></tarjeta-producto>
```

## 💻 Código

El archivo [`21-attach-shadow-dos-veces.html`](../recursos/ejemplos/21-attach-shadow-dos-veces.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
console.log('Sombra creada en el constructor: ' + (t.shadowRoot !== null));
console.log('Se puede usar attachShadow en un <div>, <p>, <section>, <article> o <span>, y en una etiqueta con guion.');
```

La segunda página, [`21-attach-shadow-dos-veces-repetido.html`](../recursos/ejemplos/21-attach-shadow-dos-veces-repetido.html) (attachShadow por segunda vez), tiene el mismo HTML y este código dentro de `<script>`:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
console.log('Sombra creada en el constructor: ' + (t.shadowRoot !== null));
t.attachShadow({ mode: 'open' });
console.log('Esta línea no se ejecuta');
```

La segunda página, [`21-attach-shadow-dos-veces-input.html`](../recursos/ejemplos/21-attach-shadow-dos-veces-input.html) (attachShadow en un elemento que no admite sombra), tiene el mismo HTML y este código dentro de `<script>`:

```js
const campo = document.createElement('input');
console.log('Antes de crear la sombra');
campo.attachShadow({ mode: 'open' });
console.log('Esta línea no se ejecuta');
```

## 🔍 Análisis paso a paso

1. **La primera sombra** se crea en el constructor: `shadowRoot` ya no es `null`.
2. **La segunda página** llama de nuevo a `attachShadow`: `NotSupportedError: Failed to execute 'attachShadow' on 'Element': Shadow root cannot be created on a host which already hosts a shadow tree.` (*no se puede crear una sombra en un anfitrión que ya tiene una*).
3. **La tercera página** lo intenta en un `<input>`: `NotSupportedError: Failed to execute 'attachShadow' on 'Element': This element does not support attachShadow` (*este elemento no admite `attachShadow`*), porque no todas las etiquetas admiten sombra.
4. **Quienes sí:** las etiquetas con guion (Custom Elements) y algunas como `<div>`, `<p>`, `<span>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<nav>`, `<main>`, `<aside>`, `<h1>` a `<h6>`, `<blockquote>`, `<body>`.
5. **Si hay que cambiar el contenido,** se modifica la sombra existente; no se crea otra.

## ✅ Resultado esperado

Al abrir `21-attach-shadow-dos-veces.html`, la consola muestra:

```text
Sombra creada en el constructor: true
Se puede usar attachShadow en un <div>, <p>, <section>, <article> o <span>, y en una etiqueta con guion.
```

Al abrir `21-attach-shadow-dos-veces-repetido.html`, la consola muestra:

```text
Sombra creada en el constructor: true
Uncaught NotSupportedError: Failed to execute 'attachShadow' on 'Element': Shadow root cannot be created on a host which already hosts a shadow tree. (21-attach-shadow-dos-veces-repetido.html:23)
```

Al abrir `21-attach-shadow-dos-veces-input.html`, la consola muestra:

```text
Antes de crear la sombra
Uncaught NotSupportedError: Failed to execute 'attachShadow' on 'Element': This element does not support attachShadow (21-attach-shadow-dos-veces-input.html:14)
```

- Un elemento tiene a lo sumo una sombra: un segundo `attachShadow` da `NotSupportedError`.
- No todas las etiquetas admiten sombra (por ejemplo, `<input>` no).
