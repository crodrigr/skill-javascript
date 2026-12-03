# 🟢 Básico 02 — Ratón y teclado

> 🟢 **Nivel:** Básico · 🎓 **Resultados de aprendizaje:** RA-5 · 🗓️ **Sesión 2**

## 🧱 Estado inicial

Abrí [`basico-02.html`](../recursos/practica/basico-02.html) y su archivo [`js/basico-02.js`](../recursos/practica/js/basico-02.js), de la carpeta `practica`. La página trae este HTML:

```html
<h1>Pedidos de Aroma</h1>
<form id="formulario">
  <input id="buscar" type="text" name="buscar" placeholder="Producto">
</form>
<div id="zona" style="width:200px;height:80px;background:#fef3c7">Zona de pedidos</div>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Guardá el campo `#buscar` y la zona `#zona` en variables.
2. Al campo agregale un manejador de `keydown`: si la tecla es `Enter`, mostrá `Buscando:` seguido del valor del campo; si es `Escape`, vaciá el campo y mostrá `Búsqueda borrada`.
3. A la zona agregale un manejador de `mousedown` que muestre `Botón izquierdo` o `Botón derecho` (según `button`: 0 es el izquierdo, 2 el derecho) seguido de un espacio, `en` y `(X, Y)` con los valores de `clientX` y `clientY`.

**Respondé:** ¿Qué diferencia hay entre `key` y `code`? ¿Cuál usarías para detectar la tecla Enter?

## ✅ Resultado esperado

Escribí `café` en el campo y pulsá Enter; pulsá Escape; presioná el botón izquierdo en la posición (40, 25) de la zona y el derecho en (90, 60).

La consola muestra:

```text
Buscando: café
Búsqueda borrada
Botón izquierdo en (40, 25)
Botón derecho en (90, 60)
```

## 🚧 Restricciones

- 🚫 No uses `keypress` (está en desuso).
- 🚫 No cambies el HTML.

## 🎓 Resultados de aprendizaje

- RA-5
