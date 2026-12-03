# 📝 Quiz 01 — Web Components, Shadow DOM y Templates

24 ítems: los **8 primeros** son de la **sesión 1** (Web Components y Custom Elements), los **8 siguientes**, de la **sesión 2** (Shadow DOM) y los **8 últimos**, de la **sesión 3** (Templates y renderización). Sin respuestas (ver `material/soluciones/soluciones-quiz.md` para la clave, material exclusivamente docente). En los ítems con código, el HTML (y el CSS, si hace falta) aparece primero.

---

**1. [selección múltiple]** 🔘
¿Qué tres estándares del navegador forman los Web Components?

A. Eventos, `localStorage` y `canvas`.
B. Custom Elements, Shadow DOM y Templates.
C. Clases, `Map` y `Set`.
D. Promesas, módulos y `fetch`.

*RA: RA-1* · *Sesión: 1*

---

**2. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```js
class B extends HTMLElement {}
customElements.define('b-uno', B);
console.log((customElements.get('b-uno') === B) + ' ' + customElements.get('b'));
```

A. `false undefined`
B. `true null`
C. `undefined true`
D. `true undefined`

*RA: RA-3* · *Sesión: 1*

---

**3. [selección múltiple]** 🔘
¿Cuál de estos nombres es válido para un Custom Element?

A. `tarjeta-producto`
B. `Tarjeta-Producto`
C. `tarjeta_producto`
D. `tarjeta`

*RA: RA-3* · *Sesión: 1*

---

**4. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<div id="m"></div>
```

```js
class A extends HTMLElement {
  constructor() { super(); console.log('c'); }
  connectedCallback() { console.log('conn'); }
  disconnectedCallback() { console.log('disc'); }
}
customElements.define('x-a', A);
const m = document.getElementById('m');
const e = document.createElement('x-a');
m.append(e);
e.remove();
m.append(e);
```

A. `conn c disc conn`
B. `c conn disc c conn`
C. `c conn disc conn`
D. `c conn conn disc`

*RA: RA-4* · *Sesión: 1*

---

**5. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-b id="e" nombre="Café"></x-b>
```

```js
const e = document.getElementById('e');
const antes = e.matches(':defined');
customElements.define('x-b', class extends HTMLElement {});
console.log(antes + ' ' + e.matches(':defined'));
```

A. `true true`
B. `false true`
C. `true false`
D. `false false`

*RA: RA-4* · *Sesión: 1*

---

**6. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-c id="e" a="1"></x-c>
```

```js
class C extends HTMLElement {
  static get observedAttributes() { return ['a']; }
  attributeChangedCallback(n, v, nv) { console.log(n + '=' + nv); }
}
customElements.define('x-c', C);
const e = document.getElementById('e');
e.setAttribute('a', '2');
e.setAttribute('b', '3');
```

A. `a=2`
B. `a=1 a=2 b=3`
C. `a=2 b=3`
D. `a=1 a=2`

*RA: RA-4* · *Sesión: 1*

---

**7. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<div id="d"></div>
```

```js
const d = document.getElementById('d');
d.setAttribute('n', 5);
console.log(typeof d.getAttribute('n') + ' ' + d.getAttribute('n'));
```

A. `string 5`
B. `number NaN`
C. `string "5"`
D. `number 5`

*RA: RA-5* · *Sesión: 1*

---

**8. [selección múltiple]** 🔘
Una clase hija usa `this` en su constructor **antes** de llamar a `super()`. ¿Qué ocurre?

A. Funciona igual: `super()` es opcional.
B. Da `SyntaxError` al cargar la página.
C. Da `ReferenceError`: hay que llamar a `super()` antes de usar `this`.
D. `this` vale `undefined` pero no hay error.

*RA: RA-2* · *Sesión: 1*

---

**9. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<p id="f">x</p>
<x-d id="d"></x-d>
```

```css
p { color: rgb(255, 0, 0); }
```

```js
class X extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<p id="i">y</p>';
  }
}
customElements.define('x-d', X);
const d = document.getElementById('d');
console.log(getComputedStyle(document.getElementById('f')).color + ' ' + getComputedStyle(d.shadowRoot.getElementById('i')).color);
```

A. `rgb(0, 0, 0) rgb(0, 0, 0)`
B. `rgb(255, 0, 0) rgb(255, 0, 0)`
C. `rgb(0, 0, 0) rgb(255, 0, 0)`
D. `rgb(255, 0, 0) rgb(0, 0, 0)`

*RA: RA-6* · *Sesión: 2*

---

**10. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-d id="d"></x-d>
```

```js
class X extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<p id="i">y</p>';
  }
}
customElements.define('x-d', X);
const d = document.getElementById('d');
console.log(document.querySelector('#i') + ' ' + d.shadowRoot.querySelector('#i').localName);
```

A. `p p`
B. `null p`
C. `null null`
D. `p null`

*RA: RA-6* · *Sesión: 2*

---

**11. [selección múltiple]** 🔘
¿Para qué sirve el selector `:host([destacado])` dentro del `<style>` de una sombra?

A. Para ocultar el contenido de la sombra.
B. Para seleccionar el `<slot>` con ese nombre.
C. Para dar estilo al anfitrión cuando tiene el atributo `destacado`.
D. Para dar estilo a todos los elementos con ese atributo de la página.

*RA: RA-7* · *Sesión: 2*

---

**12. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-v id="d"></x-v>
```

```css
:root { --c: rgb(1, 2, 3); }
```

```js
class V extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>p { color: var(--c); }</style><p id="i">y</p>';
  }
}
customElements.define('x-v', V);
console.log(getComputedStyle(document.getElementById('d').shadowRoot.getElementById('i')).color);
```

A. `rgb(1, 2, 3)`
B. `var(--c)`
C. `Error`
D. `rgb(0, 0, 0)`

*RA: RA-7* · *Sesión: 2*

---

**13. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-k id="d"></x-k>
```

