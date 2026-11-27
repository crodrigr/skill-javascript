# 🛒 Proyecto 02 — Punto de venta (POS) paso a paso

Vas a construir la caja de Café Aroma a **pantalla completa**: se eligen productos, se arma la cuenta, se calcula el total, se ingresa con cuánto paga el cliente y se entrega el vuelto en billetes.

| Paso | Qué construís |
|---|---|
| 0 | El archivo conectado |
| 1 | Los 10 productos |
| 2 | Llevar productos a la cuenta |
| 3 | Total, quitar y nueva venta |
| 4 | Pago y vuelto |
| 5 | Billetes del vuelto |

> 🧰 **Herramientas prestadas.** Del módulo 01 usás variables, plantillas, operadores (`%`, `%=`, comparación, `&&`, `||`) y `Number`. Además aparecen temas de módulos siguientes: **funciones**, `if`, **bucles** `for`, **arreglos** y **objetos**, eventos (`onclick`, `oninput`), `textContent` e `innerHTML`. Cada uno se explica en una línea; por ahora alcanza con entender qué hace.

## 🗺️ Mapa del proyecto

```text
codigo/
├── index.html       encabezado, productos, cuenta y cobro (preparación)
├── css/
│   └── estilos.css  diseño a pantalla completa (preparación)
└── js/
    └── caja.js      toda la lógica (pasos 0 a 5)
```

| Función | Para qué sirve | Paso |
|---|---|---|
| `pintarProductos()` | Dibuja los 10 botones. | 1 |
| `agregar(i)` | Suma una unidad del producto `i`. | 2 |
| `pintarCuenta()` | Dibuja las líneas de la cuenta y el total. | 2 y 3 |
| `calcularTotal()` | Suma precio × cantidad. | 3 |
| `quitar(i)` / `nuevaVenta()` | Resta una unidad / vacía todo. | 3 |
| `pintarVuelto()` | Dice cuánto falta o cuánto devolver. | 4 y 5 |
| `pagarCon(v)` / `pagarExacto()` | Botones de pago rápido. | 5 |

## ✅ Requisitos

Un navegador (consola con **F12**) y un editor como VS Code.

## 📁 Preparación

Creá la carpeta `codigo/` con las subcarpetas `css/` y `js/`. La página y sus estilos **se escriben una sola vez**.

#### 📄 Creá `codigo/index.html`

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Punto de venta | Café Aroma</title>
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <header>
      <h1>☕ Café Aroma</h1>
      <span>Punto de venta</span>
    </header>

    <!-- Izquierda: los productos (los escribe JavaScript) -->
    <main id="productos"></main>

    <!-- Derecha: la cuenta y el cobro -->
    <aside>
      <h2>Cuenta</h2>
      <ul id="cuenta"></ul>

      <div class="total">
        <span>Total</span>
        <strong id="total">$0</strong>
      </div>

      <!-- return false: la tecla Enter no recarga la página -->
      <form onsubmit="return false">
        <label for="pago">¿Con cuánto paga?</label>
        <input id="pago" name="pago" type="number" min="0" step="1" placeholder="0" oninput="pintarVuelto()">
      </form>

      <div class="rapidos">
        <button onclick="pagarExacto()">Exacto</button>
        <button onclick="pagarCon(20)">$20</button>
        <button onclick="pagarCon(50)">$50</button>
        <button onclick="pagarCon(100)">$100</button>
      </div>

      <p id="vuelto"></p>
      <ul id="billetes"></ul>

      <button class="nueva" onclick="nuevaVenta()">Nueva venta</button>
    </aside>

    <script src="js/caja.js"></script>
  </body>
</html>
```

#### 📄 Creá `codigo/css/estilos.css`

```css
* {
  box-sizing: border-box;
}

/* Toda la pantalla: encabezado arriba, productos a la izquierda y cuenta a la derecha */
body {
  margin: 0;
  height: 100vh;
  display: grid;
  grid-template-columns: 1fr 400px;
  grid-template-rows: auto minmax(0, 1fr);
  background: #111;
  font-family: Ubuntu, system-ui, sans-serif;
  color: #fff;
}

