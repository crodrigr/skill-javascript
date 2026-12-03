# 📘 Ejemplo 17 — Seleccionar y modificar dentro de la sombra

> 🎓 **Resultados de aprendizaje:** RA-7
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Dentro de la sombra se trabaja con las mismas herramientas de la Clase 07: `querySelector`, `textContent`, `classList`, `append`… pero **desde el `shadowRoot`** (o desde un elemento de adentro).

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t"></tarjeta-producto>
```

## 💻 Código

El archivo [`17-seleccionar-y-modificar.html`](../recursos/ejemplos/17-seleccionar-y-modificar.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<h3 class="nombre"></h3><p class="precio"></p><button>Pedir</button>';
  }

  mostrar(nombre, precio) {
    const raiz = this.shadowRoot;
    raiz.querySelector('.nombre').textContent = nombre;
    raiz.querySelector('.precio').textContent = '$' + precio;
    raiz.querySelector('.precio').classList.toggle('barato', precio < 3);
    const boton = raiz.querySelector('button');
    boton.disabled = precio > 4;
    return raiz.querySelectorAll('[class]').length;
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
console.log('Elementos con clase: ' + t.mostrar('Café', 4.5));
console.log(t.shadowRoot.querySelector('.nombre').outerHTML);
console.log(t.shadowRoot.querySelector('.precio').outerHTML);
console.log('Botón desactivado: ' + t.shadowRoot.querySelector('button').disabled);
t.mostrar('Galleta', 1.8);
console.log(t.shadowRoot.querySelector('.precio').outerHTML);
console.log('Botón desactivado: ' + t.shadowRoot.querySelector('button').disabled);
const extra = document.createElement('small');
extra.textContent = 'Nuevo';
t.shadowRoot.append(extra);
console.log('Hijos de la sombra: ' + t.shadowRoot.children.length);
```

## 🔍 Análisis paso a paso

1. **`this.shadowRoot.querySelector('.nombre')`** busca **solo dentro** de la sombra.
2. **`textContent`, `classList` y `disabled`** funcionan igual que en la página.
3. **El método `mostrar`** es parte de la **interfaz** del componente: la página lo llama sin conocer su interior.
4. **`append`** agrega elementos nuevos a la sombra (Clase 07).
5. **`raiz.querySelectorAll('[class]')`** cuenta los elementos con atributo `class` dentro de la sombra (aquí `2`: el nombre y el precio).

## ✅ Resultado esperado

Al abrir `17-seleccionar-y-modificar.html`, la consola muestra:

```text
Elementos con clase: 2
<h3 class="nombre">Café</h3>
<p class="precio">$4.5</p>
Botón desactivado: true
<p class="precio barato">$1.8</p>
Botón desactivado: false
Hijos de la sombra: 4
```

- Dentro de la sombra se usa el mismo DOM de siempre, pero desde `shadowRoot`.
- Un método del componente es una forma segura de modificar su interior.
