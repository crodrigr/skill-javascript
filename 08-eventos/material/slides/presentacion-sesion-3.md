# 📡 Eventos propios y propagación

Curso **JavaScript** · Clase 08 · **Sesión 3**

---

## 🎯 Objetivos de la sesión

- 🔹 Crear y emitir eventos personalizados con `Event` y `CustomEvent`.
- 🔹 Emitir con y sin propagación, y explicar las tres fases.
- 🔹 Detener la propagación y aplicar la delegación de eventos.

---

## 🧩 Un evento propio

![Un emisor llama a dispatchEvent con un CustomEvent llamado producto-agregado que lleva en detail el nombre y el precio. Dos oyentes registrados con addEventListener, el carrito y la cocina, reciben el mismo evento y cada uno hace lo suyo. El emisor no conoce a los oyentes.](../imagenes/evento-personalizado.svg)

---

## 📨 `Event` y `dispatchEvent`

```js
tienda.addEventListener('tienda-abierta', abrir);
tienda.dispatchEvent(new Event('tienda-abierta'));
```

- El manejador se ejecuta **de inmediato** (síncrono).
- Nombre en minúsculas con guiones y en pasado.

---

## 🎁 `CustomEvent` y `detail`

```js
new CustomEvent('producto-agregado', {
  detail: { nombre: 'Café', precio: 4.5 }
});
```

- `detail` lleva los datos; se **desestructura** en el oyente.

---

## ⚖️ `Event` frente a `CustomEvent`

- `Event` no tiene `detail`; `CustomEvent` sí (`null` si falta).
- Ninguno **burbujea** ni es **cancelable** por defecto.
- Se piden con `bubbles: true` y `cancelable: true`.

---

## 📻 `EventTarget`: un emisor sin elemento

```js
const tienda = new EventTarget();
```

- Tiene `addEventListener`, `removeEventListener` y `dispatchEvent`.
- Quien emite **no conoce** a quien escucha.

---

## 🎯 Emisión directa

- `dispatchEvent` devuelve `true` o `false` (si alguien canceló).
- `new Event('click')` ejecuta los manejadores, pero no la acción por defecto.
- `elemento.click()` simula un clic completo.

---

## ⬆️ Emisión con propagación

```js
el.dispatchEvent(new CustomEvent('x', { bubbles: true }));
```

- Sin `bubbles`: solo escucha el propio elemento.
- `target` no cambia en el viaje; `currentTarget` sí.

---

## 🔀 Las tres fases

![Tres elementos anidados: a contiene a b y b contiene al botón c. Al hacer clic en c, el evento baja de a a b en la fase de captura, llega a c en la fase de destino y sube de c a b y a en la fase de burbujeo. El orden de los manejadores es: a captura, b captura, c destino, b burbujeo, a burbujeo.](../imagenes/fases-de-la-propagacion.svg)

---

## ✋ Detener la propagación

- `stopPropagation()`: no llega a **otros elementos**.
- `stopImmediatePropagation()`: tampoco corren los **otros manejadores del mismo elemento**.
- No es `preventDefault()`. Usalo con cuidado.

---

## 🧲 Delegación de eventos

![A la izquierda, sin delegar: una lista con tres botones Quitar y un manejador en cada botón, tres manejadores en total, y los elementos nuevos no tienen manejador. A la derecha, delegando: un solo manejador en la lista usa evento.target.closest para saber qué botón se pulsó, y atiende también a los elementos agregados después.](../imagenes/delegacion-de-eventos.svg)

---

## ✍️ Actividad

- 🟢 [Básico 03](../ejercicios/basico-03.md), 🟡 [Intermedio 03](../ejercicios/intermedio-03.md) y 🔴 [Desafío 03](../ejercicios/desafio-03.md).
- 🛠️ [Taller 03 — Avisos con eventos propios](../../actividades/talleres/taller-03.md).
- 🚀 [Proyecto — El panel de pedidos de Aroma](../../actividades/proyectos/proyecto-panel-aroma.md).

---

## ✅ Resumen

- `CustomEvent` agrega `detail`; los eventos propios desacoplan.
- Captura ↓, destino, burbujeo ↑; `bubbles: true` para que suba.
- Delegación: un manejador en el padre y `e.target.closest(…)`.
