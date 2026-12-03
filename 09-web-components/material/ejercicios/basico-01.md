# 🟢 Básico 01 — Mi primera etiqueta

> 🟢 **Nivel:** Básico · 🎓 **Resultados de aprendizaje:** RA-1, RA-2, RA-3 · 🗓️ **Sesión 1**

## 🧱 Estado inicial

Abrí [`basico-01.html`](../recursos/practica/basico-01.html) y su archivo [`js/basico-01.js`](../recursos/practica/js/basico-01.js), de la carpeta `practica`. La página trae este HTML:

```html
<h1>Menú de Aroma</h1>
<tarjeta-producto nombre="Café" precio="4.5"></tarjeta-producto>
<tarjeta-producto nombre="Té" precio="3.2"></tarjeta-producto>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí una clase `TarjetaProducto` que extienda `HTMLElement`.
2. En su `connectedCallback`, escribí con `textContent` el texto `NOMBRE — $PRECIO` usando los atributos `nombre` y `precio`.
3. Registrá la clase con `customElements.define` bajo el nombre `tarjeta-producto`.
4. Mostrá `Tarjetas:` seguido de la cantidad de etiquetas `tarjeta-producto`, el texto de cada una, `Es una TarjetaProducto:` (con `instanceof` sobre la primera) y `Nombre registrado:` (comparando `customElements.get(...)` con la clase).

**Respondé:** ¿Por qué el nombre `tarjeta-producto` lleva un guion? ¿Qué error da `customElements.define('tarjeta', …)`?

## ✅ Resultado esperado

Abrí la página.

La consola muestra:

```text
Tarjetas: 2
Café — $4.5
Té — $3.2
Es una TarjetaProducto: true
Nombre registrado: true
```

## 🚧 Restricciones

- 🚫 No cambies el HTML.
- 🚫 No uses `innerHTML`.

## 🎓 Resultados de aprendizaje

- RA-1, RA-2, RA-3
