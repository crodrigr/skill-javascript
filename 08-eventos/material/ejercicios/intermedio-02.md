# 🟡 Intermedio 02 — Validar un formulario con preventDefault

> 🟡 **Nivel:** Intermedio · 🎓 **Resultados de aprendizaje:** RA-5, RA-6 · 🗓️ **Sesión 2**

## 🧱 Estado inicial

Abrí [`intermedio-02.html`](../recursos/practica/intermedio-02.html) y su archivo [`js/intermedio-02.js`](../recursos/practica/js/intermedio-02.js), de la carpeta `practica`. La página trae este HTML:

```html
<h1>Nuevo pedido</h1>
<form id="pedido">
  <input id="producto" type="text" name="producto" placeholder="Producto">
  <input id="cantidad" type="number" name="cantidad" value="1">
  <button type="submit">Pedir</button>
</form>
<p id="error"></p>
<ul id="lista"></ul>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Guardá el formulario, los dos campos, `#error` y `#lista`.
2. En el evento `submit` del formulario cancelá siempre el envío con `preventDefault()`.
3. Validá: el producto (sin espacios de los extremos) no puede estar vacío (`Escribí un producto`) y la cantidad debe estar entre 1 y 10 (`La cantidad va de 1 a 10`). Si hay error, mostralo en `#error` y en la consola con `Error:` delante.
4. Si todo está bien, agregá un `<li>` con `NOMBRE × CANTIDAD` a la lista, limpiá el formulario con `reset()`, vaciá `#error` y mostrá `Agregado:` seguido del texto del `<li>`.
5. Al escribir en el campo del producto (evento `input`), vaciá `#error`.

**Respondé:** ¿Qué pasaría en una página real si no llamaras a `preventDefault()` en el evento `submit`? ¿Por qué el valor de `cantidad.value` hay que convertirlo con `Number`?

## ✅ Resultado esperado

Enviá el formulario vacío; con `Té` y cantidad 20; con `Té` y cantidad 2.

La consola muestra:

```text
Error: Escribí un producto
Error: La cantidad va de 1 a 10
Agregado: Té × 2
```

## 🚧 Restricciones

- 🚫 No cambies el HTML.
- 🚫 No uses `required` ni la validación nativa del HTML: validá con JavaScript.

## 🎓 Resultados de aprendizaje

- RA-5, RA-6
