# 📘 Ejemplo 09 — Elementos que existen antes de registrar la clase (upgrade)

> 🎓 **Resultados de aprendizaje:** RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Una etiqueta con nombre válido que **ya está en la página** antes del registro es, por ahora, un elemento HTML **genérico**. Cuando se hace `customElements.define`, el navegador la **actualiza** (*upgrade*) y recién ahí se ejecutan sus *callbacks*.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="en-html" nombre="Café"></tarjeta-producto>
<div id="menu"></div>
```

## 💻 Código

El archivo [`09-upgrade-antes-del-registro.html`](../recursos/ejemplos/09-upgrade-antes-del-registro.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    console.log('  constructor (nombre: ' + this.getAttribute('nombre') + ')');
  }

  connectedCallback() {
    console.log('  connectedCallback (nombre: ' + this.getAttribute('nombre') + ')');
  }
}

const enHtml = document.getElementById('en-html');
const previo = document.createElement('tarjeta-producto');
previo.setAttribute('nombre', 'Té');
document.getElementById('menu').append(previo);

console.log('Antes de registrar:');
console.log('  en el HTML → :defined ' + enHtml.matches(':defined') + ', es TarjetaProducto: false');
console.log('  creado y agregado → :defined ' + previo.matches(':defined'));

console.log('Registrando...');
customElements.define('tarjeta-producto', TarjetaProducto);

console.log('Después de registrar:');
console.log('  en el HTML → :defined ' + enHtml.matches(':defined') + ', instancia de la clase: ' + (enHtml instanceof TarjetaProducto));
console.log('  creado y agregado → :defined ' + previo.matches(':defined') + ', instancia de la clase: ' + (previo instanceof TarjetaProducto));
```

## 🔍 Análisis paso a paso

1. **Antes de `define`:** las dos etiquetas son elementos genéricos (`:defined` falso): ni su clase ni sus *callbacks* existen.
2. **Al registrar,** el navegador **actualiza** las etiquetas que ya están en la página: para cada una ejecuta el `constructor` y después `connectedCallback`.
3. **Los atributos ya están disponibles** en el `constructor` de una etiqueta escrita en el HTML (así se observó en Chrome: por eso muestra el nombre), pero MDN recomienda **no** inspeccionarlos allí (Ejemplo 10).
4. **`:defined`** es una pseudoclase de CSS (y `matches`) que dice si el elemento ya se actualizó.
5. **Por qué importa:** el componente puede definirse **antes o después** de usar la etiqueta; el resultado es el mismo. Si no se define nunca, la etiqueta queda como un elemento genérico (sin error).
6. **`customElements.whenDefined(nombre)`** devuelve una promesa que se cumple cuando el nombre se registra (se menciona; las promesas son de la Clase 05).

## ✅ Resultado esperado

Al abrir `09-upgrade-antes-del-registro.html`, la consola muestra:

```text
Antes de registrar:
  en el HTML → :defined false, es TarjetaProducto: false
  creado y agregado → :defined false
Registrando...
  constructor (nombre: Café)
  connectedCallback (nombre: Café)
  constructor (nombre: Té)
  connectedCallback (nombre: Té)
Después de registrar:
  en el HTML → :defined true, instancia de la clase: true
  creado y agregado → :defined true, instancia de la clase: true
```

- Las etiquetas que ya estaban antes de `define` se actualizan (*upgrade*) al registrar la clase.
- El orden entre usar la etiqueta y registrarla no cambia el resultado final.
