# 🛠️ Taller 03 — Avisos con eventos propios

## 🎯 Objetivo

Aplicar lo aprendido en la sesión 3: crear y emitir eventos personalizados (RA-8), emitir con propagación y explicar las fases (RA-9), detener la propagación y delegar (RA-10).

## 🌍 Contexto

La tienda quiere que cada parte del programa **avise** de lo que hace sin conocer a las demás. Vas a armar un sistema de avisos con eventos propios.

## 🪜 Pasos

1. **La página.** Un `<ul id="menu">` con tres productos (cada uno con un botón «Pedir» y `data-nombre`, `data-precio`), una lista `#carrito` y un párrafo `#aviso`.
2. **Un emisor propio.** Creá `const tienda = new EventTarget()`. Cuando se pide un producto, emití `producto-agregado` con `detail` `{ nombre, precio }`.
3. **Oyentes.** Registrá dos oyentes de `producto-agregado`: uno agrega la línea al carrito y otro muestra el aviso. Sumá un tercero sin tocar el código del que emite.
4. **Delegación.** Escuchá los clics en `#menu` con **un solo** manejador y `e.target.closest('.pedir')`. Probá agregar un producto nuevo con JavaScript y comprobá que su botón responde sin registrar nada.
5. **Propagación.** Emití un evento `aviso` con `bubbles: true` desde una línea del carrito y escuchalo en `#carrito`. Probá sin `bubbles` y anotá la diferencia.
6. **Fases.** Registrá manejadores de captura y de burbujeo en `#menu` y en el botón; mostrá `eventPhase` y anotá el orden.
7. **Detener.** Hacé que un botón llame a `stopPropagation()` y comprobá que el oyente del menú no se ejecuta; anotá cuándo es peligroso.
8. **Cancelar.** Emití `producto-quitado` como evento cancelable y vetá una línea con una regla; usá el valor de `dispatchEvent`.

## 📦 Entregable

El archivo `.html` con el código y una nota con: la diferencia de los pasos 5 y 6, el orden de las fases, una situación donde detener la propagación causaría un problema y cómo funcionó el veto del paso 8.

## 📋 Criterios de evaluación

- ✔️ Los eventos propios llevan `detail` y se escuchan sin que el emisor conozca a los oyentes.
- ✔️ La delegación usa un solo manejador y `closest`.
- ✔️ Se explica la diferencia entre emitir con y sin `bubbles` y el orden de las tres fases.
- ✔️ Se distingue `stopPropagation` de `preventDefault`.
- ✔️ El veto usa un evento `cancelable` y el valor que devuelve `dispatchEvent`.
