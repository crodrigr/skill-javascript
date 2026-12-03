# 📘 Ejemplo 23 — Retargeting y composedPath()

> 🎓 **Resultados de aprendizaje:** RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Quien escucha **desde afuera** un clic ocurrido **dentro** de la sombra **no ve el botón**: el navegador le muestra el **anfitrión** en `event.target` (*retargeting*, «reapuntado»). El camino completo se pide con `composedPath()`.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-abierta id="a"></tarjeta-abierta>
<tarjeta-cerrada id="c"></tarjeta-cerrada>
```

## 💻 Código

El archivo [`23-retargeting-y-composed-path.html`](../recursos/ejemplos/23-retargeting-y-composed-path.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaAbierta extends HTMLElement {
  constructor() {
    super();
    const raiz = this.attachShadow({ mode: 'open' });
    raiz.innerHTML = '<button id="pedir">Pedir</button>';
    raiz.addEventListener('click', (e) => console.log('  dentro → target: ' + e.target.id));
  }
}

class TarjetaCerrada extends HTMLElement {
  constructor() {
    super();
    this.raiz = this.attachShadow({ mode: 'closed' });
    this.raiz.innerHTML = '<button id="pedir">Pedir</button>';
  }

  pulsar() {
    this.raiz.getElementById('pedir').click();
  }
}

customElements.define('tarjeta-abierta', TarjetaAbierta);
customElements.define('tarjeta-cerrada', TarjetaCerrada);

document.addEventListener('click', (e) => {
  const nombres = [];
  for (const nodo of e.composedPath()) {
    nombres.push(nodo === window ? 'window' : nodo.nodeName.toLowerCase());
  }
  console.log('  fuera → target: ' + e.target.localName + ' #' + e.target.id);
  console.log('  fuera → composedPath: ' + nombres.join(' > '));
});
```

## 🔍 Análisis paso a paso

1. **Dentro de la sombra** el oyente ve el elemento real: `target` es el botón (`pedir`).
2. **Fuera de la sombra** el oyente de `document` ve como `target` al **anfitrión** (`tarjeta-abierta`) y no al botón: es el *retargeting*. Así el exterior no depende de la estructura interna.
3. **`composedPath()`** devuelve el **camino completo** del evento, del elemento más profundo hasta `window`: con la sombra **abierta** incluye el botón, la raíz de la sombra (`#document-fragment`) y el anfitrión.
4. **Con la sombra cerrada** el camino visto desde afuera **empieza en el anfitrión**: el botón y la raíz no aparecen.
5. **Los eventos del navegador como `click` ya son `composed`:** por eso cruzan la sombra sin hacer nada (los eventos propios necesitan `composed: true`, Ejemplo 24).
6. **`composedPath()` es un arreglo** (de nodos y de `window`); se recorre con `for…of`.

## ✅ Resultado esperado

Las acciones de esta página se hicieron **por código** (en una página real las provocaría la persona). La consola muestra:

```text
Clic en el botón de la sombra abierta:
  dentro → target: pedir
  fuera → target: tarjeta-abierta #a
  fuera → composedPath: button > #document-fragment > tarjeta-abierta > body > html > #document > window
Clic en el botón de la sombra cerrada:
  fuera → target: tarjeta-cerrada #c
  fuera → composedPath: tarjeta-cerrada > body > html > #document > window
```

- Quien escucha desde afuera ve al anfitrión como `target` (*retargeting*); `composedPath()` da el camino completo.
- Con la sombra cerrada, el camino visto desde afuera no incluye lo interno.
