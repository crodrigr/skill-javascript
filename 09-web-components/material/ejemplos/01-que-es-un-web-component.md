# 📘 Ejemplo 01 — Qué es un Web Component

> 🎓 **Resultados de aprendizaje:** RA-1
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un **Web Component** es una etiqueta HTML **propia** (como `<tarjeta-producto>`) que se arma con tres estándares del navegador: los **Custom Elements** (la etiqueta nueva), el **Shadow DOM** (un árbol interno aislado) y los **Templates** (moldes de HTML). Este ejemplo los usa a la vez, **solo para verlos de lejos**: el resto del módulo los explica uno por uno.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto>Café</tarjeta-producto>
```

## 💻 Código

El archivo [`01-que-es-un-web-component.html`](../recursos/ejemplos/01-que-es-un-web-component.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const plantilla = document.createElement('template');
plantilla.innerHTML = '<style>p { font-weight: bold; }</style><p><slot></slot></p>';

class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).append(plantilla.content.cloneNode(true));
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const tarjeta = document.querySelector('tarjeta-producto');
console.log('1. Custom Element registrado: ' + (customElements.get('tarjeta-producto') === TarjetaProducto));
console.log('2. Shadow DOM, modo: ' + tarjeta.shadowRoot.mode);
console.log('3. Hijos copiados de la plantilla: ' + tarjeta.shadowRoot.children.length);
console.log('4. El texto «Café» sigue en el HTML: ' + tarjeta.textContent);
```

## 🔍 Análisis paso a paso

1. **Custom Element:** la clase `TarjetaProducto` (que extiende `HTMLElement`) se **registra** con `customElements.define`; desde ese momento, `<tarjeta-producto>` es un componente.
2. **Shadow DOM:** `attachShadow({ mode: 'open' })` le da al componente un **árbol interno** aparte del de la página.
3. **Template:** la plantilla guarda el HTML y el estilo **una vez**; `cloneNode(true)` crea una copia para cada componente.
4. **El texto `Café` del HTML sigue en su lugar:** lo muestra el `<slot>` (un hueco de la plantilla).
5. **Cada tecnología se explica en una sesión:** Custom Elements (sesión 1), Shadow DOM (sesión 2) y Templates (sesión 3).
6. **Ventajas:** la etiqueta se reutiliza sin copiar y pegar, el estilo queda aislado y no hace falta ninguna biblioteca.

## ✅ Resultado esperado

Al abrir `01-que-es-un-web-component.html`, la consola muestra:

```text
1. Custom Element registrado: true
2. Shadow DOM, modo: open
3. Hijos copiados de la plantilla: 2
4. El texto «Café» sigue en el HTML: Café
```

- Un Web Component combina Custom Elements, Shadow DOM y Templates.
- Es una etiqueta propia, reutilizable y con estilo aislado, sin bibliotecas.
