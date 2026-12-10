# 📒 Proyecto 01 — Boletín de estudiantes con promesas

Un proyecto **corto** para entender **qué problema resuelven las promesas y `async/await`**.

Para armar el boletín de un estudiante hacen falta **dos viajes al «servidor»**, uno después del otro: primero se **busca al estudiante** y después se **piden sus notas**. Cada viaje tarda 1 segundo y el primero puede fallar (si el id no existe). Vas a resolver lo mismo de tres maneras y comparar:

- 🌀 **Callbacks:** funciona, pero cada paso queda **anidado** dentro del anterior y el error se revisa en cada nivel.
- 🔗 **Promesas con `.then()`:** los pasos quedan **en fila** y los errores van a **un solo `.catch()`**.
- ✨ **`async/await`:** se lee **como código normal**, de arriba hacia abajo, con `try/catch`.

Al final, con **`Promise.all`**, vas a pedir las notas de todos a la vez y ver que tarda 1 s en lugar de 4 s.

![Vista del proyecto terminado: campo de id, botones de las tres formas, botones para todos los estudiantes y la lista de boletines](img/vista-final.png)

| Paso | Qué construís | Lo que practicás |
|---|---|---|
| 1 | Datos y funciones para mostrar | (repaso) arreglo, `Map`, `for...of` |
| 2 | 🌀 El problema: callbacks anidados | callbacks «error primero» uno dentro de otro |
| 3 | 🔗 Funciones que devuelven una promesa | `new Promise`, `resolve`, `reject`, `.then()`, `.catch()` |
| 4 | ✨ Lo mismo con `async/await` | `async`, `await`, `try/catch/finally` |
| 5 | 🐢 Uno por uno o 🚀 todos a la vez | `await` en un `for...of` frente a `Promise.all` |

> 🧰 **Herramientas prestadas.** `getElementById`, `innerHTML`, `textContent` y los eventos escritos en el HTML (`onclick`, `onsubmit`) se estudian en los módulos siguientes. El «servidor» se simula con `setTimeout`, como en el módulo 04: en una aplicación real sería un pedido por internet.

## 📁 Preparación

```text
codigo/
├── index.html
├── css/
│   └── estilos.css
└── js/
    └── boletin.js   ← acá trabajás en cada paso
```

#### 📄 `codigo/index.html`

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Boletín con promesas</title>
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <h1>📒 Boletín de estudiantes</h1>
    <p>Cada viaje al «servidor» tarda <strong>1 segundo</strong>. Para un boletín hacen falta dos: buscar al estudiante y pedir sus notas.</p>

    <h2>Un estudiante (ids del 1 al 4)</h2>
    <!-- return false: Enter no recarga la página -->
    <form class="botones" onsubmit="verConAwait(); return false">
      <input id="id-buscado" name="id" type="number" min="1" value="1">
      <button type="button" class="callbacks" onclick="verConCallbacks()">🌀 Callbacks</button>
      <button type="button" class="then" onclick="verConThen()">🔗 .then()</button>
      <button type="button" onclick="verConAwait()">✨ async/await</button>
    </form>

    <h2>Todos los estudiantes</h2>
    <div class="botones">
      <button type="button" class="callbacks" onclick="verUnoPorUno()">🐢 Uno por uno</button>
      <button type="button" onclick="verTodos()">🚀 Todos a la vez</button>
    </div>

    <p id="estado" class="estado">Elegí un id y una forma de pedir el boletín.</p>
    <ul id="lista"></ul>

    <script src="js/boletin.js"></script>
  </body>
</html>
```

#### 🎨 `codigo/css/estilos.css`

Copialo tal cual.

```css
body {
  font-family: system-ui, sans-serif;
  max-width: 620px;
  margin: 2rem auto;
  padding: 0 1rem;
  background: #f5f7fb;
  color: #1f2937;
}

h2 {
  font-size: 1rem;
  color: #475569;
}

.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
}

button,
input {
  flex: 1;
  padding: 0.6rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
}

input {
  max-width: 70px;
  border: 1px solid #cbd5e1;
}

