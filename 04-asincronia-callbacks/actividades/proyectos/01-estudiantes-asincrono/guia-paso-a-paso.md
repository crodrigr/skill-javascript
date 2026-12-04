# ⏳ Proyecto 01 — Estudiantes desde el servidor (asincronía con callbacks)

Un proyecto **corto** para entender **qué problema resuelve la asincronía**. La lista de estudiantes «está en un servidor» y tarda **2 segundos** en llegar. Vas a cargarla de dos maneras y a ver la diferencia con tus propios ojos:

- 🐢 **Bloqueando:** JavaScript se queda esperando y la página entera **se congela**.
- ⚡ **Sin bloquear (con un callback):** JavaScript **encarga** la espera, sigue trabajando y, cuando los datos llegan, ejecuta la función que le pasaste.

![Vista del proyecto terminado: reloj, botones de carga, buscador por id y lista de estudiantes](img/vista-final.png)

| Paso | Qué construís | Lo que practicás |
|---|---|---|
| 1 | La lista y un reloj | `setInterval`, una función flecha como callback |
| 2 | 🐢 El problema: cargar bloqueando | código **bloqueante**: un bucle que espera |
| 3 | ⚡ La solución: cargar con un callback | `setTimeout`, pasar una función como callback, orden de ejecución |
| 4 | 🔎 Buscar por id cuando algo puede fallar | el patrón **«error primero»** `(error, resultado)` |

> 🧰 **Herramientas prestadas.** `getElementById`, `innerHTML`, `textContent` y los eventos escritos en el HTML (`onclick`, `onsubmit`) se estudian en los módulos siguientes; acá solo sirven para mostrar los datos en la página.

## 🧠 La idea en 30 segundos

JavaScript tiene **un solo hilo**: hace **una cosa por vez**. Ese mismo hilo dibuja la página, atiende tus clics y mueve el reloj.

- Si lo ponés a **esperar dando vueltas** en un bucle, no puede hacer nada más: el reloj se detiene y los botones no responden.
- Si en cambio le decís *«avisame dentro de 2 segundos y ejecutá esta función»* (`setTimeout` + callback), el hilo queda **libre** mientras tanto.

En una aplicación real la espera es una petición a un servidor (llega en el módulo 05). Acá la **simulamos con `setTimeout`**: la idea es la misma.

## 📁 Preparación

```text
codigo/
├── index.html
├── css/
│   └── estilos.css
└── js/
    └── estudiantes.js   ← acá trabajás en cada paso
```

#### 📄 `codigo/index.html`

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Estudiantes asíncronos</title>
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <h1>⏳ Estudiantes desde el servidor</h1>

    <!-- Si este reloj se detiene, la página está congelada -->
    <p id="reloj" class="reloj">⏱️ 0 s</p>

    <div class="botones">
      <button type="button" class="lento" onclick="cargarBloqueando()">🐢 Cargar bloqueando</button>
      <button type="button" onclick="cargarSinBloquear()">⚡ Cargar sin bloquear</button>
    </div>

    <!-- return false: el formulario no recarga la página -->
    <form class="botones" onsubmit="buscar(); return false">
      <input id="id-buscado" name="id" type="number" min="1" placeholder="id" value="2">
      <button>🔎 Buscar por id</button>
    </form>

    <p id="estado" class="estado">Tocá un botón para cargar los estudiantes.</p>
    <ul id="lista"></ul>

    <script src="js/estudiantes.js"></script>
  </body>
</html>
```

#### 🎨 `codigo/css/estilos.css`

Copialo tal cual.

```css
body {
  font-family: system-ui, sans-serif;
  max-width: 560px;
  margin: 2rem auto;
  padding: 0 1rem;
  background: #f5f7fb;
  color: #1f2937;
}

.reloj {
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
}

