# 🛠️ Taller 03 — Plantillas y datos

## 🎯 Objetivo

Aplicar lo aprendido en la sesión 3: definir y clonar plantillas y usar slots (RA-9) y renderizar datos con texto seguro (RA-10).

## 🌍 Contexto

Aroma quiere una `<lista-productos>` que dibuje una tarjeta por producto a partir de un arreglo, sin armar HTML con texto.

## 🪜 Pasos

1. **La plantilla.** Escribí en el HTML un `<template>` con una tarjeta (nombre, precio y un botón) y comprobá que `document.querySelector` no la encuentra.
2. **Clonar.** Cloná la plantilla tres veces y anotá qué pasa con `template.content` si agregás el contenido **sin** clonar.
3. **Slots.** Agregá a la sombra de un componente un `<slot name="titulo">` y un `<slot>` por defecto (con texto de reserva) y probá con y sin hijos.
4. **Renderizar.** Escribí `crearTarjeta(producto)` que clone la plantilla y complete los datos con `textContent`; dibujá un arreglo de cuatro productos.
5. **Texto seguro.** Agregá un producto con `<b>` en el nombre y mostralo con `textContent` y con `innerHTML` (con la marca inofensiva); anotá la diferencia.
6. **Componente.** Armá `<lista-productos>` con una propiedad `productos` (`get`/`set`) que vuelva a dibujar con `replaceChildren`.
7. **Evento.** Con un solo oyente en la sombra (delegación), emití `producto-agregado` con `detail` y escuchalo en `document`.

## 📦 Entregable

El archivo `.html` con el código y una nota con: lo observado en los pasos 1 y 2, el comportamiento de los slots, la diferencia del paso 5 y por qué `productos` es una propiedad y no un atributo.

## 📋 Criterios de evaluación

- ✔️ La plantilla se clona siempre con `cloneNode(true)` y no se consume.
- ✔️ Los slots (por defecto y con nombre) funcionan y se explica el contenido de reserva.
- ✔️ Los datos se muestran como texto y se explica el riesgo de `innerHTML`.
- ✔️ La lista se vuelve a dibujar sin duplicar contenido.
- ✔️ El evento público sale de la sombra y lo recibe la página.
