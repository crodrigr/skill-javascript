# 📘 Ejemplo 18 — :host y :host([atributo])

> 🎓 **Resultados de aprendizaje:** RA-7
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Desde **dentro** de la sombra, el selector **`:host`** da estilo al **anfitrión** (la etiqueta misma); `:host([destacado])` lo hace solo cuando el anfitrión tiene ese atributo. Así el componente se estiliza desde adentro.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t"></tarjeta-producto>
```

## 💻 Código

El archivo [`18-host-y-host-atributo.html`](../recursos/ejemplos/18-host-y-host-atributo.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>:host { display: block; border: 2px solid rgb(0, 0, 255); } :host([destacado]) { border-color: rgb(255, 0, 0); }</style><p>Café</p>';
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
function borde() {
  const estilo = getComputedStyle(t);
  return estilo.display + ', borde ' + estilo.borderTopColor;
}

console.log('Normal → ' + borde());
t.setAttribute('destacado', '');
console.log('Con destacado → ' + borde());
t.removeAttribute('destacado');
console.log('Sin destacado → ' + borde());
```

## 🔍 Análisis paso a paso

1. **`:host { … }`** da estilo al anfitrión: aquí lo hace de bloque (`display: block`) y le pone un borde azul.
2. **Por defecto** una etiqueta personalizada es **`display: inline`**: conviene darle un `display` con `:host`.
3. **`:host([destacado])`** se activa cuando el anfitrión tiene el atributo `destacado`: el borde pasa a rojo.
4. **Quitar el atributo** devuelve el borde azul: el CSS reacciona solo, sin código JavaScript.
5. **La página puede ganarle a `:host`:** una regla de la página sobre `tarjeta-producto` tiene **más prioridad** que `:host` (por eso `:host` define valores por defecto del componente).

## ✅ Resultado esperado

Al abrir `18-host-y-host-atributo.html`, la consola muestra:

```text
Normal → block, borde rgb(0, 0, 255)
Con destacado → block, borde rgb(255, 0, 0)
Sin destacado → block, borde rgb(0, 0, 255)
```

- :host da estilo al anfitrión y :host([atributo]) lo hace según sus atributos.
- Conviene fijar el `display` del componente con `:host`.
