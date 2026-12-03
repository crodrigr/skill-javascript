# 🟡 Intermedio 01 — Parámetros, once y removeEventListener

> 🟡 **Nivel:** Intermedio · 🎓 **Resultados de aprendizaje:** RA-3, RA-4 · 🗓️ **Sesión 1**

## 🧱 Estado inicial

Abrí [`intermedio-01.html`](../recursos/practica/intermedio-01.html) y su archivo [`js/intermedio-01.js`](../recursos/practica/js/intermedio-01.js), de la carpeta `practica`. La página trae este HTML:

```html
<ul id="menu">
  <li>Café <button class="pedir" data-nombre="Café" data-precio="4.5">Pedir</button></li>
  <li>Té <button class="pedir" data-nombre="Té" data-precio="3.2">Pedir</button></li>
  <li>Galleta <button class="pedir" data-nombre="Galleta" data-precio="1.8">Pedir</button></li>
</ul>
<button id="agotar">Agotar el té</button>
<p>Total: $<span id="total">0</span></p>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Registrá, por cada botón `.pedir`, un manejador (con `addEventListener`) que sume el precio (`data-precio`, como número) al total, actualice `#total` y muestre `Pedido: NOMBRE → total $TOTAL`. Cada manejador debe **recordar** su nombre y su precio.
2. Guardá el manejador y el botón del **Té** para poder quitarlo después.
3. En `#menu` registrá un manejador que muestre `¡Primer pedido de la jornada!` y que se ejecute **una sola vez** (opción `once`).
4. Al pulsar `#agotar`, quitá el manejador del Té con `removeEventListener`, cambiá el texto de su botón a `Agotado` y mostrá `Té agotado`.

**Respondé:** ¿Por qué `removeEventListener` necesita guardar la función en una variable y no basta con escribir de nuevo la misma flecha?

## ✅ Resultado esperado

Pulsá «Pedir» del Café, luego el del Té, luego «Agotar el té» y otra vez «Pedir» del Té; por último «Pedir» de la Galleta.

La consola muestra:

```text
Pedido: Café → total $4.5
¡Primer pedido de la jornada!
Pedido: Té → total $7.7
Té agotado
Pedido: Galleta → total $9.5
```

## 🚧 Restricciones

- 🚫 No uses atributos `onclick` en el HTML.
- 🚫 No cambies el HTML.

## 🎓 Resultados de aprendizaje

- RA-3, RA-4
