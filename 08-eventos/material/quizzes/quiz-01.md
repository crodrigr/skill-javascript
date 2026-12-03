# 📝 Quiz 01 — Fundamentos de eventos y eventos personalizados

24 ítems: los **8 primeros** son de la **sesión 1** (manejadores, parámetros y `addEventListener`), los **8 siguientes**, de la **sesión 2** (eventos nativos y del navegador) y los **8 últimos**, de la **sesión 3** (eventos personalizados, emisión y propagación). Sin respuestas (ver `material/soluciones/soluciones-quiz.md` para la clave, material exclusivamente docente). En los ítems con código, el HTML (y el CSS, si hace falta) aparece primero.

---

**1. [selección múltiple]** 🔘
¿Cuál de estas formas de asociar un manejador a un clic **no reemplaza** a los manejadores que ya tenía el botón?

A. `boton.onclick = f`
B. `boton.addEventListener('click', f)`
C. El atributo `onclick="f()"` en el HTML
D. `boton.setAttribute('onclick', 'f()')`

*RA: RA-4* · *Sesión: 1*

---

**2. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<button id="b">Pedir</button>
```

```js
function saludar() {
  console.log('hola');
}
const b = document.getElementById('b');
b.onclick = saludar();
console.log(typeof b.onclick);
```

A. `hola function`
B. `object`
C. `function`
D. `hola object`

*RA: RA-2* · *Sesión: 1*

---

**3. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón una vez?

```html
<button id="b">Pedir</button>
```

```js
const b = document.getElementById('b');
b.onclick = () => console.log('A');
b.onclick = () => console.log('B');
```

A. `B`
B. `A B`
C. `A`
D. `B A`

*RA: RA-2* · *Sesión: 1*

---

**4. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón una vez?

```html
<button id="b">Pedir</button>
```

```js
function f() {
  console.log('f');
}
const b = document.getElementById('b');
b.addEventListener('click', f);
b.addEventListener('click', f);
```

A. `Error`
B. `f f`
C. `f`
D. `nada`

*RA: RA-4* · *Sesión: 1*

---

**5. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón una vez?

```html
<button id="b">Pedir</button>
```

```js
const b = document.getElementById('b');
b.addEventListener('click', () => console.log('x'));
b.removeEventListener('click', () => console.log('x'));
```

A. `nada`
B. `x`
C. `Error`
D. `x x`

*RA: RA-4* · *Sesión: 1*

---

**6. [selección múltiple]** 🔘
En el HTML aparece `<button onclick="noExiste()">`, y la función `noExiste` nunca se declara. ¿Qué ocurre?

A. Al cargar la página, se muestra un error y se detiene el script.
B. La página no carga.
C. El botón queda desactivado.
D. Al hacer clic, la consola muestra `ReferenceError`; el resto del programa sigue funcionando.

*RA: RA-1, RA-2* · *Sesión: 1*

---

**7. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón dos veces?

```html
<button id="b">Pedir</button>
```

```js
const b = document.getElementById('b');
b.addEventListener('click', () => console.log('A'), { once: true });
b.addEventListener('click', () => console.log('B'));
```

A. `A B B`
B. `A B`
C. `A A B B`
D. `B B`

*RA: RA-4* · *Sesión: 1*

---

**8. [selección múltiple]** 🔘
¿En cuál de estos manejadores `this` es el elemento que recibió el evento?

A. Solo dentro de `setAttribute`.
B. En ninguno: `this` siempre es `window`.
C. En una función normal registrada con `addEventListener`.
D. En una función de flecha registrada con `addEventListener`.

*RA: RA-3* · *Sesión: 1*

---

**9. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón?

```html
<ul id="u"><li><button id="b">Pedir</button></li></ul>
```

```js
const u = document.getElementById('u');
u.addEventListener('click', (e) => {
  console.log(e.target.id + ' ' + e.currentTarget.id);
});
```

A. `b b`
B. `u u`
C. `u b`
D. `b u`

*RA: RA-5* · *Sesión: 2*

---

**10. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<button id="b">Pedir</button>
```

```js
const b = document.getElementById('b');
b.addEventListener('x', (e) => e.preventDefault());
const a = new Event('x', { cancelable: true });
const c = new Event('x');
console.log(b.dispatchEvent(a) + ' ' + b.dispatchEvent(c));
```

A. `false false`
B. `false true`
C. `true false`
D. `true true`

*RA: RA-6* · *Sesión: 2*

---

**11. [selección múltiple]** 🔘
¿Cuándo conviene leer `e.key` y cuándo `e.code`?

A. Son lo mismo: cualquiera sirve siempre.
B. `key` para el ratón y `code` para el teclado.
C. `key` para el carácter o la tecla (por ejemplo `Enter`); `code` para la tecla física del teclado.
D. `code` solo existe en `keyup`.

*RA: RA-5* · *Sesión: 2*

---

