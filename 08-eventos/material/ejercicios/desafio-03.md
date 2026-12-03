# 🔴 Desafío 03 — Lista de tareas con eventos propios

> 🔴 **Nivel:** Desafío · 🎓 **Resultados de aprendizaje:** RA-8, RA-9, RA-10 · 🗓️ **Sesión 3**

## 🧱 Estado inicial

Abrí [`desafio-03.html`](../recursos/practica/desafio-03.html) y su archivo [`js/desafio-03.js`](../recursos/practica/js/desafio-03.js), de la carpeta `practica`. La página trae este HTML:

```html
<form id="nueva">
  <input id="texto" type="text" name="texto" placeholder="Nueva tarea">
  <button type="submit">Agregar</button>
</form>
<ul id="tareas">
  <li>Abrir la caja <button class="hecho">Hecha</button> <button class="borrar">Borrar</button></li>
</ul>
<p id="resumen"></p>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí `emitir(tipo, detalle, cancelable)`: emite sobre `#tareas` un `CustomEvent` que **burbujea** con ese `detail` y devuelve lo que devuelve `dispatchEvent`.
2. Escribí `actualizar()`: muestra en `#resumen` `H de T tareas hechas` (las hechas llevan la clase `hecha`) y en la consola `Resumen:` seguido del texto.
3. En el evento `submit` del formulario: cancelá el envío; si el texto (sin espacios) está vacío, mostrá `Tarea vacía: se ignora`; si no, agregá un `<li>` con el texto y los botones `Hecha` y `Borrar`, vaciá el campo, mostrá `Agregada: NOMBRE` y actualizá el resumen.
4. Usá **delegación**: un solo manejador de `click` en `#tareas`. `Hecha` alterna la clase `hecha` y emite `tarea-cambiada` con `{ nombre, hecha }`; `Borrar` emite `tarea-borrada` (**cancelable**) con `{ nombre, hecha }` y, si nadie cancela, quita la fila y actualiza el resumen.
5. Escuchá `tarea-cambiada` (mostrá `Tarea hecha: NOMBRE` o `Tarea pendiente: NOMBRE` y actualizá el resumen) y `tarea-borrada` (si la tarea **no** está hecha, cancelá el evento y mostrá `No se borra una tarea pendiente: NOMBRE`; si está hecha, mostrá `Borrada: NOMBRE`).
6. Llamá a `actualizar()` al cargar la página.

**Respondé:** ¿Por qué la tarea que se agrega después con el formulario también responde a los botones sin registrar nada nuevo?

## ✅ Resultado esperado

El resultado se comprueba con los tres casos de prueba (más abajo).

## 🚧 Restricciones

- 🚫 No registres manejadores en cada botón: usá delegación.
- 🚫 No uses `class`, `fetch`, `async` ni `try`.
- 🚫 No cambies el HTML.

## 🧪 Casos de prueba

**Caso A.** agregar `Comprar leche` y marcarla como hecha.

La consola muestra (empezando por la línea de carga):

```text
Resumen: 0 de 1 tareas hechas
Agregada: Comprar leche
Resumen: 0 de 2 tareas hechas
Tarea hecha: Comprar leche
Resumen: 1 de 2 tareas hechas
```

**Caso B.** intentar borrar la tarea pendiente, marcarla como hecha y borrarla.

La consola muestra (empezando por la línea de carga):

```text
Resumen: 0 de 1 tareas hechas
No se borra una tarea pendiente: Abrir la caja
Tarea hecha: Abrir la caja
Resumen: 1 de 1 tareas hechas
Borrada: Abrir la caja
Resumen: 0 de 0 tareas hechas
```

**Caso C.** enviar una tarea vacía y marcar y desmarcar la primera.

La consola muestra (empezando por la línea de carga):

```text
Resumen: 0 de 1 tareas hechas
Tarea vacía: se ignora
Tarea hecha: Abrir la caja
Resumen: 1 de 1 tareas hechas
Tarea pendiente: Abrir la caja
Resumen: 0 de 1 tareas hechas
```

## 🎓 Resultados de aprendizaje

- RA-8, RA-9, RA-10
