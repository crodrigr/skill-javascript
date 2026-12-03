# 🛠️ Taller 02 — Formulario de pedido

## 🎯 Objetivo

Aplicar lo aprendido en la sesión 2: usar eventos del ratón, del teclado y de formulario, leer el objeto evento (RA-5), cancelar la acción por defecto (RA-6) y reaccionar a los eventos del navegador (RA-7).

## 🌍 Contexto

Aroma quiere un formulario de pedido que valide los datos **antes** de enviarlos y que avise si la conexión se corta. Trabajás con un formulario, un enlace y una lista.

## 🪜 Pasos

1. **La página.** Un formulario con el producto (texto) y la cantidad (número), un botón «Pedir», un enlace «Ver la carta» (`carta.html`), un párrafo para errores y una lista de pedidos.
2. **Objeto evento.** En el evento `input` del producto mostrá `type`, `target.id` y `currentTarget.id`; anotá la diferencia entre los dos últimos.
3. **Validar.** En `submit` cancelá el envío con `preventDefault()`; si el producto está vacío o la cantidad no está entre 1 y 10, mostrá el error; si no, agregá el pedido a la lista y limpiá el formulario con `reset()`.
4. **Enlace.** Cancelá la navegación del enlace «Ver la carta» con `preventDefault()` y mostrá `evento.defaultPrevented`.
5. **Teclado.** Con `Escape` en cualquier lugar de la página, limpiá el formulario; con `Enter` en el campo del producto mostrá lo que se está buscando.
6. **Navegador.** Escuchá `offline` y `online` en `window`: mostrá un aviso y desactivá o activá el botón «Pedir». Probá con el modo sin conexión de las herramientas de desarrollo (pestaña Red).
7. **Carga.** Mostrá en la consola `document.readyState` al ejecutarse el script y dentro de `DOMContentLoaded` y de `load`; anotá el orden.

## 📦 Entregable

El archivo `.html` con el código y una nota con: la diferencia entre `target` y `currentTarget`, lo que pasó al quitar `preventDefault()` del formulario (probalo y volvé a ponerlo), el orden del paso 7 y lo que mostró el modo sin conexión.

## 📋 Criterios de evaluación

- ✔️ El formulario se valida en `submit` y el envío se cancela con `preventDefault()`.
- ✔️ Se leen `type`, `target` y `currentTarget` y se explica la diferencia.
- ✔️ Las teclas se detectan con `e.key`.
- ✔️ `offline` y `online` se escuchan en `window` y cambian la página.
- ✔️ La nota describe el orden de la carga.