header {
  grid-column: 1 / -1;
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 12px 20px;
  background: #117a1e;
}

h1,
h2 {
  margin: 0;
  font-size: 22px;
}

button {
  border: 1px solid #1c1c1c;
  border-radius: 8px;
  background: #373737;
  color: #fff;
  font: inherit;
  cursor: pointer;
}

button:hover {
  filter: brightness(1.25);
}

/* Los 10 productos: 5 columnas y 2 filas */
#productos {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-rows: 1fr;
  gap: 10px;
  padding: 10px;
  overflow-y: auto;
}

.producto {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-height: 130px;
  text-align: center;
}

.icono {
  font-size: 48px;
}

.producto strong {
  color: #6fe07f;
  font-size: 20px;
}

aside {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
  padding: 14px;
  overflow-y: auto;
  background: #242424;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* La lista de la cuenta crece y tiene su propio desplazamiento */
#cuenta {
  flex: 1;
  min-height: 110px;
  overflow-y: auto;
}

#cuenta li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid #373737;
}

#cuenta .nombre {
  flex: 1;
}

#cuenta button {
  width: 30px;
  height: 30px;
}

#cuenta .subtotal {
  min-width: 52px;
  text-align: right;
}

.vacia {
  color: #999;
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 10px 0;
  border-top: 2px solid #117a1e;
  font-size: 20px;
}

.total strong {
  font-size: 34px;
}

input {
  width: 100%;
  padding: 10px;
  border: 1px solid #555;
  border-radius: 8px;
  background: #1c1c1c;
  color: #fff;
  font: inherit;
  font-size: 24px;
  text-align: right;
}

.rapidos {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}

.rapidos button {
  padding: 10px 0;
}

#vuelto {
  margin: 0;
  font-size: 24px;
  font-weight: bold;
}

#billetes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}

#billetes li {
  padding: 8px;
  border-left: 8px solid #777;
  border-radius: 6px;
  background: #373737;
}

#billetes .b100 { border-left-color: #e05f9a; }
#billetes .b50 { border-left-color: #b56ad6; }
#billetes .b20 { border-left-color: #3fa7e0; }
#billetes .b10 { border-left-color: #e0704f; }
#billetes .b5 { border-left-color: #4fbf67; }
#billetes .b1 { border-left-color: #e0c04f; }

.nueva {
  flex-shrink: 0;
  padding: 12px;
  background: #a51124;
  font-weight: bold;
}

/* Pantallas medianas: menos columnas de productos */
@media (max-width: 1100px) {
  #productos {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Teléfonos: todo en una columna */
@media (max-width: 700px) {
  body {
    display: block;
    height: auto;
  }
}
```

## 🚀 Paso 0 · Conectar el archivo

Comprobamos que la página carga el `.js`.

#### 📄 Creá `codigo/js/caja.js`

```js
console.log('Caja lista');
```

▶️ Guardá y **recargá** la página (F5). La consola (F12) muestra `Caja lista`.

- [ ] Veo el mensaje.

## 🛒 Paso 1 · Los 10 productos

Guardamos los productos en un **arreglo** (lista) de **objetos**. El bucle `for` recorre la lista y arma un botón por producto con una plantilla de texto; `innerHTML` los pone en la página.

#### 📄 Reemplazá el contenido de `codigo/js/caja.js`

```js
// Los 10 productos: cada uno es un objeto dentro de una lista (arreglo)
const productos = [
  { icono: '☕', nombre: 'Café tinto', precio: 3 },
  { icono: '🥛', nombre: 'Café con leche', precio: 5 },
  { icono: '🍵', nombre: 'Aromática', precio: 4 },
  { icono: '🍫', nombre: 'Chocolate', precio: 6 },
  { icono: '🧃', nombre: 'Jugo natural', precio: 7 },
  { icono: '🥐', nombre: 'Croissant', precio: 5 },
  { icono: '🥟', nombre: 'Empanada', precio: 4 },
  { icono: '🍰', nombre: 'Porción de torta', precio: 9 },
  { icono: '🍪', nombre: 'Galleta', precio: 2 },
  { icono: '🥪', nombre: 'Sándwich', precio: 12 },
];

// Crea un botón por cada producto
function pintarProductos() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    const p = productos[i];
    html += `<button class="producto" onclick="agregar(${i})">
      <span class="icono">${p.icono}</span>
      <span>${p.nombre}</span>
      <strong>$${p.precio}</strong>
    </button>`;
  }
  document.getElementById('productos').innerHTML = html;
}

