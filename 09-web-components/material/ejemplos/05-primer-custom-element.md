# 📘 Ejemplo 05 — Mi primer Custom Element

> 🎓 **Resultados de aprendizaje:** RA-3
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un **Custom Element** es una clase que extiende `HTMLElement` y se **registra** con `customElements.define(nombre, clase)`. Desde ese momento la etiqueta se puede usar en el HTML **tantas veces como se quiera**.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto nombre="Café" precio="4.5"></tarjeta-producto>
<tarjeta-producto nombre="Té" precio="3.2"></tarjeta-producto>
```

## 💻 Código

El archivo [`05-primer-custom-element.html`](../recursos/ejemplos/05-primer-custom-element.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  connectedCallback() {
    this.textContent = this.getAttribute('nombre') + ' — $' + this.getAttribute('precio');
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const tarjetas = document.querySelectorAll('tarjeta-producto');
console.log('Tarjetas en la página: ' + tarjetas.length);
console.log('Primera: ' + tarjetas[0].textContent);
console.log('Segunda: ' + tarjetas[1].textContent);
console.log('Es un HTMLElement: ' + (tarjetas[0] instanceof HTMLElement));
console.log('Es una TarjetaProducto: ' + (tarjetas[0] instanceof TarjetaProducto));
```

## 🔍 Análisis paso a paso

1. **`class TarjetaProducto extends HTMLElement`:** la clase del componente; hereda todo lo de un elemento HTML.
2. **`customElements.define('tarjeta-producto', TarjetaProducto)`** asocia la **etiqueta** con la **clase**.
3. **`connectedCallback`** se ejecuta cuando el elemento entra en la página; ahí escribe su texto con los **atributos** `nombre` y `precio` (Ejemplo 8 y siguientes).
4. **Una clase, muchos elementos:** las dos etiquetas del HTML son dos objetos de la misma clase.
5. **`instanceof`** confirma que cada etiqueta es un `HTMLElement` y una `TarjetaProducto`.
6. **Se define al final del `<body>`,** después de las etiquetas: el navegador **actualiza** las que ya estaban (*upgrade*, Ejemplo 9).

## ✅ Resultado esperado

Al abrir `05-primer-custom-element.html`, la consola muestra:

```text
Tarjetas en la página: 2
Primera: Café — $4.5
Segunda: Té — $3.2
Es un HTMLElement: true
Es una TarjetaProducto: true
```

- `customElements.define(nombre, clase)` convierte una etiqueta en un componente.
- Una clase sirve para todas las etiquetas con ese nombre.
