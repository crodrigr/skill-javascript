# 🟡 Intermedio 02 — :host y retargeting

> 🟡 **Nivel:** Intermedio · 🎓 **Resultados de aprendizaje:** RA-7, RA-8 · 🗓️ **Sesión 2**

## 🧱 Estado inicial

Abrí [`intermedio-02.html`](../recursos/practica/intermedio-02.html) y su archivo [`js/intermedio-02.js`](../recursos/practica/js/intermedio-02.js), de la carpeta `practica`. La página trae este HTML:

```html
<tarjeta-producto id="t" nombre="Café" destacado></tarjeta-producto>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí `TarjetaProducto` (sombra `open`) y registrala como `tarjeta-producto`. La sombra lleva un `<style>`, un `<h3 id="nombre">` y un `<button id="pedir">`.
2. Con `:host` dale a la etiqueta `display: block` y un borde azul (`rgb(0, 0, 255)`); con `:host([destacado])`, borde rojo (`rgb(255, 0, 0)`).
3. En `connectedCallback`, escribí el atributo `nombre` en el `<h3>`.
4. En la raíz de la sombra escuchá el clic y mostrá `Dentro → target: ID`. En `document` escuchá el clic y mostrá `Fuera → target: ETIQUETA` (con `localName`).
5. Mostrá `Con destacado:` y el color del borde de la tarjeta; quitá el atributo `destacado` y mostrá `Sin destacado:` y el color.

**Respondé:** ¿Por qué el oyente de `document` ve `tarjeta-producto` y no el botón?

## ✅ Resultado esperado

Pulsá el botón «Pedir» de la tarjeta.

La consola muestra:

```text
Con destacado: rgb(255, 0, 0)
Sin destacado: rgb(0, 0, 255)
Dentro → target: pedir
Fuera → target: tarjeta-producto
```

## 🚧 Restricciones

- 🚫 No cambies el HTML.
- 🚫 Los colores se leen con `getComputedStyle`.

## 🎓 Resultados de aprendizaje

- RA-7, RA-8
