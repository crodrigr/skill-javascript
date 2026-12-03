# 📘 Ejemplo 08 — El ciclo de vida: constructor, connected y disconnected

> 🎓 **Resultados de aprendizaje:** RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

El navegador llama a ciertas funciones del componente **en momentos fijos**: son los *callbacks* del **ciclo de vida**. Los principales: `constructor` (se crea), `connectedCallback` (entra en la página) y `disconnectedCallback` (sale de la página).

El HTML de partida, dentro del `<body>`:

```html
<div id="menu"></div>
```

## 💻 Código

El archivo [`08-ciclo-de-vida-orden.html`](../recursos/ejemplos/08-ciclo-de-vida-orden.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class AvisoAroma extends HTMLElement {
  constructor() {
    super();
    console.log('constructor → conectado: ' + this.isConnected);
  }

  connectedCallback() {
    console.log('connectedCallback → conectado: ' + this.isConnected);
  }

  disconnectedCallback() {
    console.log('disconnectedCallback → conectado: ' + this.isConnected);
  }
}

customElements.define('aviso-aroma', AvisoAroma);

const menu = document.getElementById('menu');
console.log('1. Crear el elemento');
const aviso = document.createElement('aviso-aroma');
console.log('2. Agregarlo a la página');
menu.append(aviso);
console.log('3. Quitarlo de la página');
aviso.remove();
console.log('4. Volver a agregarlo');
menu.append(aviso);
console.log('5. Quitarlo otra vez');
aviso.remove();
```

## 🔍 Análisis paso a paso

1. **`constructor`:** se ejecuta **al crear** el elemento. Todavía **no está en la página** (`isConnected` es `false`).
2. **`connectedCallback`:** se ejecuta **cada vez que el elemento entra** en la página; ahí se arma su contenido.
3. **`disconnectedCallback`:** se ejecuta **cada vez que sale**; ahí se limpia lo que haya quedado (por ejemplo, oyentes en `document`).
4. **Las funciones se pueden repetir:** el mismo elemento, quitado y vuelto a agregar, pasa por `connectedCallback` y `disconnectedCallback` varias veces, pero por el `constructor` **una sola vez**.
5. **Consecuencia práctica:** en `connectedCallback` hay que evitar **duplicar** el contenido o los oyentes si el elemento se reconecta.
6. **`attributeChangedCallback`** (cuando cambia un atributo vigilado) se ve en el Ejemplo 11; `adoptedCallback` (cuando el elemento pasa a otro documento) solo se menciona.

## ✅ Resultado esperado

Al abrir `08-ciclo-de-vida-orden.html`, la consola muestra:

```text
1. Crear el elemento
constructor → conectado: false
2. Agregarlo a la página
connectedCallback → conectado: true
3. Quitarlo de la página
disconnectedCallback → conectado: false
4. Volver a agregarlo
connectedCallback → conectado: true
5. Quitarlo otra vez
disconnectedCallback → conectado: false
```

- El `constructor` se ejecuta una vez; `connectedCallback` y `disconnectedCallback`, cada vez que el elemento entra o sale de la página.
- En `connectedCallback` hay que evitar duplicar el contenido.
