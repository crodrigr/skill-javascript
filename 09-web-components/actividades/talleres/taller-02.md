# 🛠️ Taller 02 — Aislar un componente

## 🎯 Objetivo

Aplicar lo aprendido en la sesión 2: crear una sombra (RA-6), seleccionar y dar estilo dentro de ella (RA-7) y manejar sus eventos (RA-8).

## 🌍 Contexto

Aroma quiere una `<tarjeta-aviso>` que no se rompa con el CSS de cada página donde se use. Vas a darle una sombra con sus propios estilos y un botón que avise a la página.

## 🪜 Pasos

1. **La página.** Un CSS de página con `p { color: red }` y `button { background: yellow }`, y dos etiquetas `<tarjeta-aviso texto="…">`.
2. **La sombra.** Creá la sombra `open` con un `<style>`, un `<p>` y un `<button>Cerrar</button>`. Comprobá con `getComputedStyle` que ni el párrafo ni el botón toman el CSS de la página.
3. **Selectores.** Buscá el `<p>` con `document.querySelector` y con `shadowRoot.querySelector` y anotá la diferencia.
4. **Estilo del anfitrión.** Con `:host` dale un borde y `display: block`; con `:host([tipo="error"])`, otro color. Agregá `tipo="error"` a una etiqueta.
5. **Variables.** Definí `--color-aviso` en la página y usala dentro de la sombra con un valor de respaldo.
6. **Eventos.** Escuchá un clic en `document` y mostrá `event.target`; comparalo con `composedPath()` (y con una sombra `closed`).
7. **Evento propio.** Al pulsar «Cerrar», emití `aviso-cerrado` con `detail` y probá sin y con `composed: true`.

## 📦 Entregable

El archivo `.html` con el código y una nota con: lo medido en el paso 2, la diferencia del paso 3, qué atravesó la sombra en el paso 5, el `target` y el camino del paso 6 y qué pasó en el paso 7.

## 📋 Criterios de evaluación

- ✔️ La sombra aísla estilos y selectores y se comprueba con `getComputedStyle`.
- ✔️ `:host` y las variables CSS personalizan el componente.
- ✔️ La nota explica el *retargeting* y `composedPath()`.
- ✔️ El evento propio sale de la sombra con `bubbles` y `composed`.
- ✔️ La nota explica por qué `closed` no es seguridad.