pintarProductos();
```

▶️ Guardá y **recargá** la página (F5). Aparecen 10 productos. Al pulsarlos la consola avisa `agregar is not defined`: es el paso siguiente.

- [ ] Veo los 10 productos con su precio.

## 🧾 Paso 2 · Llevar a la cuenta

`cantidades` guarda las unidades de cada producto. Al pulsar un botón, `agregar` suma 1 y `actualizar` vuelve a dibujar la cuenta.

#### 📄 Reemplazá el contenido de `codigo/js/caja.js`

```js
// Los 10 productos: cada uno es un objeto dentro de una lista (arreglo)
const productos = [
  { icono: '☕', nombre: 'Café tinto', precio: 3 },
  { icono: '🥛', nombre: 'Café con leche', precio: 5 },
  { icono: '🍵', nombre: 'Aromática', precio: 4 },
  { icono: '🍫', nombre: 'Chocolate', precio: 6 },
  { icono: '🧃', nombre: 'Jugo natural', precio: 7 },
  { icono: '🥐', nombre: 'Croissant', precio: 5 },
  { icono: '🥟', nombre: 'Empanada', precio: 4 },
  { icono: '🍰', nombre: 'Porción de torta', precio: 9 },
  { icono: '🍪', nombre: 'Galleta', precio: 2 },
  { icono: '🥪', nombre: 'Sándwich', precio: 12 },
];

// Cuántas unidades lleva el cliente de cada producto (mismo orden)
const cantidades = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// Crea un botón por cada producto
function pintarProductos() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    const p = productos[i];
    html += `<button class="producto" onclick="agregar(${i})">
      <span class="icono">${p.icono}</span>
      <span>${p.nombre}</span>
      <strong>$${p.precio}</strong>
    </button>`;
  }
  document.getElementById('productos').innerHTML = html;
}

function pintarCuenta() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    if (cantidades[i] > 0) {
      html += `<li><span class="nombre">${cantidades[i]} × ${productos[i].nombre}</span></li>`;
    }
  }
  document.getElementById('cuenta').innerHTML = html || '<li class="vacia">La cuenta está vacía.</li>';
}

function actualizar() {
  pintarCuenta();
}

function agregar(i) {
  cantidades[i] += 1;
  actualizar();
}

pintarProductos();
actualizar();
```

▶️ Guardá y **recargá** la página (F5). Pulsá varias veces `Café tinto` y una `Galleta`.

- [ ] La cuenta muestra `3 × Café tinto` si lo pulsé tres veces.

## 💲 Paso 3 · Total, quitar y nueva venta

`calcularTotal` suma precio por cantidad. Cada línea gana los botones `−` y `+` y su subtotal. `Nueva venta` pone todo en cero.

#### 📄 Reemplazá el contenido de `codigo/js/caja.js`

```js
// Los 10 productos: cada uno es un objeto dentro de una lista (arreglo)
const productos = [
  { icono: '☕', nombre: 'Café tinto', precio: 3 },
  { icono: '🥛', nombre: 'Café con leche', precio: 5 },
  { icono: '🍵', nombre: 'Aromática', precio: 4 },
  { icono: '🍫', nombre: 'Chocolate', precio: 6 },
  { icono: '🧃', nombre: 'Jugo natural', precio: 7 },
  { icono: '🥐', nombre: 'Croissant', precio: 5 },
  { icono: '🥟', nombre: 'Empanada', precio: 4 },
  { icono: '🍰', nombre: 'Porción de torta', precio: 9 },
  { icono: '🍪', nombre: 'Galleta', precio: 2 },
  { icono: '🥪', nombre: 'Sándwich', precio: 12 },
];

