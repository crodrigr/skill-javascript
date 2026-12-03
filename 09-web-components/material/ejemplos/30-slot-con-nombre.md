# 📘 Ejemplo 30 — Slots con nombre

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Con varios huecos, cada uno lleva un **`name`**, y el hijo elige el suyo con el atributo **`slot="nombre"`**. Lo que no elige ninguno va al **slot sin nombre** (el por defecto).

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t">
  <span slot="nombre">Café</span>
  <b slot="precio">$4.5</b>
  <em>Recién molido</em>
</tarjeta-producto>
```

## 💻 Código

El archivo [`30-slot-con-nombre.html`](../recursos/ejemplos/30-slot-con-nombre.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<h3><slot name="nombre">Sin nombre</slot></h3><p><slot name="precio">Sin precio</slot></p><div><slot></slot></div>';
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
const raiz = t.shadowRoot;
function asignados(ranura) {
  const textos = [];
  for (const nodo of ranura.assignedElements()) {
    textos.push(nodo.textContent);
  }
  return textos.join(',');
}

console.log('slot "nombre": ' + asignados(raiz.querySelector('slot[name="nombre"]')));
console.log('slot "precio": ' + asignados(raiz.querySelector('slot[name="precio"]')));
console.log('slot por defecto: ' + asignados(raiz.querySelector('slot:not([name])')));
const em = t.querySelector('em');
console.log('El <em> va al slot: ' + (em.assignedSlot === raiz.querySelector('slot:not([name])')) + ' (slot name: "' + em.assignedSlot.name + '")');
console.log('Atributo slot del <span>: ' + t.querySelector('span').slot);
console.log('Hijos en el HTML: ' + t.children.length);
```

## 🔍 Análisis paso a paso

1. **`<slot name="nombre">`** recibe los hijos con `slot="nombre"`; `<slot name="precio">`, los de `slot="precio"`.
2. **El `<em>` no declara `slot`:** va al `<slot>` **sin nombre** (por defecto).
3. **`assignedElements()`** lista los **elementos** que cada ranura recibe (`assignedNodes()` incluye también los nodos de texto, como los saltos de línea); `elemento.assignedSlot` hace el camino inverso.
4. **Los textos de reserva** (`Sin nombre`, `Sin precio`) aparecerían si la página no aportara ese hijo.
5. **La página usa HTML normal:** quien usa el componente solo necesita saber los nombres de los huecos (la **interfaz** del componente).
6. **`slotchange`** (aviso de cambios en la ranura) y `::slotted()` se ven más adelante.

## ✅ Resultado esperado

Al abrir `30-slot-con-nombre.html`, la consola muestra:

```text
slot "nombre": Café
slot "precio": $4.5
slot por defecto: Recién molido
El <em> va al slot: true (slot name: "")
Atributo slot del <span>: nombre
Hijos en el HTML: 3
```

- `<slot name="x">` recibe los hijos con `slot="x"`; los demás van al slot sin nombre.
- `assignedElements()` y `assignedSlot` muestran qué va adónde.
