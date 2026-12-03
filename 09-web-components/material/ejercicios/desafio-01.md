# 🔴 Desafío 01 — Contador de pedidos

> 🔴 **Nivel:** Desafío · 🎓 **Resultados de aprendizaje:** RA-4, RA-5 · 🗓️ **Sesión 1**

## 🧱 Estado inicial

Abrí [`desafio-01.html`](../recursos/practica/desafio-01.html) y su archivo [`js/desafio-01.js`](../recursos/practica/js/desafio-01.js), de la carpeta `practica`. La página trae este HTML:

```html
<contador-pedidos id="c" valor="1" max="2"></contador-pedidos>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí la clase `ContadorPedidos` y registrala como `contador-pedidos`. Vigilá el atributo `valor`.
2. Escribí las propiedades `valor` (con `get` y `set`) y `maximo` (con `get`): `valor` se lee del atributo como número (si no es un número, `0`) y el `set` lo **limita** entre `0` y el máximo, que viene del atributo `max` (si falta, `5`).
3. En `connectedCallback` armá un botón «−», un `<span>` con el valor y un botón «+». Cada botón cambia la propiedad `valor`. **Si el elemento se reconecta, no dupliques el contenido:** al armar los botones, mostrá `Armando los botones` (solo la primera vez).
4. En `attributeChangedCallback` actualizá el `<span>` y mostrá `Valor: N`.

**Respondé:** ¿Por qué la propiedad `valor` escribe el atributo en lugar de guardar el número en una variable?

## ✅ Resultado esperado

El resultado se comprueba con los tres casos de prueba (más abajo).

## 🚧 Restricciones

- 🚫 No cambies el HTML.
- 🚫 No uses variables globales para guardar el valor.

## 🧪 Casos de prueba

**Caso A.** pulsar «+» tres veces y «−» una vez.

La consola muestra (empezando por la línea de carga):

```text
Valor: 1
Armando los botones
Valor: 2
Valor: 2
Valor: 2
Valor: 1
```

**Caso B.** asignar la propiedad `10`, después `-3`, y escribir el atributo `abc`.

La consola muestra (empezando por la línea de carga):

```text
Valor: 1
Armando los botones
Valor: 2
Valor: 0
Valor: 0
```

**Caso C.** quitar el componente, volver a agregarlo y pulsar «+».

La consola muestra (empezando por la línea de carga):

```text
Valor: 1
Armando los botones
Valor: 2
```

## 🎓 Resultados de aprendizaje

- RA-4, RA-5
