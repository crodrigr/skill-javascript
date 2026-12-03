# 📘 Ejemplo 15 — El aislamiento de estilos

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

La página tiene la regla `p { color: red }`. Un componente **con sombra** y otro **sin sombra** tienen cada uno un `<p>`. ¿A cuál llega el CSS de la página? Y el CSS de la sombra, ¿sale?

El HTML de partida, dentro del `<body>`:

```html
<p id="fuera">Párrafo de la página</p>
<tarjeta-sombra id="con"></tarjeta-sombra>
<tarjeta-plana id="sin"></tarjeta-plana>
```

El CSS de la página, dentro de un `<style>` en el `<head>`:

```css
p { color: rgb(255, 0, 0); }
```

## 💻 Código

El archivo [`15-aislamiento-de-estilos.html`](../recursos/ejemplos/15-aislamiento-de-estilos.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaSombra extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>p { color: rgb(0, 128, 0); }</style><p id="dentro">Párrafo de la sombra</p>';
  }
}

class TarjetaPlana extends HTMLElement {
  connectedCallback() {
    const p = document.createElement('p');
    p.id = 'plano';
    p.textContent = 'Párrafo sin sombra';
    this.append(p);
  }
}

customElements.define('tarjeta-sombra', TarjetaSombra);
customElements.define('tarjeta-plana', TarjetaPlana);

function color(elemento) {
  return getComputedStyle(elemento).color;
}

console.log('Párrafo de la página: ' + color(document.getElementById('fuera')));
console.log('Párrafo SIN sombra: ' + color(document.getElementById('plano')));
console.log('Párrafo DENTRO de la sombra: ' + color(document.getElementById('con').shadowRoot.getElementById('dentro')));
```

## 🔍 Análisis paso a paso

1. **El CSS de la página llega al párrafo sin sombra** (rojo): está en el mismo árbol.
2. **No llega al de la sombra:** la regla `p { color: red }` **no entra**; el párrafo toma el verde de su propio `<style>`.
3. **El CSS de la sombra no sale:** el `p { color: green }` de adentro **no** cambió el párrafo de la página (sigue rojo).
4. **El aislamiento es en las dos direcciones,** y protege al componente de choques de nombres de clase y de selectores de la página.
5. **El color se mide con `getComputedStyle`** (Clase 07): es el estilo final aplicado.
6. **`innerHTML` con texto fijo** escrito por el autor del componente es seguro; con datos de otra persona se usa `textContent` (sesión 3).

## ✅ Resultado esperado

Al abrir `15-aislamiento-de-estilos.html`, la consola muestra:

```text
Párrafo de la página: rgb(255, 0, 0)
Párrafo SIN sombra: rgb(255, 0, 0)
Párrafo DENTRO de la sombra: rgb(0, 128, 0)
```

- El CSS de la página no entra en la sombra y el CSS de la sombra no sale.
- Sin sombra, el componente comparte los estilos con la página.