.botones {
  display: flex;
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

button {
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

button.lento {
  background: #b45309;
}

input {
  border: 1px solid #cbd5e1;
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

## 1️⃣ Paso 1 · Los datos, la lista y el reloj

`datosDelServidor` hace de servidor. `mostrar(lista)` pinta los estudiantes y `mostrarEstado(texto)` muestra un mensaje.

El **reloj** es la pieza clave del proyecto: `setInterval` ejecuta la función flecha **cada 1000 ms** y suma un segundo. Es tu «testigo»: **mientras el reloj avance, la página está viva**.

#### ✍️ Escribí en `js/estudiantes.js`

```js
// ─── Paso 1 · Los datos, la lista y el reloj ──────────────────

// Hacemos de cuenta que estos datos están en un servidor lejano
const datosDelServidor = [
  { id: 1, nombre: 'Ana', nota: 4.5 },
  { id: 2, nombre: 'Bruno', nota: 2.8 },
  { id: 3, nombre: 'Carla', nota: 3.9 },
  { id: 4, nombre: 'Diego', nota: 4.2 },
];

function mostrar(lista) {
  let html = '';
  for (const { id, nombre, nota } of lista) {
    html += `<li>#${id} · <strong>${nombre}</strong> · nota ${nota}</li>`;
  }
  document.getElementById('lista').innerHTML = html;
}

function mostrarEstado(texto) {
  document.getElementById('estado').textContent = texto;
}

// El reloj suma 1 cada segundo. Si se detiene, la página está congelada
let segundos = 0;
setInterval(() => {
  segundos++;
  document.getElementById('reloj').textContent = `⏱️ ${segundos} s`;
}, 1000);
```

**🔍 Probá:** abrí `index.html`; el reloj tiene que avanzar solo. Los botones todavía no hacen nada (la consola, con **F12**, avisa que las funciones no existen).

## 2️⃣ Paso 2 · 🐢 El problema: cargar bloqueando

`esperarBloqueando(2000)` da vueltas en un `while` hasta que pasan 2 segundos. Es la forma **equivocada** de esperar: mientras tanto el hilo está ocupado y no puede hacer otra cosa.

#### ✍️ Pegá al final del archivo

```js
// ─── Paso 2 · El problema: esperar bloqueando ─────────────────

// Ocupa a JavaScript durante "ms" milisegundos sin hacer nada útil
function esperarBloqueando(ms) {
  const fin = Date.now() + ms;
  while (Date.now() < fin) {
    // Da vueltas hasta que pase el tiempo
  }
}

function cargarBloqueando() {
  mostrar([]);
  mostrarEstado('⏳ Cargando…'); // Este mensaje no se llega a ver
  esperarBloqueando(2000);
  mostrar(datosDelServidor);
  mostrarEstado('🐢 Llegaron los datos, pero la página estuvo congelada 2 s');
}
```

**🔍 Probá:** tocá **🐢 Cargar bloqueando** y mirá el reloj. Vas a notar tres cosas:

1. ⏸️ **El reloj se detiene** durante 2 segundos, y al terminar queda **atrasado**: esos segundos se perdieron.
2. 🙈 **Nunca ves «⏳ Cargando…».** El texto se cambia, pero la página no se puede volver a dibujar hasta que la función termina, y para entonces ya dice «Llegaron los datos».
3. 🖱️ Si mientras tanto hacés clic en otro botón o seleccionás texto, **no pasa nada** hasta que termina.

Ese es el problema: **una espera bloqueante congela toda la página.**

## 3️⃣ Paso 3 · ⚡ La solución: un callback

`pedirEstudiantes(alTerminar)` **no espera**: programa un `setTimeout` y termina enseguida. Dos segundos después, el temporizador llama a `alTerminar` con los datos. `alTerminar` es el **callback**: una función que le pasás a otra para que la ejecute **cuando termine**.

Fijate en `cargarSinBloquear`: el callback es la función flecha `(estudiantes) => { … }`. **No la llamás vos**, la llama `pedirEstudiantes` cuando llegan los datos.

#### ✍️ Pegá al final del archivo

```js
// ─── Paso 3 · La solución: un callback ────────────────────────

// Pide los estudiantes al "servidor": la respuesta llega en 2 s.
// Cuando llega, llama a la función alTerminar (el callback)
function pedirEstudiantes(alTerminar) {
  setTimeout(() => {
    alTerminar([...datosDelServidor]);
  }, 2000);
}

function cargarSinBloquear() {
  mostrar([]);
  mostrarEstado('⏳ Cargando…');
  console.log('1. Pido los estudiantes');

  pedirEstudiantes((estudiantes) => {
    console.log('3. Llegaron los estudiantes');
    mostrar(estudiantes);
    mostrarEstado(`⚡ Llegaron ${estudiantes.length} estudiantes y la página nunca se congeló`);
  });

  console.log('2. Sigo con lo demás mientras espero');
}
```

**🔍 Probá:** abrí la consola (**F12**) y tocá **⚡ Cargar sin bloquear**.

- El reloj **sigue avanzando** y esta vez **sí ves «⏳ Cargando…»**.
- La consola muestra los mensajes en este orden:

```text
1. Pido los estudiantes
2. Sigo con lo demás mientras espero
3. Llegaron los estudiantes
```

> 💡 **¿Por qué el 2 sale antes que el 3?** Aunque en el código el callback está **escrito antes**, se **ejecuta después**: cuando pasan los 2 segundos. Mientras tanto, la función siguió con la línea siguiente. Esto es lo central del módulo: **el orden en que está escrito el código asíncrono no es el orden en que se ejecuta.**

| | 🐢 Bloqueando | ⚡ Con callback |
|---|---|---|
| ¿Qué hace mientras espera? | Da vueltas en un `while` | Nada: le encarga la espera al navegador |
| El reloj | Se detiene | Sigue andando |
| «⏳ Cargando…» | No se ve | Se ve |
| ¿Cómo recibe los datos? | Al terminar la espera, en la línea siguiente | El temporizador llama al **callback** |

## 4️⃣ Paso 4 · 🔎 Cuando algo puede fallar: «error primero»

Al pedir algo a un servidor, puede salir mal: por ejemplo, que el id no exista. Como la respuesta llega **después**, no se puede avisar con `return`: la función que hizo el pedido ya terminó. El aviso tiene que ir **por el callback**.

La convención **«error primero»**: el callback recibe `(error, resultado)`.

- ❌ Si algo falló: `alTerminar('mensaje del error')`.
- ✅ Si salió bien: `alTerminar(null, estudiante)`. El `null` dice «no hubo error».

Quien recibe la respuesta **revisa primero el error** y, si lo hay, termina con `return`.

#### ✍️ Pegá al final del archivo

```js
// ─── Paso 4 · Cuando algo sale mal: error primero ─────────────

// El callback recibe (error, estudiante): si no hubo error, error es null
function buscarEstudiante(id, alTerminar) {
  setTimeout(() => {
    const estudiante = datosDelServidor.find((e) => e.id === id);
    if (estudiante === undefined) {
      alTerminar(`No existe un estudiante con id ${id}`);
      return;
    }
    alTerminar(null, estudiante);
  }, 1000);
}

function buscar() {
  const id = Number(document.getElementById('id-buscado').value);
  mostrar([]);
  mostrarEstado(`🔎 Buscando el id ${id}…`);

  buscarEstudiante(id, (error, estudiante) => {
    if (error !== null) {
      mostrarEstado(`❌ ${error}`);
      return;
    }
    mostrar([estudiante]);
    mostrarEstado(`✅ Encontrado: ${estudiante.nombre}`);
  });
}
```

**🔍 Probá:** buscá el id **3**; durante un segundo ves «🔎 Buscando…» y después aparece Carla. Buscá el id **9**: aparece «❌ No existe un estudiante con id 9». En los dos casos el reloj sigue andando.

## ✅ Código final

Si algo no anda, compará con [`codigo/js/estudiantes.js`](codigo/js/estudiantes.js) y mirá los errores en la consola (**F12**).

## 📝 Para repasar

1. ¿Por qué con 🐢 no se llega a ver «⏳ Cargando…» y con ⚡ sí?
2. En `cargarSinBloquear`, ¿qué línea se **escribe** antes y cuál se **ejecuta** antes: el `console.log('2. …')` o el `console.log('3. …')`?
3. ¿Por qué `buscarEstudiante` no puede **devolver** el estudiante con `return`?
4. ¿Qué pasa si tocás **⚡** dos veces seguidas? ¿Cuántas veces se ejecuta el callback?

## 🚀 Retos

1. **Más lento:** cambiá los 2000 ms por 5000 en los dos pasos y compará otra vez.
2. **Contar cargas:** creá una variable `cargas` que empiece en 0, sumale 1 dentro del callback de `cargarSinBloquear` y mostrala en el estado: «⚡ Carga número 3». Tocá ⚡ dos veces seguidas: ¿qué número ves?
3. **Servidor caído:** agregá a `pedirEstudiantes` el patrón «error primero». Si una variable `servidorCaido` vale `true`, el callback recibe `'El servidor no responde'`; si no, `(null, estudiantes)`. Adaptá `cargarSinBloquear` para mostrar el error.
4. **Cancelar:** guardá lo que devuelve el `setTimeout` de `pedirEstudiantes` y agregá un botón que lo cancele con `clearTimeout`.
