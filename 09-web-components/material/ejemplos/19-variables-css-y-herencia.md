# 📘 Ejemplo 19 — Lo que sí atraviesa la sombra: variables CSS y herencia

> 🎓 **Resultados de aprendizaje:** RA-7
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

El aislamiento tiene dos «puertas» a propósito: las **variables CSS** (`--color-marca`) y las propiedades que se **heredan** (`color`, `font-size`…). Así la página puede **personalizar** un componente sin romper su aislamiento.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t"></tarjeta-producto>
```

El CSS de la página, dentro de un `<style>` en el `<head>`:

```css
:root { --color-marca: rgb(180, 83, 9); }
body { color: rgb(0, 0, 128); font-size: 20px; }
```

## 💻 Código

El archivo [`19-variables-css-y-herencia.html`](../recursos/ejemplos/19-variables-css-y-herencia.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>.marca { color: var(--color-marca); } .borde { border: 2px solid var(--color-borde, rgb(0, 0, 0)); }</style><p class="marca" id="marca">Con variable</p><p id="heredado">Sin estilo propio</p><p class="borde" id="borde">Con respaldo</p>';
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const raiz = document.getElementById('t').shadowRoot;
console.log('Variable --color-marca: ' + getComputedStyle(raiz.getElementById('marca')).color);
console.log('Color heredado de body: ' + getComputedStyle(raiz.getElementById('heredado')).color);
console.log('Tamaño heredado: ' + getComputedStyle(raiz.getElementById('heredado')).fontSize);
console.log('Variable sin definir (respaldo): ' + getComputedStyle(raiz.getElementById('borde')).borderTopColor);
```

## 🔍 Análisis paso a paso

1. **`var(--color-marca)`** lee una variable definida **en la página** (`:root`): atraviesa la sombra.
2. **El párrafo sin estilo propio** toma `color` y `font-size` de `body`: son propiedades que **se heredan** y la herencia cruza la sombra.
3. **`var(--color-borde, rgb(0, 0, 0))`** usa un **valor de respaldo** si la variable no existe: así el componente funciona solo y se puede personalizar.
4. **Es la forma recomendada** de dejar a la página cambiar colores y tamaños de un componente: documentar sus variables (`--color-marca`).
5. **Lo que no atraviesa:** las reglas con selectores (`p { … }`, `.clase { … }`) de la página.
6. **También existen `::part()` y `::slotted()`** para casos avanzados; los veremos más adelante.

## ✅ Resultado esperado

Al abrir `19-variables-css-y-herencia.html`, la consola muestra:

```text
Variable --color-marca: rgb(180, 83, 9)
Color heredado de body: rgb(0, 0, 128)
Tamaño heredado: 20px
Variable sin definir (respaldo): rgb(0, 0, 0)
```

- Las variables CSS y las propiedades heredadas atraviesan la sombra; las reglas con selectores no.
- Las variables con valor de respaldo hacen al componente personalizable.
