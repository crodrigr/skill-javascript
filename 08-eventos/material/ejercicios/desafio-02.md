# 🔴 Desafío 02 — Buscador del menú

> 🔴 **Nivel:** Desafío · 🎓 **Resultados de aprendizaje:** RA-5, RA-6, RA-7 · 🗓️ **Sesión 2**

## 🧱 Estado inicial

Abrí [`desafio-02.html`](../recursos/practica/desafio-02.html) y su archivo [`js/desafio-02.js`](../recursos/practica/js/desafio-02.js), de la carpeta `practica`. La página trae este HTML:

```html
<form id="buscador">
  <input id="filtro" type="text" name="filtro" placeholder="Buscar en el menú">
</form>
<p id="estado">Conectado</p>
<p>Visibles: <span id="visibles">5</span></p>
<ul id="menu">
  <li>Café</li>
  <li>Té verde</li>
  <li>Té negro</li>
  <li>Galleta</li>
  <li>Medialuna</li>
</ul>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Guardá el campo, `#estado`, `#visibles` y las filas del menú.
2. Escribí `filtrar()`: toma el texto del campo (sin espacios de los extremos y en minúsculas), oculta con la propiedad `hidden` las filas que **no** lo contienen, actualiza `#visibles` y muestra `Filtro "TEXTO" → visibles: N`.
3. Llamá a `filtrar` en cada evento `input` del campo.
4. Con la tecla `Escape` en el campo, vaciá el campo y volvé a filtrar.
5. En el evento `submit` del formulario, cancelá el envío y mostrá `Búsqueda enviada:` seguido del valor del campo.
6. Con `offline` en `window`, cambiá `#estado` a `Sin conexión`; con `online`, a `Conectado`. En ambos casos mostrá `Estado:` seguido del texto.

**Respondé:** ¿En qué objeto se escuchan `offline` y `online`? ¿Por qué `submit` se escucha en el formulario y no en un botón?

## ✅ Resultado esperado

El resultado se comprueba con los tres casos de prueba (más abajo).

## 🚧 Restricciones

- 🚫 No cambies el HTML.
- 🚫 No uses `filter`, `map` ni `reduce`: recorré con `for…of`.

## 🧪 Casos de prueba

**Caso A.** escribir `té` y luego `té v`.

La consola muestra (empezando por la línea de carga):

```text
Filtro "té" → visibles: 2
Filtro "té v" → visibles: 1
```

**Caso B.** escribir `galleta` y pulsar Escape.

La consola muestra (empezando por la línea de carga):

```text
Filtro "galleta" → visibles: 1
Filtro "" → visibles: 5
```

**Caso C.** enviar el formulario con `café`, quedarse sin conexión y recuperarla.

La consola muestra (empezando por la línea de carga):

```text
Búsqueda enviada: café
Estado: Sin conexión
Estado: Conectado
```

## 🎓 Resultados de aprendizaje

- RA-5, RA-6, RA-7
