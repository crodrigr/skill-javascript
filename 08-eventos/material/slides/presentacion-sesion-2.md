# 🖱️ Eventos nativos y del navegador

Curso **JavaScript** · Clase 08 · **Sesión 2**

---

## 🎯 Objetivos de la sesión

- 🔹 Usar los eventos del ratón, del teclado y de formularios.
- 🔹 Leer las propiedades del objeto evento.
- 🔹 Cancelar la acción por defecto y reaccionar a los eventos del navegador.

---

## 🖱️ Ratón y teclado

- Ratón: `click`, `dblclick`, `contextmenu`, `mousedown`, `mouseover`, `mouseout`.
- Teclado: `keydown` y `keyup` (`keypress` está en desuso).
- Un mismo manejador puede servir a varios tipos; `evento.type` los distingue.

---

## 📋 El objeto `event`

![A la izquierda, el objeto event con sus propiedades: type, target, currentTarget, bubbles, cancelable, defaultPrevented e isTrusted. A la derecha, una lista ul con un manejador que contiene un botón: un clic en el botón da target igual al botón y currentTarget igual a la lista, porque la lista es quien tiene el manejador.](../imagenes/el-objeto-event.svg)

---

## 🎯 `target` y `currentTarget`

```js
menu.addEventListener('click', (e) => {
  console.log(e.target.id, e.currentTarget.id);
});
```

- `target`: donde **ocurrió**. `currentTarget`: quién **escucha**.

---

## 📍 Coordenadas, botón y teclas

- `clientX` / `clientY`: posición en la ventana.
- `button`: 0 izquierdo, 1 central, 2 derecho.
- `key` es el **valor** (`Enter`); `code`, la **tecla física** (`KeyA`).
- `isTrusted` es `false` si el evento lo emitió el código.

---

## 📝 Formularios

- `input`: cada cambio. `change`: al confirmar. `submit`: al enviar (en el **formulario**).
- `requestSubmit()` dispara `submit`; `submit()` no.
- Cambiar `value` por código **no** emite `input`.

---

## 🚫 `preventDefault()`

```js
form.addEventListener('submit', (e) => {
  e.preventDefault();
});
```

- Cancela la **acción por defecto** (seguir el enlace, enviar el formulario).
- **No** detiene la propagación.

---

## 🔒 Cancelables y pasivos

- Un evento **no cancelable** ignora `preventDefault()`.
- `{ passive: true }` promete no cancelar (útil en `scroll` y `touchmove`).
- `dispatchEvent` devuelve `false` si alguien canceló.

---

## 🌐 Carga de la página

- `DOMContentLoaded` (en `document`): el HTML ya es árbol.
- `load` (en `window`): todo terminó de cargar.
- `document.readyState`: `loading` → `interactive` → `complete`.

---

## 📶 Ventana, conexión y visibilidad

- `resize` y `scroll` en `window`: se emiten **muchas veces**; manejador liviano.
- `online` / `offline` en `window`.
- `visibilitychange` en `document`.

---

## ✍️ Actividad

- 🟢 [Básico 02](../ejercicios/basico-02.md), 🟡 [Intermedio 02](../ejercicios/intermedio-02.md) y 🔴 [Desafío 02](../ejercicios/desafio-02.md).
- 🛠️ [Taller 02 — Formulario de pedido](../../actividades/talleres/taller-02.md).

---

## ✅ Resumen

- El objeto evento informa: `type`, `target`, `currentTarget`, `isTrusted`…
- `preventDefault()` cancela la acción por defecto; valida en `submit`.
- Los eventos del navegador se escuchan en `window` o `document`.
