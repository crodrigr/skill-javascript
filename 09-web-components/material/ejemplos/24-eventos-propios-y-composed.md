# 📘 Ejemplo 24 — Eventos propios: bubbles y composed

> 🎓 **Resultados de aprendizaje:** RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un evento propio emitido **dentro** de la sombra necesita **dos** opciones para llegar a la página: `bubbles: true` (para subir) y `composed: true` (para **cruzar el borde** de la sombra). Veamos las cuatro combinaciones.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t"></tarjeta-producto>
```

## 💻 Código

El archivo [`24-eventos-propios-y-composed.html`](../recursos/ejemplos/24-eventos-propios-y-composed.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<button id="pedir">Pedir</button>';
  }

  emitir(tipo, opciones) {
    this.shadowRoot.getElementById('pedir').dispatchEvent(new CustomEvent(tipo, opciones));
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
const variantes = ['solo-bubbles', 'bubbles-y-composed', 'solo-composed', 'ninguna'];
for (const tipo of variantes) {
  t.shadowRoot.addEventListener(tipo, () => console.log('  ' + tipo + ' → lo recibe la raíz de la sombra'));
  t.addEventListener(tipo, () => console.log('  ' + tipo + ' → lo recibe el anfitrión'));
  document.addEventListener(tipo, () => console.log('  ' + tipo + ' → lo recibe document'));
}

console.log('1. bubbles: true');
t.emitir('solo-bubbles', { bubbles: true });
console.log('2. bubbles: true, composed: true');
t.emitir('bubbles-y-composed', { bubbles: true, composed: true });
console.log('3. composed: true');
t.emitir('solo-composed', { composed: true });
console.log('4. sin opciones');
t.emitir('ninguna', {});
```

## 🔍 Análisis paso a paso

1. **`bubbles: true` solo:** el evento sube dentro de la sombra y llega a su raíz, pero **no sale** de ella (ni llega al anfitrión).
2. **`bubbles: true` y `composed: true`:** cruza el borde y sigue subiendo: lo reciben la raíz, el anfitrión y `document`. Es la combinación para un evento «público» del componente.
3. **`composed: true` solo:** el evento sale de la sombra, pero **no sube**: solo lo recibe el anfitrión (que, visto desde afuera, es el destino); `document` no.
4. **Sin opciones:** el evento se queda en el elemento que lo emitió; ni siquiera la raíz lo recibe.
5. **Resumen:** `bubbles` decide si el evento **sube**; `composed`, si **cruza** la sombra. Para avisar a la página, casi siempre `bubbles: true, composed: true`.
6. **Buena práctica:** emitir el evento desde el **anfitrión** (`this.dispatchEvent`) con `composed: true` si hace falta que lo oigan los ancestros.

## ✅ Resultado esperado

Al abrir `24-eventos-propios-y-composed.html`, la consola muestra:

```text
1. bubbles: true
  solo-bubbles → lo recibe la raíz de la sombra
2. bubbles: true, composed: true
  bubbles-y-composed → lo recibe la raíz de la sombra
  bubbles-y-composed → lo recibe el anfitrión
  bubbles-y-composed → lo recibe document
3. composed: true
  solo-composed → lo recibe el anfitrión
4. sin opciones
```

- `bubbles` decide si el evento sube; `composed`, si cruza la sombra.
- Un evento público de un componente suele llevar `bubbles: true` y `composed: true`.