**12. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<form id="f"><input name="n" type="text"></form>
```

```js
const f = document.getElementById('f');
f.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log(e.defaultPrevented);
});
```

A. `true`
B. `false`
C. `null`
D. `Error`

*RA: RA-6* · *Sesión: 2*

---

**13. [selección múltiple]** 🔘
¿En qué objeto se escucha el evento `online`?

A. En cualquier botón.
B. En el `<body>` únicamente.
C. En `localStorage`.
D. En `window`.

*RA: RA-7* · *Sesión: 2*

---

**14. [identificación de resultado]** 🔍
¿Qué muestra la consola? (el script está al final del `<body>`)

```js
console.log(document.readyState);
document.addEventListener('DOMContentLoaded', () => console.log('listo'));
```

A. `listo loading`
B. `loading listo`
C. `complete listo`
D. `interactive listo`

*RA: RA-7* · *Sesión: 2*

---

**15. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<button id="b">Pedir</button>
```

```js
const b = document.getElementById('b');
b.addEventListener('x', (e) => e.preventDefault(), { passive: true });
const ev = new Event('x', { cancelable: true });
b.dispatchEvent(ev);
console.log(ev.defaultPrevented);
```

A. `false`
B. `null`
C. `Error`
D. `true`

*RA: RA-6* · *Sesión: 2*

---

**16. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar «Pedir» y después el campo de texto?

```html
<form id="f"><button id="p" type="button">Pedir</button><input id="t" type="text" name="t"></form>
```

```js
document.getElementById('p').addEventListener('click', () => console.log('a'));
document.getElementById('t').addEventListener('click', () => console.log('b'));
```

A. `b`
B. `a`
C. `a b`
D. `nada`

*RA: RA-5* · *Sesión: 2*

---

**17. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<button id="b">Pedir</button>
```

```js
const b = document.getElementById('b');
b.addEventListener('doble', (e) => console.log(e.detail.n * 2));
b.dispatchEvent(new CustomEvent('doble', { detail: { n: 2 } }));
```

A. `undefined`
B. `4`
C. `2`
D. `Error`

*RA: RA-8* · *Sesión: 3*

---

**18. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```js
console.log(new Event('a').detail + ' ' + new CustomEvent('a').detail);
```

A. `null null`
B. `undefined undefined`
C. `null undefined`
D. `undefined null`

*RA: RA-8* · *Sesión: 3*

---

**19. [identificación de resultado]** 🔍
¿Qué muestra la consola?

```html
<div id="a"><div id="b"></div></div>
```

```js
const a = document.getElementById('a');
const b = document.getElementById('b');
a.addEventListener('x', () => console.log('a'));
b.dispatchEvent(new Event('x'));
b.dispatchEvent(new Event('x', { bubbles: true }));
```

A. `nada`
B. `b a`
C. `a`
D. `a a`

*RA: RA-9* · *Sesión: 3*

---

**20. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón?

```html
<div id="a"><button id="b">Pedir</button></div>
```

```js
const a = document.getElementById('a');
const b = document.getElementById('b');
a.addEventListener('click', () => console.log('N'));
b.addEventListener('click', () => console.log('B'));
a.addEventListener('click', () => console.log('C'), true);
```

A. `C B N`
B. `C N B`
C. `B C N`
D. `N B C`

*RA: RA-9* · *Sesión: 3*

---

**21. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el botón?

```html
<div id="a"><button id="b">Pedir</button></div>
```

```js
const a = document.getElementById('a');
const b = document.getElementById('b');
b.addEventListener('click', (e) => {
  console.log('b1');
  e.stopImmediatePropagation();
});
b.addEventListener('click', () => console.log('b2'));
a.addEventListener('click', () => console.log('a'));
```

A. `b1 a`
B. `b1`
C. `b1 b2`
D. `b1 b2 a`

*RA: RA-10* · *Sesión: 3*

---

**22. [selección múltiple]** 🔘
¿Qué ventaja tiene la **delegación de eventos**?

A. Hace que `target` y `currentTarget` siempre coincidan.
B. Permite usar `preventDefault` en eventos no cancelables.
C. Evita que los eventos burbujeen.
D. Un solo manejador en el padre atiende también a los hijos que se agreguen después.

*RA: RA-10* · *Sesión: 3*

---

**23. [identificación de resultado]** 🔍
¿Qué muestra la consola al pulsar el elemento `x` y después la lista?

```html
<ul id="u"><li id="x">X</li></ul>
```

```js
const u = document.getElementById('u');
u.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  console.log(li === null ? 'fuera' : li.id);
});
```

A. `x fuera`
B. `fuera fuera`
C. `x x`
D. `fuera x`

*RA: RA-10* · *Sesión: 3*

---

**24. [problema breve]** ✍️
Dado `<ul id="menu">` con filas que tienen un botón `<button class="pedir" data-nombre="Café">Pedir</button>`, escribí el código que, con **un único manejador de `click` en `#menu`** (delegación), emita sobre `#menu` un `CustomEvent` que **burbujee** llamado `producto-agregado` con `detail.nombre`, y un oyente de ese evento que muestre `Agregado: NOMBRE`.

*RA: RA-8, RA-9, RA-10* · *Sesión: 3*
