# 🏷️ Mis primeras etiquetas

Curso **JavaScript** · Clase 08 · **Sesión 1**

---

## 🎯 Objetivos de la sesión

- 🔹 Explicar qué son los Web Components y qué ventajas dan.
- 🔹 Repasar lo mínimo de clases y crear un Custom Element.
- 🔹 Usar el ciclo de vida y sincronizar atributos y propiedades.

---

## 🧩 ¿Qué son los Web Components?

![Tres piezas se combinan en un Web Component. Los Custom Elements crean la etiqueta propia, por ejemplo tarjeta-producto, con una clase que extiende HTMLElement. El Shadow DOM le da un árbol interno aislado con sus propios estilos. Los Templates guardan el HTML como un molde que se clona. Juntos forman un componente reutilizable.](../imagenes/tres-tecnologias.svg)

- Una etiqueta **propia**, reutilizable y con estilo aislado.

---

## ✅ Ventajas (y límites)

- **Reutilización** y **encapsulación**.
- **Interfaz clara**: atributos, propiedades, eventos y slots.
- **Sin bibliotecas**; requieren JavaScript.

---

## 🧱 Repaso de clases

```js
class Producto {
  constructor(nombre, precio) { … }
  descripcion() { … }
}
const cafe = new Producto('Café', 4.5);
```

- `constructor` arma el objeto; los métodos le dan comportamiento.

---

## 🔧 `get`, `set` y `static`

- `get`/`set`: leer y asignar ejecutan código.
- `static`: método de la **clase**.
- `extends` y `super(…)`: `super` va **antes** de usar `this`.

---

## 🏷️ Mi primer Custom Element

```js
class TarjetaProducto extends HTMLElement { … }
customElements.define('tarjeta-producto', TarjetaProducto);
```

- Una clase, muchas etiquetas.
- También: `document.createElement('tarjeta-producto')`.

---

## 🔤 El nombre lleva guion

- Minúsculas y **al menos un guion**.
- Sin guion: `SyntaxError`. Repetido: `NotSupportedError`.
- Una clase, un nombre.

---

## 🔄 El ciclo de vida

![Una línea de tiempo con los callbacks. Al crear el elemento se ejecuta el constructor una sola vez. Al entrar en la página se ejecuta connectedCallback. Cada vez que cambia un atributo vigilado se ejecuta attributeChangedCallback. Al salir de la página se ejecuta disconnectedCallback. Si el elemento se vuelve a agregar, se repiten connectedCallback y disconnectedCallback pero no el constructor. adoptedCallback solo ocurre al pasar a otro documento.](../imagenes/ciclo-de-vida-de-un-componente.svg)

---

## ⬆️ Elementos que ya estaban (upgrade)

- Antes de `define`, la etiqueta es genérica (`:defined` falso).
- Al registrar: `constructor` → `attributeChangedCallback` → `connectedCallback`.
- Se puede definir antes o después de usar la etiqueta.
- En el constructor, no leas atributos ni hijos: con `createElement` todavía no están.

---

## 👀 `observedAttributes`

```js
static get observedAttributes() { return ['nombre']; }
attributeChangedCallback(nombre, anterior, nuevo) { … }
```

- Solo los atributos listados se informan.

---

## ↔️ Atributos y propiedades

![El atributo del HTML, por ejemplo nombre igual a Café, siempre es texto. La propiedad de JavaScript, que se escribe con un set y se lee con un get, puede ser de cualquier tipo. El set llama a setAttribute y el get llama a getAttribute, de modo que los dos coinciden. Cuando el atributo cambia, el navegador ejecuta attributeChangedCallback, que actualiza la vista.](../imagenes/atributos-y-propiedades.svg)

---

## ✍️ Actividad

- 🟢 [Básico 01](../ejercicios/basico-01.md), 🟡 [Intermedio 01](../ejercicios/intermedio-01.md) y 🔴 [Desafío 01](../ejercicios/desafio-01.md).
- 🛠️ [Taller 01 — Mi primera etiqueta](../../actividades/talleres/taller-01.md).

---

## ✅ Resumen

- Un componente = clase + `customElements.define`.
- `constructor` una vez; `connected` y `disconnected` cada vez.
- Atributos = texto; propiedades = cualquier valor; `get`/`set` los sincronizan.
