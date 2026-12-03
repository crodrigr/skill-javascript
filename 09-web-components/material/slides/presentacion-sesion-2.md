# 🌑 Aislar con Shadow DOM

Curso **JavaScript** · Clase 08 · **Sesión 2**

---

## 🎯 Objetivos de la sesión

- 🔹 Explicar qué es el Shadow DOM y qué aísla.
- 🔹 Seleccionar, modificar y dar estilo dentro de la sombra.
- 🔹 Entender los eventos en la sombra y emitir eventos propios.

---

## 🌑 ¿Qué es el Shadow DOM?

![A la izquierda, el árbol del documento: html, body, un párrafo de la página y el anfitrión tarjeta-producto. Del anfitrión sale una flecha hacia el árbol de la sombra, a la derecha, que tiene su propia raíz shadowRoot, un style y un párrafo. El CSS de la página y los selectores de document no entran en la sombra, y el CSS de la sombra no sale. Las variables CSS y las propiedades heredadas sí atraviesan.](../imagenes/arbol-documento-y-sombra.svg)

---

## 🔧 `attachShadow`

```js
this.attachShadow({ mode: 'open' });
```

- `shadowRoot` (árbol interno) y `host` (anfitrión).
- El contenido de la sombra **no** es hijo del anfitrión.

---

## 🎨 Aislamiento de estilos

- El CSS de la página **no entra**; el de la sombra **no sale**.
- Sin sombra, el componente comparte los estilos.
- Se mide con `getComputedStyle`.

---

## 🔎 Los selectores no atraviesan

```js
document.querySelector('.precio')       // null
t.shadowRoot.querySelector('.precio')   // lo encuentra
```

- La página usa la **interfaz** del componente.
- Dentro: `textContent`, `classList`, `append`; `innerHTML` solo con texto **fijo**.

---

## 🏠 `:host`

```css
:host { display: block; border: 2px solid blue; }
:host([destacado]) { border-color: red; }
```

- Da estilo al **anfitrión** desde adentro.

---

## 🌈 Variables CSS y herencia

- `var(--color-marca, respaldo)` **atraviesa** la sombra.
- `color` y `font-size` se **heredan**.
- Es la forma de personalizar sin romper el aislamiento.

---

## 🔒 `open`, `closed` y una sola sombra

- `closed`: `shadowRoot` es `null`; **no** es seguridad.
- Segundo `attachShadow`: `NotSupportedError`.
- `<input>` no admite sombra.

---

## 🖱️ Eventos dentro de la sombra

- Se escuchan en el elemento o en la raíz (Clase 08).
- La **delegación** con `closest` sigue valiendo.

---

## 🎯 Retargeting

![Un clic en el botón dentro de la sombra. Dentro de la sombra, event.target es el botón. Desde afuera, en document, event.target es el anfitrión tarjeta-producto, porque el navegador reapunta el destino. composedPath muestra el camino completo: botón, raíz de la sombra, anfitrión, body, html, document y window. A la derecha, una tabla: un evento propio necesita bubbles para subir y composed para cruzar la sombra.](../imagenes/eventos-y-retargeting.svg)

---

## 📢 Eventos propios que salen

```js
this.dispatchEvent(new CustomEvent('aviso-cerrado', {
  detail: { texto }, bubbles: true, composed: true
}));
```

- `bubbles`: sube. `composed`: **cruza** la sombra.

---

## ✍️ Actividad

- 🟢 [Básico 02](../ejercicios/basico-02.md), 🟡 [Intermedio 02](../ejercicios/intermedio-02.md) y 🔴 [Desafío 02](../ejercicios/desafio-02.md).
- 🛠️ [Taller 02 — Aislar un componente](../../actividades/talleres/taller-02.md).

---

## ✅ Resumen

- Shadow DOM = árbol aparte con estilos y selectores aislados.
- `:host`, variables CSS y herencia dan estilo y personalización.
- Desde afuera, `target` es el anfitrión; los eventos propios necesitan `composed: true`.
