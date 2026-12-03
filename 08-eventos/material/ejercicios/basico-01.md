# 🟢 Básico 01 — Tres formas de asociar un manejador

> 🟢 **Nivel:** Básico · 🎓 **Resultados de aprendizaje:** RA-1, RA-2, RA-4 · 🗓️ **Sesión 1**

## 🧱 Estado inicial

Abrí [`basico-01.html`](../recursos/practica/basico-01.html) y su archivo [`js/basico-01.js`](../recursos/practica/js/basico-01.js), de la carpeta `practica`. La página trae este HTML:

```html
<h1>Botones de Aroma</h1>
<button id="uno" onclick="pedir('Café')">Atributo</button>
<button id="dos">Propiedad</button>
<button id="tres">addEventListener</button>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Declará la función `pedir(producto)` en el ámbito global: muestra `Pedido:` seguido del producto.
2. El primer botón ya tiene un atributo `onclick` en el HTML. Mostrá `Tipo de onclick en el botón uno:` seguido de `typeof` de su propiedad `onclick`.
3. Al botón `dos` asignale con la **propiedad** `onclick` una función de flecha que llame a `pedir('Té')`. Después asignale **otra** que llame a `pedir('Té con limón')`.
4. Al botón `tres` agregale con `addEventListener` dos manejadores: uno que llame a `pedir('Galleta')` y otro que muestre `Segundo manejador del botón tres`.

**Respondé:** Al pulsar el botón `dos`, ¿por qué solo aparece `Té con limón` y no `Té`? ¿Qué cambia con `addEventListener`?

## ✅ Resultado esperado

Pulsá los tres botones, de izquierda a derecha.

La consola muestra:

```text
Tipo de onclick en el botón uno: function
Pedido: Café
Pedido: Té con limón
Pedido: Galleta
Segundo manejador del botón tres
```

## 🚧 Restricciones

- 🚫 No cambies el HTML.
- 🚫 No uses `onclick` en el botón `tres`: tiene que ser `addEventListener`.

## 🎓 Resultados de aprendizaje

- RA-1, RA-2, RA-4
