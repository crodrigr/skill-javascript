# 📘 Ejemplo 36 — Panel de pedidos con eventos propios: integrador de la sesión 3

> 🎓 **Resultados de aprendizaje:** RA-8, RA-9, RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Cierre de la sesión 3: el menú **delega** un solo manejador de clics y **emite** eventos propios (`producto-agregado`, `producto-quitado`, `carrito-vacio`, `aviso`); el panel los **escucha** y actualiza la página. Quien emite no conoce a quien escucha.

El HTML de partida, dentro del `<body>`:

```html
<section id="panel">
  <ul id="menu">
    <li>Café <button class="pedir" data-nombre="Café" data-precio="4.5">Pedir</button></li>
    <li>Té <button class="pedir" data-nombre="Té" data-precio="3.2">Pedir</button></li>
    <li>Galleta <button class="pedir" data-nombre="Galleta" data-precio="1.8">Pedir</button></li>
  </ul>
  <ul id="carrito"></ul>
  <p>Total: $<span id="total">0</span></p>
  <p id="aviso"></p>
</section>
```

## 💻 Código

El archivo [`36-panel-de-pedidos-integrador.html`](../recursos/ejemplos/36-panel-de-pedidos-integrador.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const panel = document.getElementById('panel');
const menu = document.getElementById('menu');
const carrito = document.getElementById('carrito');
const total = document.getElementById('total');
const aviso = document.getElementById('aviso');

function emitir(tipo, detalle, cancelable) {
  return panel.dispatchEvent(new CustomEvent(tipo, { detail: detalle, bubbles: true, cancelable: cancelable === true }));
}

function recalcular() {
  let suma = 0;
  for (const fila of carrito.children) {
    suma = suma + Number(fila.dataset.precio);
  }
  total.textContent = Math.round(suma * 100) / 100;
}

menu.addEventListener('click', (e) => {
  const boton = e.target.closest('.pedir');
  if (boton !== null) {
    emitir('producto-agregado', { nombre: boton.dataset.nombre, precio: Number(boton.dataset.precio) });
  }
});

carrito.addEventListener('click', (e) => {
  const boton = e.target.closest('.quitar');
  if (boton !== null) {
    const fila = boton.closest('li');
    if (emitir('producto-quitado', { nombre: fila.dataset.nombre }, true)) {
      fila.remove();
      recalcular();
      if (carrito.children.length === 0) {
        emitir('carrito-vacio', null);
      }
    }
  }
});

panel.addEventListener('producto-agregado', (e) => {
  const fila = document.createElement('li');
  fila.dataset.nombre = e.detail.nombre;
  fila.dataset.precio = e.detail.precio;
  fila.innerHTML = e.detail.nombre + ' $' + e.detail.precio + ' <button class="quitar">Quitar</button>';
  carrito.append(fila);
  recalcular();
  emitir('aviso', { texto: e.detail.nombre + ' agregado' });
});

panel.addEventListener('producto-quitado', (e) => {
  if (e.detail.nombre === 'Galleta') {
    e.preventDefault();
    emitir('aviso', { texto: 'La galleta es un regalo: no se quita' });
  }
});

panel.addEventListener('carrito-vacio', () => emitir('aviso', { texto: 'Carrito vacío' }));

panel.addEventListener('aviso', (e) => {
  aviso.textContent = e.detail.texto;
  console.log('Aviso: ' + e.detail.texto + ' | total $' + total.textContent);
});

panel.addEventListener('aviso', () => console.log('Primer aviso de la sesión'), { once: true });
```

## 🔍 Análisis paso a paso

1. **Delegación en el menú y en el carrito:** un manejador de `click` por lista, no por botón (los elementos del carrito se crean después).
2. **`emitir`** es un ayudante que crea el `CustomEvent` y lo emite sobre `panel` con `bubbles: true`; devuelve `false` si alguien canceló.
3. **Quien emite no conoce a quien escucha:** el menú solo emite `producto-agregado`; el panel agrega la fila y emite `aviso`.
4. **`producto-quitado` es cancelable:** una regla del panel veta quitar la Galleta (y avisa).
5. **`carrito-vacio`** se emite al vaciar el carrito y provoca otro `aviso`.
6. **El segundo oyente de `aviso`** lleva `{ once: true }`: «Primer aviso de la sesión» aparece una sola vez.
7. **El total se recalcula** desde los `data-precio` de las filas y se redondea, para evitar errores de coma flotante (Clase 01).

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: pedir Café, quitarlo (el carrito queda vacío), pedir Galleta e intentar quitarla (vetado):

```text
Aviso: Café agregado | total $4.5
Primer aviso de la sesión
Aviso: Carrito vacío | total $0
Aviso: Galleta agregado | total $1.8
Aviso: La galleta es un regalo: no se quita | total $1.8
Filas: 1 | total: $1.8
```

- Los eventos propios desacoplan: cada parte emite o escucha sin conocer a las demás.
- La delegación, la cancelación y `once` se combinan en una misma aplicación.