button {
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

button.callbacks {
  background: #b45309;
}

button.then {
  background: #0f766e;
}

.estado {
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  background: #e0e7ff;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 0.5rem;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  background: white;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
}
```

## 1️⃣ Paso 1 · Los datos del «servidor» y cómo mostrarlos

Los estudiantes están en un arreglo y sus notas en un **`Map`** aparte (clave: el id). Por eso el boletín necesita dos viajes. `DEMORA` es lo que tarda cada viaje.

Las demás funciones son ayudantes: `segundos(inicio)` mide cuánto tardó algo, `leerId()` lee el campo y `mostrarBoletin` agrega una fila a la lista.

#### ✍️ Escribí en `js/boletin.js`

```js
// ─── Paso 1 · Los datos del «servidor» y cómo mostrarlos ──────

const estudiantes = [
  { id: 1, nombre: 'Ana' },
  { id: 2, nombre: 'Bruno' },
  { id: 3, nombre: 'Carla' },
  { id: 4, nombre: 'Diego' },
];

// Las notas están aparte: hay que pedirlas en un segundo viaje
const notasPorId = new Map([
  [1, [4.5, 4.0, 4.8]],
  [2, [3.0, 2.5, 2.9]],
  [3, [3.9, 4.1, 3.6]],
  [4, [4.2, 3.8, 4.4]],
]);

const DEMORA = 1000; // Cada viaje al servidor tarda 1 segundo

function promedio(notas) {
  let suma = 0;
  for (const nota of notas) {
    suma += nota;
  }
  return suma / notas.length;
}

// Segundos que pasaron desde "inicio", con un decimal
function segundos(inicio) {
  return ((Date.now() - inicio) / 1000).toFixed(1);
}

function leerId() {
  return Number(document.getElementById('id-buscado').value);
}

function mostrarEstado(texto) {
  document.getElementById('estado').textContent = texto;
}

function limpiar() {
  document.getElementById('lista').innerHTML = '';
}

function mostrarBoletin(estudiante, notas) {
  const prom = promedio(notas);
  const marca = prom >= 3 ? '✅' : '❌';
  document.getElementById('lista').innerHTML +=
    `<li>${marca} <strong>${estudiante.nombre}</strong> · notas ${notas.join(', ')} · promedio ${prom.toFixed(1)}</li>`;
}
```

**🔍 Probá:** abrí `index.html`. Todavía no pasa nada al tocar los botones; en la consola (**F12**) podés escribir `mostrarBoletin(estudiantes[0], notasPorId.get(1))` para ver una fila.

## 2️⃣ Paso 2 · 🌀 El problema: callbacks anidados

Con lo del módulo 04, cada viaje recibe un callback «error primero». Como el segundo viaje necesita el resultado del primero, **tiene que ir adentro** de su callback.

#### ✍️ Pegá al final del archivo

```js
// ─── Paso 2 · El problema: callbacks anidados ─────────────────

function buscarConCallback(id, alTerminar) {
  setTimeout(() => {
    const estudiante = estudiantes.find((e) => e.id === id);
    if (estudiante === undefined) {
      alTerminar(new Error(`No existe un estudiante con id ${id}`));
      return;
    }
    alTerminar(null, estudiante);
  }, DEMORA);
}

function notasConCallback(id, alTerminar) {
  setTimeout(() => {
    alTerminar(null, notasPorId.get(id));
  }, DEMORA);
}

function verConCallbacks() {
  const id = leerId();
  const inicio = Date.now();
  limpiar();
  mostrarEstado('🌀 Buscando al estudiante…');

  buscarConCallback(id, (error, estudiante) => {
    if (error !== null) {
      mostrarEstado(`❌ ${error.message}`);
      return;
    }
    mostrarEstado(`🌀 Encontré a ${estudiante.nombre}, pido sus notas…`);

    notasConCallback(id, (error2, notas) => {
      if (error2 !== null) {
        mostrarEstado(`❌ ${error2.message}`);
        return;
      }
      mostrarBoletin(estudiante, notas);
      mostrarEstado(`🌀 Listo en ${segundos(inicio)} s, con callbacks anidados`);
    });
  });
}
```

**🔍 Probá:** con el id **3** tocá **🌀 Callbacks**: a 1 s dice «Encontré a Carla…» y a 2 s aparece el boletín. Con el id **9** aparece el error.

Funciona, pero fijate en la **forma** de `verConCallbacks`:

```text
buscarConCallback(id, (error, estudiante) => {
  if (error) …                         ← revisar el error
  notasConCallback(id, (error2, notas) => {
    if (error2) …                      ← revisar el error otra vez
    mostrarBoletin(…)
  });                                  ← y si hubiera un tercer paso,
});                                       otro nivel más hacia la derecha
```

Cada paso nuevo agrega **un nivel de sangría** y **otro `if` para el error**. Con tres o cuatro pasos el código se vuelve una pirámide difícil de leer (se la conoce como *callback hell*). **Ese es el problema que resuelven las promesas.**

## 3️⃣ Paso 3 · 🔗 Funciones que devuelven una promesa

Una **promesa** es un objeto que representa un resultado **que todavía no llegó**. La función ya no recibe un callback: **devuelve** la promesa enseguida, y la promesa se cumple más tarde.

- `new Promise((resolve, reject) => { … })` crea la promesa.
- `resolve(valor)` la **cumple** con un resultado.
- `reject(new Error(…))` la **rechaza** con un error.

Quien la recibe usa `.then()` para el resultado y `.catch()` para el error.

#### ✍️ Pegá al final del archivo

```js
// ─── Paso 3 · Funciones que devuelven una promesa ─────────────

function buscarEstudiante(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const estudiante = estudiantes.find((e) => e.id === id);
      if (estudiante === undefined) {
        reject(new Error(`No existe un estudiante con id ${id}`));
        return;
      }
      resolve(estudiante);
    }, DEMORA);
  });
}