// Cuántas unidades lleva el cliente de cada producto (mismo orden)
const cantidades = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// Crea un botón por cada producto
function pintarProductos() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    const p = productos[i];
    html += `<button class="producto" onclick="agregar(${i})">
      <span class="icono">${p.icono}</span>
      <span>${p.nombre}</span>
      <strong>$${p.precio}</strong>
    </button>`;
  }
  document.getElementById('productos').innerHTML = html;
}

function calcularTotal() {
  let total = 0;
  for (let i = 0; i < productos.length; i += 1) {
    total += productos[i].precio * cantidades[i];
  }
  return total;
}

function pintarCuenta() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    if (cantidades[i] > 0) {
      html += `<li>
        <button onclick="quitar(${i})">−</button>
        <span>${cantidades[i]}</span>
        <button onclick="agregar(${i})">+</button>
        <span class="nombre">${productos[i].nombre}</span>
        <span class="subtotal">$${productos[i].precio * cantidades[i]}</span>
      </li>`;
    }
  }
  document.getElementById('cuenta').innerHTML = html || '<li class="vacia">La cuenta está vacía.</li>';
  document.getElementById('total').textContent = `$${calcularTotal()}`;
}

function actualizar() {
  pintarCuenta();
}

function agregar(i) {
  cantidades[i] += 1;
  actualizar();
}

function quitar(i) {
  cantidades[i] -= 1;
  actualizar();
}

function nuevaVenta() {
  for (let i = 0; i < cantidades.length; i += 1) {
    cantidades[i] = 0;
  }
  document.getElementById('pago').value = '';
  actualizar();
}

pintarProductos();
actualizar();
```

▶️ Guardá y **recargá** la página (F5). Agregá 2 cafés con leche y 1 sándwich.

- [ ] El total es `$22`.
- [ ] `−` quita una unidad y, en cero, desaparece la línea.

## 💳 Paso 4 · Cuánto paga y vuelto

`value` entrega **texto**: lo convertimos con `Number`. Según el caso, avisamos qué falta o mostramos el vuelto (`pago - total`).

#### 📄 Reemplazá el contenido de `codigo/js/caja.js`

```js
// Los 10 productos: cada uno es un objeto dentro de una lista (arreglo)
const productos = [
  { icono: '☕', nombre: 'Café tinto', precio: 3 },
  { icono: '🥛', nombre: 'Café con leche', precio: 5 },
  { icono: '🍵', nombre: 'Aromática', precio: 4 },
  { icono: '🍫', nombre: 'Chocolate', precio: 6 },
  { icono: '🧃', nombre: 'Jugo natural', precio: 7 },
  { icono: '🥐', nombre: 'Croissant', precio: 5 },
  { icono: '🥟', nombre: 'Empanada', precio: 4 },
  { icono: '🍰', nombre: 'Porción de torta', precio: 9 },
  { icono: '🍪', nombre: 'Galleta', precio: 2 },
  { icono: '🥪', nombre: 'Sándwich', precio: 12 },
];

// Cuántas unidades lleva el cliente de cada producto (mismo orden)
const cantidades = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// Crea un botón por cada producto
function pintarProductos() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    const p = productos[i];
    html += `<button class="producto" onclick="agregar(${i})">
      <span class="icono">${p.icono}</span>
      <span>${p.nombre}</span>
      <strong>$${p.precio}</strong>
    </button>`;
  }
  document.getElementById('productos').innerHTML = html;
}

function calcularTotal() {
  let total = 0;
  for (let i = 0; i < productos.length; i += 1) {
    total += productos[i].precio * cantidades[i];
  }
  return total;
}

