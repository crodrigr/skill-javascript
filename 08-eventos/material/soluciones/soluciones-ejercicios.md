# 🔑 Soluciones — Ejercicios de la Clase 08 (material docente)

No compartir este archivo con los estudiantes. Cada solución se ejecutó en Chrome sobre el HTML y el CSS del ejercicio (las de animación, en tiempo real, dos veces): pasa `validar_js.py --nivel 8` (sintaxis y alcance) y produce la salida indicada. Los eventos de la verificación se provocaron por código (clics, teclas y envíos).

---

## 🟢 Básico 01 — Tres formas de asociar un manejador

```js
function pedir(producto) {
  console.log('Pedido: ' + producto);
}

const dos = document.getElementById('dos');
const tres = document.getElementById('tres');

console.log('Tipo de onclick en el botón uno: ' + typeof document.getElementById('uno').onclick);

dos.onclick = () => pedir('Té');
dos.onclick = () => pedir('Té con limón');

tres.addEventListener('click', () => pedir('Galleta'));
tres.addEventListener('click', () => console.log('Segundo manejador del botón tres'));
```

**Salida:**

```text
Tipo de onclick en el botón uno: function
Pedido: Café
Pedido: Té con limón
Pedido: Galleta
Segundo manejador del botón tres
```

**Respuesta.** Porque la propiedad `onclick` guarda **un solo manejador**: la segunda asignación reemplaza a la primera. Con `addEventListener` los manejadores **se acumulan** y se ejecutan en el orden en que se registraron.

---

## 🟢 Básico 02 — Ratón y teclado

```js
const buscar = document.getElementById('buscar');
const zona = document.getElementById('zona');

buscar.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    console.log('Buscando: ' + buscar.value);
  } else if (e.key === 'Escape') {
    buscar.value = '';
    console.log('Búsqueda borrada');
  }
});

zona.addEventListener('mousedown', (e) => {
  const boton = e.button === 2 ? 'derecho' : 'izquierdo';
  console.log('Botón ' + boton + ' en (' + e.clientX + ', ' + e.clientY + ')');
});
```

**Salida:**

```text
Buscando: café
Búsqueda borrada
Botón izquierdo en (40, 25)
Botón derecho en (90, 60)
```

**Respuesta.** `key` es el **valor** de la tecla (`'Enter'`, `'a'`) y cambia con el idioma y con Shift; `code` es la **tecla física** (`'KeyA'`) y no cambia. Para Enter se compara `e.key === 'Enter'`.

---

## 🟢 Básico 03 — Un evento propio con datos

```js
const tienda = document.getElementById('tienda');
const estado = document.getElementById('estado');

tienda.addEventListener('tienda-abierta', (evento) => {
  estado.textContent = 'Abierta desde las ' + evento.detail.hora;
  console.log('Evento: ' + evento.type + ' → ' + estado.textContent);
});

document.getElementById('abrir').addEventListener('click', () => {
  tienda.dispatchEvent(new CustomEvent('tienda-abierta', { detail: { hora: '09:00' } }));
});
```

**Salida:**

```text
Evento: tienda-abierta → Abierta desde las 09:00
```

**Respuesta.** Porque hay que **enviar un dato** (la hora) con el evento: `CustomEvent` tiene la propiedad `detail`; `Event` no.

---

## 🟡 Intermedio 01 — Parámetros, once y removeEventListener

```js
const total = document.getElementById('total');
const botones = document.querySelectorAll('.pedir');
let suma = 0;
let manejadorTe = null;

for (const boton of botones) {
  const nombre = boton.dataset.nombre;
  const precio = Number(boton.dataset.precio);
  const pedir = () => {
    suma = suma + precio;
    total.textContent = suma;
    console.log('Pedido: ' + nombre + ' → total $' + suma);
  };
  boton.addEventListener('click', pedir);
  if (nombre === 'Té') {
    manejadorTe = { boton: boton, pedir: pedir };
  }
}

document.getElementById('menu').addEventListener('click', () => console.log('¡Primer pedido de la jornada!'), { once: true });

document.getElementById('agotar').addEventListener('click', () => {
  manejadorTe.boton.removeEventListener('click', manejadorTe.pedir);
  manejadorTe.boton.textContent = 'Agotado';
  console.log('Té agotado');
});
```

**Salida:**

```text
Pedido: Café → total $4.5
¡Primer pedido de la jornada!
Pedido: Té → total $7.7
Té agotado
Pedido: Galleta → total $9.5
```

**Respuesta.** Porque `removeEventListener` compara **la referencia** de la función: una flecha escrita de nuevo es **otra función** aunque tenga el mismo texto, así que no coincide y no quita nada.

---

## 🟡 Intermedio 02 — Validar un formulario con preventDefault