function pedirNotas(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(notasPorId.get(id));
    }, DEMORA);
  });
}

function verConThen() {
  const id = leerId();
  const inicio = Date.now();
  let estudiante; // Se guarda para usarlo en el segundo .then
  limpiar();
  mostrarEstado('🔗 Buscando al estudiante…');

  buscarEstudiante(id)
    .then((encontrado) => {
      estudiante = encontrado;
      mostrarEstado(`🔗 Encontré a ${encontrado.nombre}, pido sus notas…`);
      return pedirNotas(id); // Devolver la promesa conecta el siguiente .then
    })
    .then((notas) => {
      mostrarBoletin(estudiante, notas);
      mostrarEstado(`🔗 Listo en ${segundos(inicio)} s, con una cadena de .then()`);
    })
    .catch((error) => {
      mostrarEstado(`❌ ${error.message}`); // Un solo lugar para los errores
    });
}
```

**🔍 Probá:** con los ids **3** y **9** tocá **🔗 .then()**. Hace lo mismo que con callbacks, pero mirá la forma:

- Los pasos están **en fila**, todos al mismo nivel: `.then(…).then(…).catch(…)`.
- El `return pedirNotas(id)` es la clave: **devolver** la promesa hace que el siguiente `.then` espere su resultado.
- Hay **un solo `.catch()`**: atrapa el error de cualquier paso de la cadena.

> ⚠️ Si te olvidás el `return`, el segundo `.then` no espera las notas y recibe `undefined`.

## 4️⃣ Paso 4 · ✨ Lo mismo con `async/await`

`async/await` usa **las mismas promesas** del paso 3, pero se escribe como código común:

- `async` delante de la función permite usar `await` adentro.
- `await promesa` **pausa esa función** hasta que la promesa se cumple y entrega el valor. **La página no se congela**: solo espera esta función.
- Si la promesa se rechaza, el error salta al **`catch`**. El **`finally`** se ejecuta siempre, haya salido bien o mal.

#### ✍️ Pegá al final del archivo

```js
// ─── Paso 4 · Lo mismo con async/await ────────────────────────

