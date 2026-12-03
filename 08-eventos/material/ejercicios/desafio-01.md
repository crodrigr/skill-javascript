# 🔴 Desafío 01 — Caja que cierra y reabre

> 🔴 **Nivel:** Desafío · 🎓 **Resultados de aprendizaje:** RA-3, RA-4 · 🗓️ **Sesión 1**

## 🧱 Estado inicial

Abrí [`desafio-01.html`](../recursos/practica/desafio-01.html) y su archivo [`js/desafio-01.js`](../recursos/practica/js/desafio-01.js), de la carpeta `practica`. La página trae este HTML:

```html
<ul id="menu">
  <li>Café <button class="pedir" data-nombre="Café" data-precio="4.5">Pedir</button></li>
  <li>Té <button class="pedir" data-nombre="Té" data-precio="3.2">Pedir</button></li>
  <li>Galleta <button class="pedir" data-nombre="Galleta" data-precio="1.8">Pedir</button></li>
</ul>
<button id="cerrar">Cerrar caja</button>
<button id="reabrir">Reabrir caja</button>
<p>Pedidos: <span id="cantidad">0</span> | Total: $<span id="total">0</span></p>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Guardá `#cantidad` y `#total`. Llevá la cuenta de los pedidos y de la suma (redondeada a dos decimales).
2. Para **cada botón** `.pedir` creá **una sola función** que recuerde su nombre y su precio: sumá el pedido, actualizá la página y mostrá `Pedido: NOMBRE → N pedidos, total $TOTAL`. Guardá cada función junto con su botón en un arreglo.
3. Escribí `abrir()`, que registra todos los manejadores y muestra `Caja abierta`, y `cerrar()`, que los quita y muestra `Caja cerrada`.
4. Los botones `#cerrar` y `#reabrir` llaman a `cerrar` y `abrir`. Al cargar la página, la caja debe estar **abierta** (llamá a `abrir()`).
5. Comprobá que reabrir dos veces seguidas **no duplica** los pedidos.

**Respondé:** ¿Por qué reabrir dos veces no duplica el pedido? ¿Qué habría pasado si `abrir()` creara una flecha nueva en cada llamada?

## ✅ Resultado esperado

El resultado se comprueba con los tres casos de prueba (más abajo).

## 🚧 Restricciones

- 🚫 No uses atributos `onclick` en el HTML.
- 🚫 No uses un `if` con una variable «abierta» para ignorar los clics: hay que **quitar** los manejadores.
- 🚫 No cambies el HTML.

## 🧪 Casos de prueba

**Caso A.** pedir Café y Té.

La consola muestra (empezando por la línea de carga):

```text
Caja abierta
Pedido: Café → 1 pedidos, total $4.5
Pedido: Té → 2 pedidos, total $7.7
```

**Caso B.** cerrar, intentar pedir Galleta, reabrir y pedir Galleta.

La consola muestra (empezando por la línea de carga):

```text
Caja abierta
Caja cerrada
Caja abierta
Pedido: Galleta → 1 pedidos, total $1.8
```

**Caso C.** reabrir dos veces seguidas (sin cerrar) y pedir Café una sola vez.

La consola muestra (empezando por la línea de carga):

```text
Caja abierta
Caja abierta
Caja abierta
Pedido: Café → 1 pedidos, total $4.5
```

## 🎓 Resultados de aprendizaje

- RA-3, RA-4
