# 🟡 Intermedio 01 — El ciclo de vida de un aviso

> 🟡 **Nivel:** Intermedio · 🎓 **Resultados de aprendizaje:** RA-4 · 🗓️ **Sesión 1**

## 🧱 Estado inicial

Abrí [`intermedio-01.html`](../recursos/practica/intermedio-01.html) y su archivo [`js/intermedio-01.js`](../recursos/practica/js/intermedio-01.js), de la carpeta `practica`. La página trae este HTML:

```html
<h1>Avisos</h1>
<div id="zona"></div>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí la clase `AvisoAroma` (extiende `HTMLElement`) y registrala como `aviso-aroma`.
2. Vigilá el atributo `texto` con `observedAttributes`.
3. Mostrá en la consola `constructor`, `connectedCallback → texto: VALOR`, `attributeChangedCallback → NOMBRE: ANTERIOR → NUEVO` y `disconnectedCallback`, cada uno en su *callback* correspondiente.
4. Con el código de la página: mostrá `1. Crear` y creá el elemento con `document.createElement`; `2. Poner el texto` y escribí `texto` con `Pedido listo`; `3. Agregar` y agregalo a `#zona`; `4. Cambiar el texto` a `Pedido entregado`; `5. Atributo que no se vigila` y escribí `color` con `rojo`; `6. Quitar` y quitalo; `7. Volver a agregar` y agregalo otra vez.

**Respondé:** ¿Cuántas veces se ejecutó el `constructor`? ¿Por qué no apareció `attributeChangedCallback` para `color`?

## ✅ Resultado esperado

Abrí la página.

La consola muestra:

```text
1. Crear
constructor
2. Poner el texto
attributeChangedCallback → texto: null → Pedido listo
3. Agregar
connectedCallback → texto: Pedido listo
4. Cambiar el texto
attributeChangedCallback → texto: Pedido listo → Pedido entregado
5. Atributo que no se vigila
6. Quitar
disconnectedCallback
7. Volver a agregar
connectedCallback → texto: Pedido entregado
```

## 🚧 Restricciones

- 🚫 No cambies el HTML.

## 🎓 Resultados de aprendizaje

- RA-4
