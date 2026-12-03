# 🟡 Intermedio 03 — Fases y propagación

> 🟡 **Nivel:** Intermedio · 🎓 **Resultados de aprendizaje:** RA-9, RA-10 · 🗓️ **Sesión 3**

## 🧱 Estado inicial

Abrí [`intermedio-03.html`](../recursos/practica/intermedio-03.html) y su archivo [`js/intermedio-03.js`](../recursos/practica/js/intermedio-03.js), de la carpeta `practica`. La página trae este HTML:

```html
<div id="a">
  <div id="b">
    <button id="c1">Pedir</button>
    <button id="c2" data-detener="si">Pedir y detener</button>
  </div>
</div>
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Registrá en `#a` y en `#b` un manejador de **captura** (tercer argumento `true`) que muestre `a (captura)` y `b (captura)`.
2. En cada botón (`#c1` y `#c2`) registrá un manejador normal que muestre `ID (destino, fase N)`, con el `id` del botón y `eventPhase`.
3. En `#b` registrá un manejador de **burbujeo** que muestre `b (burbujeo, fase N)`; si el botón pulsado tiene `data-detener="si"`, llamá a `stopPropagation()` y mostrá `b detuvo la propagación`.
4. En `#a` registrá un manejador de **burbujeo** que muestre `a (burbujeo)`.

**Respondé:** ¿Por qué en el segundo botón nunca aparece `a (burbujeo)`, pero sí `a (captura)`?

## ✅ Resultado esperado

Pulsá «Pedir» y después «Pedir y detener». (La línea `---` de abajo solo separa los dos clics en este ejemplo; tu código no la escribe.)

La consola muestra:

```text
a (captura)
b (captura)
c1 (destino, fase 2)
b (burbujeo, fase 3)
a (burbujeo)
---
a (captura)
b (captura)
c2 (destino, fase 2)
b (burbujeo, fase 3)
b detuvo la propagación
```

## 🚧 Restricciones

- 🚫 No uses `stopImmediatePropagation`.
- 🚫 No cambies el HTML.

## 🎓 Resultados de aprendizaje

- RA-9, RA-10
