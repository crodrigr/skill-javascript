# 📘 Ejemplo 14 — Qué es el Shadow DOM

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

El **Shadow DOM** (*DOM de sombra*) le da a un elemento un **árbol interno propio**, separado del árbol de la página. El elemento que lo contiene es el **anfitrión** (*host*); el árbol interno se llega por `shadowRoot`.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t"></tarjeta-producto>
```

## 💻 Código

El archivo [`14-que-es-el-shadow-dom.html`](../recursos/ejemplos/14-que-es-el-shadow-dom.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    const titulo = document.createElement('p');
    titulo.textContent = 'Café';
    this.shadowRoot.append(titulo);
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
console.log('Hijos del anfitrión (árbol de la página): ' + t.children.length);
console.log('Hijos de la sombra (árbol interno): ' + t.shadowRoot.children.length);
console.log('Texto del anfitrión: "' + t.textContent + '"');
console.log('Texto dentro de la sombra: "' + t.shadowRoot.firstElementChild.textContent + '"');
console.log('shadowRoot.host es el anfitrión: ' + (t.shadowRoot.host === t));
console.log('Modo: ' + t.shadowRoot.mode);
console.log('shadowRoot es un DocumentFragment: ' + (t.shadowRoot instanceof DocumentFragment));
```

## 🔍 Análisis paso a paso

1. **`this.attachShadow({ mode: 'open' })`** crea la sombra y la guarda en `this.shadowRoot`.
2. **Dos árboles:** el anfitrión (`<tarjeta-producto>`) **no tiene hijos** en el árbol de la página; el `<p>` vive en el árbol de la sombra.
3. **`textContent` del anfitrión está vacío:** el contenido de la sombra **no cuenta** como hijo del anfitrión.
4. **`shadowRoot.host`** vuelve al anfitrión; `mode` dice si es `open` o `closed` (Ejemplo 20).
5. **`shadowRoot` es un `DocumentFragment`:** tiene `append`, `querySelector`, `children`… como cualquier nodo contenedor (Clase 07).
6. **La página ve una sola etiqueta;** por dentro hay un árbol aparte con sus propios estilos y selectores.

## ✅ Resultado esperado

Al abrir `14-que-es-el-shadow-dom.html`, la consola muestra:

```text
Hijos del anfitrión (árbol de la página): 0
Hijos de la sombra (árbol interno): 1
Texto del anfitrión: ""
Texto dentro de la sombra: "Café"
shadowRoot.host es el anfitrión: true
Modo: open
shadowRoot es un DocumentFragment: true
```

- `attachShadow` crea un árbol interno aparte; se llega por `shadowRoot` y se vuelve con `host`.
- El contenido de la sombra no es hijo del anfitrión.
