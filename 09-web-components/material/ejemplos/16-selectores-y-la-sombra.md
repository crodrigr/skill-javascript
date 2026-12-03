# 📘 Ejemplo 16 — Los selectores no atraviesan la sombra

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Los selectores tampoco atraviesan la sombra: `document.querySelector` **no encuentra** lo que está adentro. Hay que pedirle al `shadowRoot`.

El HTML de partida, dentro del `<body>`:

```html
<p class="precio">Precio de la página</p>
<tarjeta-producto id="t"></tarjeta-producto>
```

## 💻 Código

El archivo [`16-selectores-y-la-sombra.html`](../recursos/ejemplos/16-selectores-y-la-sombra.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<p class="precio" id="interno">Precio de la sombra</p>';
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
console.log('document.querySelectorAll(".precio"): ' + document.querySelectorAll('.precio').length);
console.log('document.getElementById("interno"): ' + document.getElementById('interno'));
console.log('document.querySelector("tarjeta-producto .precio"): ' + document.querySelector('tarjeta-producto .precio'));
console.log('t.shadowRoot.querySelectorAll(".precio"): ' + t.shadowRoot.querySelectorAll('.precio').length);
console.log('t.shadowRoot.getElementById("interno"): ' + t.shadowRoot.getElementById('interno').textContent);
console.log('t.querySelector(".precio"): ' + t.querySelector('.precio'));
```

## 🔍 Análisis paso a paso

1. **`document.querySelectorAll('.precio')`** encuentra **solo** el párrafo de la página: el de la sombra queda fuera.
2. **`getElementById` y los selectores compuestos** (`tarjeta-producto .precio`) tampoco entran en la sombra.
3. **`t.querySelector`** (desde el anfitrión) tampoco: busca en los hijos del anfitrión, no en su sombra.
4. **`t.shadowRoot.querySelector(…)`** sí encuentra lo de adentro.
5. **Ventaja:** un `id` o una clase del componente no choca con los de la página (puede haber dos `id="interno"` sin problema).
6. **Costo:** el código de la página no puede «meterse» en el componente: hay que hacerlo por su **interfaz** (atributos, propiedades y eventos).

## ✅ Resultado esperado

Al abrir `16-selectores-y-la-sombra.html`, la consola muestra:

```text
document.querySelectorAll(".precio"): 1
document.getElementById("interno"): null
document.querySelector("tarjeta-producto .precio"): null
t.shadowRoot.querySelectorAll(".precio"): 1
t.shadowRoot.getElementById("interno"): Precio de la sombra
t.querySelector(".precio"): null
```

- Los selectores de `document` no encuentran los elementos de una sombra; `shadowRoot.querySelector` sí.
- La página se comunica con el componente por su interfaz, no por sus elementos internos.
