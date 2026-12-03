# 🚀 Proyecto de cierre — El panel de pedidos de Aroma

> 🚀 **Sesión 3** · 🎓 **Resultados de aprendizaje:** RA-4, RA-6, RA-7, RA-8, RA-9 y RA-10

## 🌍 Contexto

Aroma quiere un panel donde cada parte **avise** de lo que hace sin conocer a las demás: el menú avisa que se pidió un producto, el carrito agrega la línea, y un cartel muestra los avisos. Todo se comunica con **eventos propios**.

## 🧱 Punto de partida

Abrí [`proyecto-panel-aroma.html`](../../material/recursos/practica/proyecto-panel-aroma.html) y su archivo [`js/proyecto-panel-aroma.js`](../../material/recursos/practica/js/proyecto-panel-aroma.js). La página trae este HTML:

```html
<h1>Panel de Aroma</h1>
<section id="panel">
  <ul id="menu">
    <li class="producto">Café <button class="pedir" data-nombre="Café" data-precio="4.5">Pedir</button></li>
    <li class="producto">Té <button class="pedir" data-nombre="Té" data-precio="3.2">Pedir</button></li>
    <li class="producto">Galleta (obsequio) <button class="pedir" data-nombre="Galleta" data-precio="1.8" data-obsequio="si">Pedir</button></li>
  </ul>
  <h2>Tu carrito</h2>
  <ul id="carrito"></ul>
  <p>Total: $<span id="total">0</span> | Líneas: <span id="cantidad">0</span></p>
  <p id="aviso"></p>
</section>
```

y este CSS (dentro de un `<style>` en el `<head>`):

```css
.linea { padding: 4px 8px; margin: 2px 0; background: #f1f5f9; }
.linea button { margin-left: 8px; }
#aviso { color: #92400e; }
```

Cada botón «Pedir» trae el nombre y el precio en `data-nombre` y `data-precio`; el de la galleta, además, `data-obsequio="si"`.

## 🛠️ Requisitos

1. **Delegación en el menú.** Un **único** manejador de `click` en `#menu` identifica el botón con `e.target.closest('.pedir')` y emite, sobre `#panel`, el evento personalizado **`producto-agregado`** con `detail` `{ nombre, precio, obsequio }` (`obsequio` es `true` si el botón trae `data-obsequio="si"`). Los eventos del panel **burbujean**.
2. **Agregar la línea.** Un oyente de `producto-agregado` crea un `<li>` con la clase `linea` (y los datos en su `dataset`), con el texto `NOMBRE — $PRECIO` y un botón `Quitar` (clase `quitar`), y lo agrega a `#carrito`. Todo el texto con `textContent` o `append`.
3. **Totales.** Después de cada cambio del carrito, recalculá `#total` sumando los precios de las líneas (redondeado a dos decimales) y `#cantidad` con la cantidad de líneas. Mostrá `Líneas: N, total: $T` en la consola.
4. **Quitar con delegación.** Un único manejador de `click` en `#carrito` detecta el botón `Quitar` y emite el evento **cancelable** **`producto-quitado`** con `detail` `{ nombre, obsequio }`. Si **nadie** lo cancela, se quita la línea y se recalculan los totales.
5. **Regla del obsequio.** Un oyente de `producto-quitado` **cancela** el evento (`preventDefault`) si la línea es un obsequio, y emite el aviso `NOMBRE es un obsequio: no se quita`.
6. **Avisos.** El evento **`aviso`** (con `detail` `{ texto }`) se emite al agregar (`NOMBRE agregado`) y al quitar (`NOMBRE quitado`). Su oyente escribe el texto en `#aviso` y muestra `Aviso: TEXTO` en la consola. Un segundo oyente, con la opción `once`, muestra `Primer aviso de la sesión` **una sola vez**.
7. **Carrito vacío.** Cuando se quita la última línea, se emite **`carrito-vacio`** y su oyente emite el aviso `Carrito vacío`.
8. **Teclado.** Al pulsar `Escape` (en `document`) se intentan quitar **todas** las líneas, con el mismo procedimiento del requisito 4 (recorré una **copia** de la lista; Clase 07). Los obsequios siguen la regla del requisito 5.
9. **Navegador.** Con `offline` y `online` en `window` emití el aviso `Sin conexión` y `Conexión recuperada`.

## 🚧 Restricciones

- 🚫 Un solo manejador de `click` en `#menu` y uno en `#carrito`: sin manejadores por botón.
- 🚫 Sin atributos `onclick` ni `innerHTML` con datos.
- 🚫 Las partes se comunican **solo con eventos propios**: el manejador del menú no crea líneas, el de las líneas no escribe en `#aviso`.
- 🚫 Sin `class`, `fetch`, `async` ni `try`.

## 📦 Entregable

El archivo `.js` terminado y una nota breve con: la consola de una sesión (dos pedidos, quitar uno, pedir la galleta e intentar quitarla, `Escape` y un corte de conexión), la lista de los eventos propios con su `detail`, y una frase que explique por qué el veto del obsequio vive en un oyente y no en el manejador del botón `Quitar`.

## 📋 Criterios de evaluación

- ✔️ Cada parte se comunica con eventos propios (`producto-agregado`, `producto-quitado`, `aviso`, `carrito-vacio`) con el `detail` indicado.
- ✔️ Hay **un solo** manejador de `click` en el menú y uno en el carrito (delegación con `closest`).
- ✔️ `producto-quitado` es cancelable y el obsequio no se quita; la línea se quita solo si `dispatchEvent` devuelve `true`.
- ✔️ El total y la cantidad son correctos después de cada acción, también con `Escape`.
- ✔️ `once`, `Escape`, `offline` y `online` funcionan como se pide.
- ✔️ La nota explica el desacoplamiento y por qué el veto está en un oyente.
