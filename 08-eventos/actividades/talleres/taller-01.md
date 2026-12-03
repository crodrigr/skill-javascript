# 🛠️ Taller 01 — Botonera de pedidos

## 🎯 Objetivo

Aplicar lo aprendido en la sesión 1: asociar manejadores de tres formas (RA-2), pasarles datos y explicar `this` y `event` (RA-3), y registrarlos, quitarlos y limitarlos con `addEventListener` (RA-4).

## 🌍 Contexto

La caja de Aroma tiene una botonera para registrar pedidos. Vas a construirla probando las tres formas de asociar un manejador. Trabajás en un archivo `.html` con el `<script>` **al final del `<body>`** y la consola abierta (F12).

## 🪜 Pasos

1. **La página.** Un `<h1>`, cuatro botones (`Café`, `Té`, `Galleta`, `Cerrar caja`) y un párrafo con el total.
2. **Atributo.** Hacé que el primer botón llame a una función `pedir(nombre, precio)` con un atributo `onclick`. Anotá qué pasa si la función no existe.
3. **Propiedad.** Asigná con `onclick` un manejador al segundo botón y después otro. Anotá cuál se ejecuta y por qué.
4. **`addEventListener` con datos.** Registrá el tercer botón con una función de flecha que recuerde su nombre y su precio, y una segunda función que sume al total.
5. **`this` y `event`.** En un manejador normal y en uno de flecha mostrá `this` y `evento.currentTarget`; anotá la diferencia.
6. **`once`.** Agregá al primer botón un manejador `{ once: true }` que muestre una bienvenida; comprobá que aparece solo la primera vez.
7. **Quitar.** «Cerrar caja» debe quitar con `removeEventListener` los manejadores de los otros botones (guardalos antes). Probá además quitar con una flecha escrita de nuevo y anotá qué pasa.

## 📦 Entregable

El archivo `.html` con el código y una nota con: lo que pasó con la función inexistente, cuál manejador se ejecutó en el paso 3 y por qué, la diferencia del paso 5 y lo que pasó con la flecha del paso 7.

## 📋 Criterios de evaluación

- ✔️ Se usan las tres formas de asociar un manejador y se distingue cuándo conviene cada una.
- ✔️ Los datos se pasan con una función de flecha que los recuerda.
- ✔️ La nota explica que `onclick` guarda un solo manejador y que `removeEventListener` necesita la misma referencia.
- ✔️ Se usa `{ once: true }` y se verifica que corre una sola vez.
- ✔️ Los manejadores se guardan para poder quitarlos.
