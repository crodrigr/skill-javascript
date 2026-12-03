# 📘 Ejemplo 22 — Eventos dentro de la sombra

> 🎓 **Resultados de aprendizaje:** RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Dentro de la sombra los eventos funcionan **como siempre** (Clase 08): se escuchan en el elemento o en la raíz, y la delegación con `closest` sigue valiendo.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t"></tarjeta-producto>
```

## 💻 Código

El archivo [`22-eventos-dentro-de-la-sombra.html`](../recursos/ejemplos/22-eventos-dentro-de-la-sombra.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    const raiz = this.attachShadow({ mode: 'open' });
    raiz.innerHTML = '<div id="caja"><button id="pedir">Pedir</button><button id="quitar">Quitar</button></div>';
    raiz.getElementById('pedir').addEventListener('click', () => console.log('Manejador del botón Pedir'));
    raiz.addEventListener('click', (e) => {
      const boton = e.target.closest('button');
      console.log('Manejador de la raíz → botón: ' + boton.id + ', currentTarget es la raíz: ' + (e.currentTarget === raiz));
    });
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);
```

## 🔍 Análisis paso a paso

1. **Oyente en el botón:** funciona igual que fuera de la sombra.
2. **Oyente en la raíz** (`raiz.addEventListener`): recibe los clics de todo lo que hay dentro (burbujeo, Clase 08).
3. **`e.target`** dentro de la sombra es el elemento **real** donde se hizo clic; con `closest` se llega al botón.
4. **Orden:** primero el manejador del botón (destino) y después el de la raíz (burbujeo).
5. **Lo nuevo viene ahora:** qué ve **alguien de afuera** que escucha el mismo clic (Ejemplo 23).

## ✅ Resultado esperado

Las acciones de esta página se hicieron **por código** (en una página real las provocaría la persona). La consola muestra: un clic en «Pedir» y otro en «Quitar»:

```text
Manejador del botón Pedir
Manejador de la raíz → botón: pedir, currentTarget es la raíz: true
Manejador de la raíz → botón: quitar, currentTarget es la raíz: true
```

- Dentro de la sombra los eventos funcionan como en la Clase 08, incluida la delegación.
- Una raíz de sombra puede tener oyentes como cualquier elemento.
