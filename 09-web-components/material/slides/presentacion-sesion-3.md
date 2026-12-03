# 📄 Plantillas y datos

Curso **JavaScript** · Clase 08 · **Sesión 3**

---

## 🎯 Objetivos de la sesión

- 🔹 Definir y clonar plantillas HTML y usar slots.
- 🔹 Renderizar datos con plantillas, con texto seguro.
- 🔹 Combinar los tres estándares en componentes que colaboran.

---

## 📄 `<template>` es inerte

```html
<template id="tpl"> … </template>
```

- No se muestra, no se carga y `document` no lo encuentra.
- Su contenido está en `template.content`.

---

## 📋 Clonar el contenido

```js
const copia = tpl.content.cloneNode(true);
```

- Agregar `content` **sin clonar** lo mueve y vacía la plantilla.

---

## 🧩 Plantilla dentro de un componente

- El componente clona la plantilla **dentro de su sombra**.
- `replaceChildren` evita duplicar al reconectar.
- Los datos entran con `textContent`.

---

## 🕳️ `<slot>` por defecto

- Un hueco donde se muestran los **hijos** del componente.
- Lo escrito dentro del `<slot>` es el contenido de **reserva**.
- Los hijos siguen en el HTML (*light DOM*).

---

## 🏷️ Slots con nombre

```html
<span slot="nombre">Café</span>
```

- `<slot name="nombre">` recibe los hijos con `slot="nombre"`.
- `assignedElements()` y `assignedSlot`.

---

## 🖼️ Renderizar datos

![A la izquierda, un template con un artículo que tiene un título, un precio y un botón. En el centro, un arreglo de productos: Café, Té y Galleta. A la derecha, tres tarjetas, una por cada producto: se clona la plantilla con cloneNode true, se completan los huecos con textContent y se agrega el resultado. La plantilla original no cambia.](../imagenes/plantilla-y-datos.svg)

---

## 🔁 Renderizar una lista

- Un clon **por elemento** del arreglo.
- El mismo código sirve para 4 o 400 datos.
- La plantilla queda intacta.

---

## 🛡️ Texto seguro

- `textContent`: las etiquetas se ven como **texto**.
- `innerHTML`: se **interpretan** (riesgo XSS).
- La estructura va en la plantilla; los datos, como texto.

---

## 🔄 Actualizar la vista

- Un arreglo no cabe en un atributo: se pasa por **propiedad**.
- El `set` guarda y vuelve a dibujar con `replaceChildren`.

---

## 🤝 Componentes que colaboran

- `<lista-menu>` emite `producto-agregado` (`bubbles` + `composed`).
- `<carrito-aroma>` lo escucha en `document`.
- Los oyentes de `document` se quitan en `disconnectedCallback`.
- Interfaz: atributos, propiedades, slots y eventos.

---

## ✍️ Actividad

- 🟢 [Básico 03](../ejercicios/basico-03.md), 🟡 [Intermedio 03](../ejercicios/intermedio-03.md) y 🔴 [Desafío 03](../ejercicios/desafio-03.md).
- 🛠️ [Taller 03 — Plantillas y datos](../../actividades/talleres/taller-03.md).
- 🚀 [Proyecto — El menú de Aroma con componentes](../../actividades/proyectos/proyecto-menu-componentes.md).

---

## ✅ Resumen

- `<template>` + `cloneNode(true)` = molde reutilizable; `<slot>` = hueco para los hijos.
- Renderizar = clonar, completar con `textContent` y agregar.
- Los componentes colaboran por eventos públicos y propiedades.