function pintarCuenta() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    if (cantidades[i] > 0) {
      html += `<li>
        <button onclick="quitar(${i})">−</button>
        <span>${cantidades[i]}</span>
        <button onclick="agregar(${i})">+</button>
        <span class="nombre">${productos[i].nombre}</span>
        <span class="subtotal">$${productos[i].precio * cantidades[i]}</span>
      </li>`;
    }
  }
  document.getElementById('cuenta').innerHTML = html || '<li class="vacia">La cuenta está vacía.</li>';
  document.getElementById('total').textContent = `$${calcularTotal()}`;
}

function pintarVuelto() {
  const total = calcularTotal();
  const texto = document.getElementById('pago').value;
  const pago = Number(texto);
  let mensaje = '';

  if (total === 0) {
    mensaje = 'Agregá productos.';
  } else if (texto === '') {
    mensaje = 'Ingresá con cuánto paga.';
  } else if (pago < 0 || pago % 1 !== 0) {
    mensaje = 'Solo números enteros.';
  } else if (pago < total) {
    mensaje = `Faltan $${total - pago}`;
  } else {
    let resto = pago - total;
    mensaje = `Vuelto: $${resto}`;
  }

  document.getElementById('vuelto').textContent = mensaje;
}

function actualizar() {
  pintarCuenta();
  pintarVuelto();
}

function agregar(i) {
  cantidades[i] += 1;
  actualizar();
}

function quitar(i) {
  cantidades[i] -= 1;
  actualizar();
}

function nuevaVenta() {
  for (let i = 0; i < cantidades.length; i += 1) {
    cantidades[i] = 0;
  }
  document.getElementById('pago').value = '';
  actualizar();
}

pintarProductos();
actualizar();
```

▶️ Guardá y **recargá** la página (F5). Con un total de `$22`, escribí `20` y después `50`.

- [ ] Con 20 dice `Faltan $2`.
- [ ] Con 50 dice `Vuelto: $28`.

## 💵 Paso 5 · Los billetes del vuelto

Repartimos el vuelto de mayor a menor: `(resto - resto % billete) / billete` dice cuántos caben y `resto %= billete` deja lo que falta. Los botones rápidos completan el pago.

#### 📄 Reemplazá el contenido de `codigo/js/caja.js`

```js
// Los 10 productos: cada uno es un objeto dentro de una lista (arreglo)
const productos = [
  { icono: '☕', nombre: 'Café tinto', precio: 3 },
  { icono: '🥛', nombre: 'Café con leche', precio: 5 },
  { icono: '🍵', nombre: 'Aromática', precio: 4 },
  { icono: '🍫', nombre: 'Chocolate', precio: 6 },
  { icono: '🧃', nombre: 'Jugo natural', precio: 7 },
  { icono: '🥐', nombre: 'Croissant', precio: 5 },
  { icono: '🥟', nombre: 'Empanada', precio: 4 },
  { icono: '🍰', nombre: 'Porción de torta', precio: 9 },
  { icono: '🍪', nombre: 'Galleta', precio: 2 },
  { icono: '🥪', nombre: 'Sándwich', precio: 12 },
];

// Denominaciones disponibles, de mayor a menor
const billetes = [100, 50, 20, 10, 5, 1];

// Cuántas unidades lleva el cliente de cada producto (mismo orden)
const cantidades = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

// Crea un botón por cada producto
function pintarProductos() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    const p = productos[i];
    html += `<button class="producto" onclick="agregar(${i})">
      <span class="icono">${p.icono}</span>
      <span>${p.nombre}</span>
      <strong>$${p.precio}</strong>
    </button>`;
  }
  document.getElementById('productos').innerHTML = html;
}

function calcularTotal() {
  let total = 0;
  for (let i = 0; i < productos.length; i += 1) {
    total += productos[i].precio * cantidades[i];
  }
  return total;
}