```js
const form = document.getElementById('pedido');
const producto = document.getElementById('producto');
const cantidad = document.getElementById('cantidad');
const error = document.getElementById('error');
const lista = document.getElementById('lista');

producto.addEventListener('input', () => {
  error.textContent = '';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = producto.value.trim();
  const unidades = Number(cantidad.value);
  if (nombre === '') {
    error.textContent = 'Escribí un producto';
  } else if (unidades < 1 || unidades > 10) {
    error.textContent = 'La cantidad va de 1 a 10';
  } else {
    const item = document.createElement('li');
    item.textContent = nombre + ' × ' + unidades;
    lista.append(item);
    form.reset();
    error.textContent = '';
    console.log('Agregado: ' + item.textContent);
    return;
  }
  console.log('Error: ' + error.textContent);
});
```

**Salida:**

```text
Error: Escribí un producto
Error: La cantidad va de 1 a 10
Agregado: Té × 2
```

**Respuesta.** El navegador **enviaría el formulario** y recargaría la página (se perdería el estado). El valor de un campo es siempre **texto**: para comparar con números (1 y 10) hay que convertirlo con `Number`.

---

## 🟡 Intermedio 03 — Fases y propagación

```js
const a = document.getElementById('a');
const b = document.getElementById('b');

a.addEventListener('click', () => console.log('a (captura)'), true);
b.addEventListener('click', () => console.log('b (captura)'), true);

for (const id of ['c1', 'c2']) {
  document.getElementById(id).addEventListener('click', (e) => {
    console.log(e.target.id + ' (destino, fase ' + e.eventPhase + ')');
  });
}

b.addEventListener('click', (e) => {
  console.log('b (burbujeo, fase ' + e.eventPhase + ')');
  if (e.target.dataset.detener === 'si') {
    e.stopPropagation();
    console.log('b detuvo la propagación');
  }
});

a.addEventListener('click', () => console.log('a (burbujeo)'));
```

**Salida:**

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

**Respuesta.** Porque `a (captura)` ocurre **antes** de llegar al botón (fase de captura) y `stopPropagation()` se llama después, en `b`, durante el burbujeo: detiene el viaje de **subida** hacia `a`, pero no puede deshacer lo que ya ocurrió.

---

## 🔴 Desafío 01 — Caja que cierra y reabre

```js
const cantidad = document.getElementById('cantidad');
const total = document.getElementById('total');
const manejadores = [];
let pedidos = 0;
let suma = 0;

for (const boton of document.querySelectorAll('.pedir')) {
  const nombre = boton.dataset.nombre;
  const precio = Number(boton.dataset.precio);
  manejadores.push({
    boton: boton,
    pedir: () => {
      pedidos = pedidos + 1;
      suma = Math.round((suma + precio) * 100) / 100;
      cantidad.textContent = pedidos;
      total.textContent = suma;
      console.log('Pedido: ' + nombre + ' → ' + pedidos + ' pedidos, total $' + suma);
    }
  });
}

function abrir() {
  for (const m of manejadores) {
    m.boton.addEventListener('click', m.pedir);
  }
  console.log('Caja abierta');
}

function cerrar() {
  for (const m of manejadores) {
    m.boton.removeEventListener('click', m.pedir);
  }
  console.log('Caja cerrada');
}

document.getElementById('cerrar').addEventListener('click', cerrar);
document.getElementById('reabrir').addEventListener('click', abrir);
abrir();
```

**Salida:**

```text
Caja abierta
```

**Caso A** (pedir Café y Té.) — salida:

```text
Caja abierta
Pedido: Café → 1 pedidos, total $4.5
Pedido: Té → 2 pedidos, total $7.7
```

**Caso B** (cerrar, intentar pedir Galleta, reabrir y pedir Galleta.) — salida:

```text
Caja abierta
Caja cerrada
Caja abierta
Pedido: Galleta → 1 pedidos, total $1.8
```

**Caso C** (reabrir dos veces seguidas (sin cerrar) y pedir Café una sola vez.) — salida:

```text
Caja abierta
Caja abierta
Caja abierta
Pedido: Café → 1 pedidos, total $4.5
```

**Respuesta.** Porque `addEventListener` ignora un registro **repetido** de la **misma función** (mismo tipo y mismas opciones). Si `abrir()` creara una flecha nueva cada vez, serían funciones distintas y cada clic ejecutaría **todas**: el pedido se duplicaría.

---

## 🔴 Desafío 02 — Buscador del menú