```js
class K extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'closed' });
  }
}
customElements.define('x-k', K);
console.log(document.getElementById('d').shadowRoot);
```

A. `undefined`
B. `[object ShadowRoot]`
C. `closed`
D. `null`

*RA: RA-6* · *Sesión: 2*

---

**14. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón de la sombra?

```html
<x-e id="d"></x-e>
```

```js
class E extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<button id="b">ok</button>';
  }
}
customElements.define('x-e', E);
document.addEventListener('click', (e) => console.log(e.target.localName));
```

A. `button`
B. `x-e`
C. `p`
D. `document`

*RA: RA-8* · *Sesión: 2*

---

**15. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-e id="d"></x-e>
```

```js
class E extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<button id="b">ok</button>';
  }
}
customElements.define('x-e', E);
document.addEventListener('a', () => console.log('a'));
document.addEventListener('b', () => console.log('b'));
const boton = document.getElementById('d').shadowRoot.getElementById('b');
boton.dispatchEvent(new CustomEvent('a', { bubbles: true }));
boton.dispatchEvent(new CustomEvent('b', { bubbles: true, composed: true }));
```

A. `b`
B. `a b`
C. `a`
D. `nada`

*RA: RA-8* · *Sesión: 2*

---

**16. [selección múltiple]** 🔘
Un componente ya creó su sombra y alguien vuelve a llamar a `attachShadow` sobre el mismo elemento. ¿Qué pasa?

A. Crea una segunda sombra, anidada.
B. Devuelve la sombra existente sin error.
C. Da `NotSupportedError`: un elemento tiene a lo sumo una sombra.
D. Reemplaza la sombra anterior.

*RA: RA-6* · *Sesión: 2*

---

**17. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<template id="t"><p class="x">a</p></template>
```

```js
const t = document.getElementById('t');
console.log(document.querySelectorAll('.x').length + ' ' + t.content.children.length);
```

A. `1 0`
B. `0 1`
C. `1 1`
D. `0 0`

*RA: RA-9* · *Sesión: 3*

---

**18. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<template id="t"><p>a</p></template>
<div id="m"></div>
```

```js
const t = document.getElementById('t');
const m = document.getElementById('m');
m.append(t.content);
m.append(t.content.cloneNode(true));
console.log(m.children.length + ' ' + t.content.children.length);
```

A. `2 0`
B. `1 1`
C. `2 1`
D. `1 0`

*RA: RA-9* · *Sesión: 3*

---

**19. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-f id="f"><b slot="n">A</b>texto</x-f>
```

```js
class F extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<slot name="n"></slot><slot></slot>';
  }
}
customElements.define('x-f', F);
const ranuras = document.getElementById('f').shadowRoot.querySelectorAll('slot');
console.log(ranuras[0].assignedElements().length + ' ' + ranuras[1].assignedNodes().length);
```

A. `1 2`
B. `0 0`
C. `1 1`
D. `2 1`

*RA: RA-9* · *Sesión: 3*

---

**20. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<x-g id="g"></x-g>
```

```js
class G extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<slot>reserva</slot>';
  }
}
customElements.define('x-g', G);
const s = document.getElementById('g').shadowRoot.querySelector('slot');
console.log(s.assignedNodes().length + ' ' + s.assignedNodes({ flatten: true })[0].textContent);
```

A. `0 reserva`
B. `1 reserva`
C. `1 vacío`
D. `0 vacío`

*RA: RA-9* · *Sesión: 3*

---

**21. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<template id="t"><p class="item"></p></template>
<div id="m"></div>
```

```js
const nombres = ['Café', 'Té', 'Galleta'];
const t = document.getElementById('t');
const m = document.getElementById('m');
for (const nombre of nombres) {
  const copia = t.content.cloneNode(true);
  copia.querySelector('.item').textContent = nombre;
  m.append(copia);
}
console.log(m.children.length);
```

A. `1`
B. `3`
C. `4`
D. `0`

*RA: RA-10* · *Sesión: 3*

---

**22. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<div id="a"></div>
<div id="b"></div>
```

```js
const a = document.getElementById('a');
const b = document.getElementById('b');
a.textContent = '<b>x</b>';
b.innerHTML = '<b>x</b>';
console.log(a.children.length + ' ' + b.children.length);
```

A. `1 1`
B. `0 0`
C. `1 0`
D. `0 1`

*RA: RA-10* · *Sesión: 3*

---

**23. [selección múltiple]** 🔘
Un componente recibe una lista de productos (un arreglo de objetos). ¿Por qué conviene pasarla como **propiedad** y no como atributo?

A. Porque los atributos son texto y un arreglo de objetos no cabe en ellos.
B. Porque los atributos no admiten más de 10 caracteres.
C. Porque las propiedades se ven en el HTML.
D. Porque un atributo no puede cambiar después de crear el elemento.

*RA: RA-10* · *Sesión: 3*

---

**24. [problema breve]** ✍️
Dado el HTML `<template id="tpl"><h3 class="nombre"></h3></template>` y `<etiqueta-producto nombre="Café"></etiqueta-producto>`, escribí un Custom Element `etiqueta-producto` con **sombra abierta** que clone la plantilla `#tpl` en su sombra y muestre en el `<h3>` el valor del atributo `nombre`, y que **actualice** el `<h3>` (y muestre `Nombre: NUEVO` en la consola) cuando el atributo cambie.

*RA: RA-5, RA-9, RA-10* · *Sesión: 3*
