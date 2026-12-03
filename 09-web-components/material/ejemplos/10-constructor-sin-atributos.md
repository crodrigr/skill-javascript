# 📘 Ejemplo 10 — El constructor no es el lugar para leer atributos

> 🎓 **Resultados de aprendizaje:** RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Lo que el constructor puede ver **depende de cómo se creó el elemento**. Con `createElement` los atributos y los hijos **todavía no existen**; por eso el trabajo con atributos y contenido se hace en `connectedCallback` (o en `attributeChangedCallback`).

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="en-html" nombre="Café"></tarjeta-producto>
<div id="menu"></div>
```

## 💻 Código

El archivo [`10-constructor-sin-atributos.html`](../recursos/ejemplos/10-constructor-sin-atributos.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    console.log('  constructor → nombre: ' + this.getAttribute('nombre') + ', hijos: ' + this.childNodes.length);
  }

  connectedCallback() {
    console.log('  connectedCallback → nombre: ' + this.getAttribute('nombre'));
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

console.log('Creada con createElement:');
const nueva = document.createElement('tarjeta-producto');
nueva.setAttribute('nombre', 'Té');
console.log('  (atributo escrito después del constructor)');
document.getElementById('menu').append(nueva);
```

## 🔍 Análisis paso a paso

1. **Etiqueta escrita en el HTML:** al actualizarse ya tiene su atributo y, en Chrome, el constructor lo ve (`Café`); pero MDN indica que el constructor **no debe** inspeccionar atributos ni hijos: no conviene apoyarse en eso.
2. **Creada con `createElement`:** el constructor ve `null`: el atributo se escribe **después** de crear el elemento (con `setAttribute`).
3. **Los hijos tampoco están** garantizados en el constructor.
4. **El constructor tampoco debe agregar atributos ni hijos:** con `document.createElement`, Chrome informa `NotSupportedError: Failed to execute 'createElement' on 'Document': The result must not have attributes` (o `… must not have children`) y deja un elemento común, sin actualizar. Solo con `new` funciona, pero es una mala costumbre.
5. **Regla práctica:** en el constructor, solo `super()`, valores iniciales y (en la sesión 2) la sombra; el contenido y la lectura de atributos van en `connectedCallback` y `attributeChangedCallback`.

## ✅ Resultado esperado

Al abrir `10-constructor-sin-atributos.html`, la consola muestra:

```text
  constructor → nombre: Café, hijos: 0
  connectedCallback → nombre: Café
Creada con createElement:
  constructor → nombre: null, hijos: 0
  (atributo escrito después del constructor)
  connectedCallback → nombre: Té
```

- El constructor no debe depender de atributos ni de hijos: según cómo se creó el elemento, todavía no están.
- Las lecturas de atributos y el armado del contenido van en `connectedCallback` y `attributeChangedCallback`.
