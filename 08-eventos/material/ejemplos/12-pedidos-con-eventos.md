# 📘 Ejemplo 12 — Pedidos con eventos: integrador de la sesión 1

> 🎓 **Resultados de aprendizaje:** RA-3, RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Cierre de la sesión 1: todos los botones «Pedir» comparten el mismo manejador (con el producto y el precio **recordados** por una función de flecha) y el botón «Cerrar pedidos» **quita** esos manejadores con `removeEventListener`.

El HTML de partida, dentro del `<body>`:

```html
<ul id="menu">
  <li><span class="nombre">Café</span> <button class="pedir" data-precio="4.5">Pedir</button></li>
  <li><span class="nombre">Té</span> <button class="pedir" data-precio="3.2">Pedir</button></li>
  <li><span class="nombre">Galleta</span> <button class="pedir" data-precio="1.8">Pedir</button></li>
</ul>
<button id="cerrar">Cerrar pedidos</button>
<p>Pedidos: <span id="cantidad">0</span> | Total: $<span id="total">0</span></p>
```

## 💻 Código

El archivo [`12-pedidos-con-eventos.html`](../recursos/ejemplos/12-pedidos-con-eventos.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const cantidad = document.getElementById('cantidad');
const total = document.getElementById('total');
const manejadores = [];
let pedidos = 0;
let importe = 0;

document.querySelectorAll('.pedir').forEach((boton) => {
  const nombre = boton.previousElementSibling.textContent;
  const precio = Number(boton.dataset.precio);

  const pedir = () => {
    pedidos = pedidos + 1;
    importe = importe + precio;
    cantidad.textContent = pedidos;
    total.textContent = importe;
    console.log('Pedido: ' + nombre + ' → ' + pedidos + ' pedidos, total $' + importe);
  };

  boton.addEventListener('click', pedir);
  manejadores.push({ boton: boton, pedir: pedir });
});

document.getElementById('cerrar').addEventListener('click', () => {
  for (const m of manejadores) {
    m.boton.removeEventListener('click', m.pedir);
  }
  console.log('Pedidos cerrados: los botones ya no responden');
}, { once: true });
```

## 🔍 Análisis paso a paso

1. **Un solo `forEach`** registra un manejador por botón; cada uno **recuerda** su `nombre` y su `precio` gracias a la función de flecha (los datos del producto vienen del HTML con `dataset`).
2. **Cada manejador se guarda** en un arreglo (`manejadores`) junto con su botón: así se puede quitar después, porque `removeEventListener` necesita **la misma referencia**.
3. **«Cerrar pedidos»** recorre el arreglo y quita todos los manejadores; después de eso, pulsar «Té» **no hace nada**.
4. **El manejador de «Cerrar»** lleva `{ once: true }`: se ejecuta una sola vez (el segundo clic no repite el mensaje).
5. **Combina las secciones 2 a 4:** el HTML solo tiene los datos; el script registra, recuerda y quita los manejadores.

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando Café, Galleta, «Cerrar pedidos», Té y otra vez «Cerrar pedidos»:

```text
Pedido: Café → 1 pedidos, total $4.5
Pedido: Galleta → 2 pedidos, total $6.3
Pedidos cerrados: los botones ya no responden
```

- Guardar la referencia de cada manejador permite quitarlo después con `removeEventListener`.
- Una función de flecha puede recordar los datos de cada elemento.