```js
const filtro = document.getElementById('filtro');
const estado = document.getElementById('estado');
const visibles = document.getElementById('visibles');
const filas = document.querySelectorAll('#menu li');

function filtrar() {
  const texto = filtro.value.trim().toLowerCase();
  let cuenta = 0;
  for (const fila of filas) {
    const coincide = fila.textContent.toLowerCase().includes(texto);
    fila.hidden = !coincide;
    if (coincide) {
      cuenta = cuenta + 1;
    }
  }
  visibles.textContent = cuenta;
  console.log('Filtro "' + texto + '" → visibles: ' + cuenta);
}

filtro.addEventListener('input', filtrar);

filtro.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    filtro.value = '';
    filtrar();
  }
});

document.getElementById('buscador').addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('Búsqueda enviada: ' + filtro.value);
});

window.addEventListener('offline', () => {
  estado.textContent = 'Sin conexión';
  console.log('Estado: ' + estado.textContent);
});

window.addEventListener('online', () => {
  estado.textContent = 'Conectado';
  console.log('Estado: ' + estado.textContent);
});
```

**Salida:**

```text
```

**Caso A** (escribir `té` y luego `té v`.) — salida:

```text
Filtro "té" → visibles: 2
Filtro "té v" → visibles: 1
```

**Caso B** (escribir `galleta` y pulsar Escape.) — salida:

```text
Filtro "galleta" → visibles: 1
Filtro "" → visibles: 5
```

**Caso C** (enviar el formulario con `café`, quedarse sin conexión y recuperarla.) — salida:

```text
Búsqueda enviada: café
Estado: Sin conexión
Estado: Conectado
```

**Respuesta.** `offline` y `online` se escuchan en **`window`**. `submit` lo emite el **formulario** (también cuando se envía con Enter, sin pulsar ningún botón), por eso se escucha en él.

---

## 🔴 Desafío 03 — Lista de tareas con eventos propios

```js
const tareas = document.getElementById('tareas');
const texto = document.getElementById('texto');
const resumen = document.getElementById('resumen');

function emitir(tipo, detalle, cancelable) {
  return tareas.dispatchEvent(new CustomEvent(tipo, { detail: detalle, bubbles: true, cancelable: cancelable === true }));
}

function actualizar() {
  const total = tareas.children.length;
  const hechas = tareas.querySelectorAll('.hecha').length;
  resumen.textContent = hechas + ' de ' + total + ' tareas hechas';
  console.log('Resumen: ' + resumen.textContent);
}

document.getElementById('nueva').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = texto.value.trim();
  if (nombre === '') {
    console.log('Tarea vacía: se ignora');
    return;
  }
  const fila = document.createElement('li');
  fila.innerHTML = nombre + ' <button class="hecho">Hecha</button> <button class="borrar">Borrar</button>';
  tareas.append(fila);
  texto.value = '';
  console.log('Agregada: ' + nombre);
  actualizar();
});

tareas.addEventListener('click', (e) => {
  const fila = e.target.closest('li');
  if (fila === null) {
    return;
  }
  const nombre = fila.firstChild.textContent.trim();
  if (e.target.closest('.hecho') !== null) {
    fila.classList.toggle('hecha');
    emitir('tarea-cambiada', { nombre: nombre, hecha: fila.classList.contains('hecha') });
  } else if (e.target.closest('.borrar') !== null) {
    if (emitir('tarea-borrada', { nombre: nombre, hecha: fila.classList.contains('hecha') }, true)) {
      fila.remove();
      actualizar();
    }
  }
});

tareas.addEventListener('tarea-cambiada', (e) => {
  console.log('Tarea ' + (e.detail.hecha ? 'hecha' : 'pendiente') + ': ' + e.detail.nombre);
  actualizar();
});

tareas.addEventListener('tarea-borrada', (e) => {
  if (!e.detail.hecha) {
    e.preventDefault();
    console.log('No se borra una tarea pendiente: ' + e.detail.nombre);
  } else {
    console.log('Borrada: ' + e.detail.nombre);
  }
});

actualizar();
```

**Salida:**

```text
Resumen: 0 de 1 tareas hechas
```

**Caso A** (agregar `Comprar leche` y marcarla como hecha.) — salida:

```text
Resumen: 0 de 1 tareas hechas
Agregada: Comprar leche
Resumen: 0 de 2 tareas hechas
Tarea hecha: Comprar leche
Resumen: 1 de 2 tareas hechas
```

**Caso B** (intentar borrar la tarea pendiente, marcarla como hecha y borrarla.) — salida:

```text
Resumen: 0 de 1 tareas hechas
No se borra una tarea pendiente: Abrir la caja
Tarea hecha: Abrir la caja
Resumen: 1 de 1 tareas hechas
Borrada: Abrir la caja
Resumen: 0 de 0 tareas hechas
```

**Caso C** (enviar una tarea vacía y marcar y desmarcar la primera.) — salida:

```text
Resumen: 0 de 1 tareas hechas
Tarea vacía: se ignora
Tarea hecha: Abrir la caja
Resumen: 1 de 1 tareas hechas
Tarea pendiente: Abrir la caja
Resumen: 0 de 1 tareas hechas
```

**Respuesta.** Porque el manejador está en **`#tareas`** (el padre) y los clics **burbujean** desde los botones nuevos: con `e.target.closest(…)` se identifica el botón. Eso es la **delegación**.
