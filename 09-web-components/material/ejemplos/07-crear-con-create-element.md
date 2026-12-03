# 📘 Ejemplo 07 — Crear un componente desde JavaScript

> 🎓 **Resultados de aprendizaje:** RA-3
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un componente no solo se escribe en el HTML: se puede **crear por código** con `document.createElement('etiqueta')` o con `new Clase()`, y agregarlo a la página como cualquier elemento (Clase 07).

El HTML de partida, dentro del `<body>`:

```html
<div id="menu"></div>
```

## 💻 Código

El archivo [`07-crear-con-create-element.html`](../recursos/ejemplos/07-crear-con-create-element.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  connectedCallback() {
    this.textContent = this.getAttribute('nombre');
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const menu = document.getElementById('menu');

const a = document.createElement('tarjeta-producto');
a.setAttribute('nombre', 'Café');
console.log('a antes de agregar → conectado: ' + a.isConnected + ', texto: "' + a.textContent + '"');
menu.append(a);
console.log('a después de agregar → conectado: ' + a.isConnected + ', texto: "' + a.textContent + '"');

const b = new TarjetaProducto();
b.setAttribute('nombre', 'Té');
menu.append(b);
console.log('b (con new) → ' + b.outerHTML);
console.log('Tarjetas en el menú: ' + menu.children.length);
```

## 🔍 Análisis paso a paso

1. **`document.createElement('tarjeta-producto')`** crea una instancia de la clase registrada (si el nombre ya está registrado).
2. **Antes de agregarla** el elemento **no está conectado** (`isConnected` es `false`) y su texto está vacío: `connectedCallback` todavía no se ejecutó.
3. **`menu.append(a)`** la conecta: se ejecuta `connectedCallback` y aparece el texto.
4. **`new TarjetaProducto()`** es equivalente (funciona porque la clase ya está registrada); si no estuviera registrada, daría `TypeError: Illegal constructor`.
5. **Los atributos se escriben con `setAttribute`** antes o después de agregar el elemento.

## ✅ Resultado esperado

Al abrir `07-crear-con-create-element.html`, la consola muestra:

```text
a antes de agregar → conectado: false, texto: ""
a después de agregar → conectado: true, texto: "Café"
b (con new) → <tarjeta-producto nombre="Té">Té</tarjeta-producto>
Tarjetas en el menú: 2
```

- Un componente se crea con `createElement` o con `new` y se agrega como cualquier elemento.
- Hasta que se conecta a la página no se ejecuta `connectedCallback`.