function pintarCuenta() {
  let html = '';
  for (let i = 0; i < productos.length; i += 1) {
    if (cantidades[i] > 0) {
      html += `<li>
        <button onclick="quitar(${i})">−</button>
        <span>${cantidades[i]}</span>
        <button onclick="agregar(${i})">+</button>
        <span class="nombre">${productos[i].nombre}</span>
        <span class="subtotal">$${productos[i].precio * cantidades[i]}</span>
      </li>`;
    }
  }
  document.getElementById('cuenta').innerHTML = html || '<li class="vacia">La cuenta está vacía.</li>';
  document.getElementById('total').textContent = `$${calcularTotal()}`;
}

function pintarVuelto() {
  const total = calcularTotal();
  const texto = document.getElementById('pago').value;
  const pago = Number(texto);
  let mensaje = '';
  let lista = '';

  if (total === 0) {
    mensaje = 'Agregá productos.';
  } else if (texto === '') {
    mensaje = 'Ingresá con cuánto paga.';
  } else if (pago < 0 || pago % 1 !== 0) {
    mensaje = 'Solo números enteros.';
  } else if (pago < total) {
    mensaje = `Faltan $${total - pago}`;
  } else {
    let resto = pago - total;
    mensaje = `Vuelto: $${resto}`;

    // De mayor a menor: cuántos caben de cada billete
    for (const billete of billetes) {
      const cuantos = (resto - resto % billete) / billete;
      const tipo = (billete === 1 && 'moneda') || 'billete';
      if (cuantos > 0) {
        lista += `<li class="b${billete}">${cuantos} × ${tipo} de $${billete}</li>`;
      }
      resto %= billete;
    }
  }

  document.getElementById('vuelto').textContent = mensaje;
  document.getElementById('billetes').innerHTML = lista;
}

function actualizar() {
  pintarCuenta();
  pintarVuelto();
}

function agregar(i) {
  cantidades[i] += 1;
  actualizar();
}

function quitar(i) {
  cantidades[i] -= 1;
  actualizar();
}

function nuevaVenta() {
  for (let i = 0; i < cantidades.length; i += 1) {
    cantidades[i] = 0;
  }
  document.getElementById('pago').value = '';
  actualizar();
}

function pagarCon(valor) {
  document.getElementById('pago').value = valor;
  pintarVuelto();
}

function pagarExacto() {
  pagarCon(calcularTotal());
}

pintarProductos();
actualizar();
```

▶️ Guardá y **recargá** la página (F5). Repetí la venta de `$22` y pulsá `$50`.

- [ ] El vuelto es 1 billete de 20, 1 de 5 y 3 monedas de 1.

## 🧪 Casos de prueba

Con el código terminado, empezando cada vez con `Nueva venta`:

| Productos | Total | Paga | Resultado |
|---|---|---|---|
| 2 café con leche + 1 sándwich | $22 | 50 | Vuelto $28: 1×20, 1×5, 3×1 |
| 1 café tinto | $3 | 100 | Vuelto $97: 1×50, 2×20, 1×5, 2×1 |
| 1 porción de torta + 1 galleta | $11 | Exacto | Vuelto $0 |
| 1 jugo natural | $7 | 5 | Faltan $2 |
| 1 jugo natural | $7 | 10.5 | Solo números enteros. |
| (ninguno) | $0 | 20 | Agregá productos. |

## 🆘 Si algo falla

| Síntoma | Causa probable |
|---|---|
| Se ve sin diseño | La ruta `css/estilos.css` no coincide. |
| No aparecen los productos | `caja.js` no cargó o tiene un error: mirá la consola. |
| `... is not defined` | Estás en un paso anterior al que crea esa función. |
| `Identifier '...' has already been declared` | Pegaste el código debajo del anterior: hay que **reemplazarlo**. |

## 🏁 Retos

1. Agregá dos productos (recordá sumar su `0` en `cantidades`).
2. Aplicá un 10 % de descuento a las ventas de $50 o más.
3. Guardá y mostrá cuánto se vendió en todo el día.
4. Mostrá el recibo al terminar la venta.

## 💻 Código terminado

Está en [`codigo/`](codigo/): [`index.html`](codigo/index.html), [`css/estilos.css`](codigo/css/estilos.css) y [`js/caja.js`](codigo/js/caja.js).
