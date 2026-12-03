# 📘 Ejemplo 25 — Aviso de Aroma: integrador de la sesión 2

> 🎓 **Resultados de aprendizaje:** RA-6, RA-7, RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Cierre de la sesión 2: **`<aviso-aroma>`**, un componente con **sombra**, **estilos propios** (`:host`, `:host([tipo="error"])` y una variable CSS con respaldo) y un botón que **emite un evento propio** que sale de la sombra para que la página decida qué hacer.

El HTML de partida, dentro del `<body>`:

```html
<aviso-aroma id="a1" texto="Pedido agregado"></aviso-aroma>
<aviso-aroma id="a2" tipo="error" texto="Sin stock de galletas"></aviso-aroma>
```

El CSS de la página, dentro de un `<style>` en el `<head>`:

```css
:root { --color-aviso: rgb(21, 128, 61); }
p { color: rgb(255, 0, 0); }
```

## 💻 Código

El archivo [`25-aviso-aroma.html`](../recursos/ejemplos/25-aviso-aroma.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class AvisoAroma extends HTMLElement {
  static get observedAttributes() {
    return ['texto'];
  }

  constructor() {
    super();
    const raiz = this.attachShadow({ mode: 'open' });
    raiz.innerHTML = '<style>:host { display: block; padding: 4px 8px; border: 2px solid var(--color-aviso, rgb(30, 64, 175)); } :host([tipo="error"]) { border-color: rgb(185, 28, 28); } p { margin: 0; }</style><p></p><button>Cerrar</button>';
    raiz.querySelector('button').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('aviso-cerrado', { detail: { texto: this.getAttribute('texto') }, bubbles: true, composed: true }));
    });
  }

  attributeChangedCallback(nombre, anterior, nuevo) {
    this.shadowRoot.querySelector('p').textContent = nuevo;
  }
}

customElements.define('aviso-aroma', AvisoAroma);

function estilo(id) {
  const aviso = document.getElementById(id);
  return getComputedStyle(aviso).borderTopColor + ' | texto: ' + getComputedStyle(aviso.shadowRoot.querySelector('p')).color;
}

console.log('a1 → borde ' + estilo('a1'));
console.log('a2 → borde ' + estilo('a2'));

document.addEventListener('aviso-cerrado', (e) => {
  console.log('Cerrado: "' + e.detail.texto + '" (target: ' + e.target.id + ')');
  e.target.remove();
});
```

## 🔍 Análisis paso a paso

1. **La sombra** aísla el aviso: el `p { color: red }` de la página **no** lo afecta (el texto interno sigue negro, el color por defecto).
2. **`:host` y `:host([tipo="error"])`** dan el borde: verde por la variable `--color-aviso` de la página (`a1`) y rojo para el tipo `error` (`a2`).
3. **`var(--color-aviso, …)` con respaldo** permite personalizar el componente desde la página sin romper su aislamiento.
4. **El botón «Cerrar»** emite `aviso-cerrado` desde el anfitrión con `bubbles` y `composed` y `detail`: la página lo escucha en `document`.
5. **`e.target`** es el aviso (el anfitrión); la página decide quitarlo con `remove()`: el componente avisa, la página decide.
6. **`attributeChangedCallback`** mantiene el texto al cambiar el atributo `texto`.

## ✅ Resultado esperado

Las acciones de esta página se hicieron **por código** (en una página real las provocaría la persona). La consola muestra: un clic en «Cerrar» del segundo aviso y un cambio de texto del primero:

```text
a1 → borde rgb(21, 128, 61) | texto: rgb(0, 0, 0)
a2 → borde rgb(185, 28, 28) | texto: rgb(0, 0, 0)
Cerrado: "Sin stock de galletas" (target: a2)
Avisos que quedan: 1
Texto interno de a1: Pedido listo
```

- Un componente con sombra combina estilos propios, `:host`, variables CSS y un evento público.
- El componente avisa; la página decide qué hacer.
