# 🟡 Intermedio 03 — Slots con nombre

> 🟡 **Nivel:** Intermedio · 🎓 **Resultados de aprendizaje:** RA-9 · 🗓️ **Sesión 3**

## 🧱 Estado inicial

Abrí [`intermedio-03.html`](../recursos/practica/intermedio-03.html) y su archivo [`js/intermedio-03.js`](../recursos/practica/js/intermedio-03.js), de la carpeta `practica`. La página trae este HTML:

```html
<tarjeta-producto id="t1">
  <span slot="nombre">Café</span>
  <b slot="precio">$4.5</b>
  <em>Recién molido</em>
</tarjeta-producto>
<tarjeta-producto id="t2"></tarjeta-producto>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí `TarjetaProducto` con sombra `open`. Su sombra tiene un `<h3>` con un `<slot name="nombre">` (de reserva `Sin nombre`), un `<p>` con un `<slot name="precio">` (de reserva `Sin precio`) y un `<div>` con un `<slot>` sin nombre.
2. Escribí la función `visible(tarjeta, nombre)` que devuelve el texto que **muestra** cada ranura (`assignedNodes({ flatten: true })` incluye el contenido de reserva), sin saltos de línea ni espacios de más (`.replace(/\s+/g, ' ').trim()`).
3. Para `t1` y `t2` mostrá `ID → nombre: … | precio: … | resto: "…"`.
4. Mostrá `El <em> va al slot sin nombre:` (con `assignedSlot`) y `Hijos de t1 en el HTML:` con la cantidad de hijos de `#t1`.

**Respondé:** ¿Por qué `t2` muestra `Sin nombre` y `Sin precio`? ¿Cambió el HTML de `t1` al proyectarse en los slots?

## ✅ Resultado esperado

Abrí la página.

La consola muestra:

```text
t1 → nombre: Café | precio: $4.5 | resto: "Recién molido"
t2 → nombre: Sin nombre | precio: Sin precio | resto: ""
El <em> va al slot sin nombre: true
Hijos de t1 en el HTML: 3
```

## 🚧 Restricciones

- 🚫 No cambies el HTML.

## 🎓 Resultados de aprendizaje

- RA-9
