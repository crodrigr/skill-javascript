# 🟢 Básico 03 — Un evento propio con datos

> 🟢 **Nivel:** Básico · 🎓 **Resultados de aprendizaje:** RA-8 · 🗓️ **Sesión 3**

## 🧱 Estado inicial

Abrí [`basico-03.html`](../recursos/practica/basico-03.html) y su archivo [`js/basico-03.js`](../recursos/practica/js/basico-03.js), de la carpeta `practica`. La página trae este HTML:

```html
<h1>Tienda Aroma</h1>
<section id="tienda">
  <p id="estado">Cerrada</p>
  <button id="abrir">Abrir tienda</button>
</section>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Guardá `#tienda` y `#estado`.
2. Escuchá en `#tienda` el evento personalizado `tienda-abierta`: cambia el texto de `#estado` a `Abierta desde las` + un espacio + `evento.detail.hora` y muestra `Evento:` + el tipo + ` → ` + el texto.
3. Al pulsar `#abrir`, emití sobre `#tienda` un `CustomEvent` llamado `tienda-abierta` con `detail` igual a `{ hora: '09:00' }`.

**Respondé:** ¿Por qué se usa `CustomEvent` y no `Event` en este ejercicio?

## ✅ Resultado esperado

Pulsá «Abrir tienda».

La consola muestra:

```text
Evento: tienda-abierta → Abierta desde las 09:00
```

## 🚧 Restricciones

- 🚫 No cambies el texto de `#estado` desde el manejador del botón: tiene que hacerlo el oyente del evento.
- 🚫 No cambies el HTML.

## 🎓 Resultados de aprendizaje

- RA-8