async function verConAwait() {
  const id = leerId();
  const inicio = Date.now();
  limpiar();
  mostrarEstado('✨ Buscando al estudiante…');

  try {
    const estudiante = await buscarEstudiante(id); // Espera sin bloquear la página
    mostrarEstado(`✨ Encontré a ${estudiante.nombre}, pido sus notas…`);
    const notas = await pedirNotas(id);
    mostrarBoletin(estudiante, notas);
    mostrarEstado(`✨ Listo en ${segundos(inicio)} s, con async/await`);
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`);
  } finally {
    console.log(`✨ El pedido del id ${id} terminó (bien o mal)`);
  }
}
```

**🔍 Probá:** con los ids **3** y **9** tocá **✨ async/await** (o apretá Enter en el campo). Mirá la consola: el `finally` escribe su mensaje en los dos casos.

### 🆚 Las tres formas, lado a lado

| | 🌀 Callbacks | 🔗 `.then()` | ✨ `async/await` |
|---|---|---|---|
| Forma del código | Anidado, hacia la derecha | En fila | De arriba hacia abajo |
| Pasar el resultado al paso siguiente | Queda a mano, por estar adentro | Variable `let` afuera o `return` | Una `const` común |
| Errores | Un `if` en cada nivel | Un solo `.catch()` | Un solo `try/catch` |
| Tiempo | 2 s | 2 s | 2 s |

Las tres tardan lo mismo: las promesas **no hacen más rápido** el código, lo hacen **más fácil de leer y de mantener**.

## 5️⃣ Paso 5 · 🐢 Uno por uno o 🚀 todos a la vez

Para ver los boletines de los 4 estudiantes hay que pedir 4 veces las notas. Los pedidos **no dependen entre sí**, así que hay dos formas de hacerlo:

- 🐢 `await` dentro de un `for...of`: cada pedido **espera al anterior** → 4 × 1 s.
- 🚀 Lanzar todos los pedidos **sin esperar**, guardar las promesas en un arreglo y esperarlas juntas con **`Promise.all`** → 1 s. El resultado es un arreglo con las notas **en el mismo orden** que los pedidos.

#### ✍️ Pegá al final del archivo

```js
// ─── Paso 5 · Uno por uno o todos a la vez ────────────────────

async function verUnoPorUno() {
  const inicio = Date.now();
  limpiar();
  mostrarEstado('🐢 Pidiendo las notas de a una…');

  for (const estudiante of estudiantes) {
    const notas = await pedirNotas(estudiante.id); // Espera antes del siguiente
    mostrarBoletin(estudiante, notas);
  }
  mostrarEstado(`🐢 ${estudiantes.length} boletines en ${segundos(inicio)} s: cada pedido esperó al anterior`);
}

async function verTodos() {
  const inicio = Date.now();
  limpiar();
  mostrarEstado('🚀 Pidiendo las notas de todos a la vez…');

  // Se lanzan todos los pedidos sin esperar: quedan las promesas en la lista
  const pedidos = [];
  for (const estudiante of estudiantes) {
    pedidos.push(pedirNotas(estudiante.id));
  }

  // Promise.all espera a que lleguen todas; el resultado respeta el orden
  const todasLasNotas = await Promise.all(pedidos);
  for (let i = 0; i < estudiantes.length; i++) {
    mostrarBoletin(estudiantes[i], todasLasNotas[i]);
  }
  mostrarEstado(`🚀 ${estudiantes.length} boletines en ${segundos(inicio)} s: los pedidos viajaron juntos`);
}
```

**🔍 Probá:** tocá **🐢 Uno por uno** (las filas aparecen de a una, ~4 s) y después **🚀 Todos a la vez** (aparecen juntas, ~1 s).

> 💡 Usá `Promise.all` cuando los pedidos son **independientes**. Si uno necesita el resultado del otro (como buscar al estudiante y después sus notas), tienen que ir uno detrás del otro.

## ✅ Código final

Si algo no anda, compará con [`codigo/js/boletin.js`](codigo/js/boletin.js) y mirá los errores en la consola (**F12**).

## 📝 Para repasar

1. ¿Por qué en el paso 2 `notasConCallback` tiene que estar **adentro** del callback de `buscarConCallback`?
2. ¿Qué pasa en `verConThen` si borrás el `return` de `return pedirNotas(id)`?
3. Con el id 9, ¿por qué `pedirNotas` nunca se llega a ejecutar en `verConAwait`?
4. ¿Por qué 🚀 tarda 1 s y 🐢 tarda 4 s si los dos piden lo mismo?

## 🚀 Retos

1. **Un tercer viaje:** agregá una función `pedirCurso(id)` que devuelva una promesa con el curso del estudiante (un `Map` nuevo). Sumala a `verConAwait` y mostrá el curso en el boletín. Después intentá agregarla a `verConCallbacks`: ¿cuántos niveles quedan?
2. **Notas que fallan:** hacé que `pedirNotas` rechace con un `Error` si el id es 4. Probá `verConAwait` con el id 4 y después **🚀 Todos a la vez**: ¿qué pasa con `Promise.all` si una sola promesa falla?
3. **Con `try/catch` en todos:** agregá un `try/catch` a `verTodos` para mostrar ese error en el estado.
