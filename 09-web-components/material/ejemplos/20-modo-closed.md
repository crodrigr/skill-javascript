# 📘 Ejemplo 20 — El modo closed

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

`attachShadow` admite dos modos: **`open`** (la sombra se ve en `elemento.shadowRoot`) y **`closed`** (`shadowRoot` da `null`). Con `closed`, el componente **guarda su propia referencia**.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-abierta id="a"></tarjeta-abierta>
<tarjeta-cerrada id="c"></tarjeta-cerrada>
```

## 💻 Código

El archivo [`20-modo-closed.html`](../recursos/ejemplos/20-modo-closed.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaAbierta extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<p>Abierta</p>';
  }
}

class TarjetaCerrada extends HTMLElement {
  constructor() {
    super();
    this.sombra = this.attachShadow({ mode: 'closed' });
    this.sombra.innerHTML = '<p>Cerrada</p>';
  }

  texto() {
    return this.sombra.querySelector('p').textContent;
  }
}

customElements.define('tarjeta-abierta', TarjetaAbierta);
customElements.define('tarjeta-cerrada', TarjetaCerrada);

const a = document.getElementById('a');
const c = document.getElementById('c');
console.log('open → shadowRoot: ' + a.shadowRoot + ', modo: ' + a.shadowRoot.mode);
console.log('closed → shadowRoot: ' + c.shadowRoot);
console.log('closed → el componente usa su referencia: ' + c.texto());
console.log('closed → pero la referencia está a la vista: ' + (c.sombra.mode));
```

## 🔍 Análisis paso a paso

1. **`open`:** cualquiera puede llegar a la sombra con `elemento.shadowRoot` (útil para pruebas y herramientas).
2. **`closed`:** `shadowRoot` devuelve `null`; el componente usa la referencia que **guardó** (`this.sombra`).
3. **No es una medida de seguridad:** aquí la referencia quedó en una propiedad **pública** (`c.sombra`), y las herramientas de desarrollo y otras técnicas pueden llegar igual. Se recomienda `open`.
4. **Dónde importa:** `closed` solo evita el acceso casual; no protege datos secretos.
5. **Una regla práctica:** usar `open` salvo que haya un motivo claro.

## ✅ Resultado esperado

Al abrir `20-modo-closed.html`, la consola muestra:

```text
open → shadowRoot: [object ShadowRoot], modo: open
closed → shadowRoot: null
closed → el componente usa su referencia: Cerrada
closed → pero la referencia está a la vista: closed
```

- `open` expone `shadowRoot`; `closed` da `null` y el componente guarda su propia referencia.
- `closed` no es una medida de seguridad.
