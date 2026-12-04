# 📋 Proyecto 02 — Lista de estudiantes (CRUD corto)

Un proyecto **corto** para practicar el módulo: una lista de estudiantes donde podés **agregar, cambiar la nota, eliminar, filtrar y ordenar**. Son unas 120 líneas de JavaScript, en 6 pasos.

![Vista del proyecto terminado: formulario, botones, lista de estudiantes, resumen y JSON](img/vista-final.png)

| Paso | Qué construís | Lo que practicás |
|---|---|---|
| 1 | La lista y cómo mostrarla | arreglo de objetos, `for...of`, desestructuración |
| 2 | Agregar (crear) | `FormData`, `Object.fromEntries`, `Set`, `push` |
| 3 | Cambiar la nota (modificar) | `findIndex`, spread para copiar un objeto |
| 4 | Eliminar | `findIndex`, `splice` |
| 5 | Filtrar y ordenar | `filter`, `sort` sobre una copia `[...lista]` |
| 6 | Resumen y JSON | `Map` con `get`/`set`, `JSON.stringify` |

> 🧰 **Herramientas prestadas.** Para que la página funcione usamos temas de módulos siguientes: `getElementById`, `innerHTML`, `textContent`, eventos escritos en el HTML (`onclick`, `onsubmit`) y las ventanitas `alert`, `prompt` y `confirm`. Alcanza con saber qué hacen; los vas a estudiar más adelante.

## 📁 Preparación

Creá esta estructura:

```text
codigo/
├── index.html
├── css/
│   └── estilos.css
└── js/
    └── estudiantes.js   ← acá trabajás en cada paso
```

#### 📄 `codigo/index.html`

La página ya trae todos los botones, aunque algunos empiezan a funcionar en pasos posteriores.

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Lista de estudiantes</title>
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <h1>🎓 Lista de estudiantes</h1>

    <!-- return false: el formulario no recarga la página -->
    <form id="formulario" onsubmit="agregar(); return false">
      <input name="nombre" placeholder="Nombre" required autocomplete="off">
      <input name="edad" type="number" min="5" max="100" placeholder="Edad" required>
      <input name="nota" type="number" min="0" max="5" step="0.1" placeholder="Nota (0 a 5)" required>
      <button>➕ Agregar</button>
    </form>

    <div class="botones">
      <button type="button" onclick="mostrar(estudiantes)">Todos</button>
      <button type="button" onclick="verAprobados()">✅ Aprobados</button>
      <button type="button" onclick="ordenarPorNota()">⬇️ Por nota</button>
      <button type="button" onclick="verJson()">{ } JSON</button>
    </div>

    <ul id="lista"></ul>
    <p id="resumen"></p>
    <pre id="json"></pre>

    <script src="js/estudiantes.js"></script>
  </body>
</html>
```

#### 🎨 `codigo/css/estilos.css`

Copialo tal cual; no hace falta estudiarlo.

```css
body {
  font-family: system-ui, sans-serif;
  max-width: 640px;
  margin: 2rem auto;
  padding: 0 1rem;
  background: #f5f7fb;
  color: #1f2937;
}

form,
.botones {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

input {
  flex: 1;
  min-width: 100px;
  padding: 0.5rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}

button {
  padding: 0.5rem 0.8rem;
  border: none;
  border-radius: 6px;
  background: #4f46e5;
  color: white;
  cursor: pointer;
}

.botones button {
  background: #e0e7ff;
  color: #3730a3;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  padding: 0.6rem 0.8rem;
  border-radius: 8px;
  background: white;
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.1);
}

li span {
  flex: 1;
}

li button {
  padding: 0.3rem 0.5rem;
  background: #f1f5f9;
}

pre {
  padding: 0.8rem;
  border-radius: 8px;
  background: #1e293b;
  color: #e2e8f0;
  overflow-x: auto;
}

pre:empty {
  display: none;
}
```

## 1️⃣ Paso 1 · La lista y cómo mostrarla

Los datos son un **arreglo de objetos**: cada objeto es un estudiante con `id`, `nombre`, `edad` y `nota` (de 0 a 5; se aprueba con 3). El `id` sirve para encontrar a cada estudiante aunque dos se llamen parecido.

`mostrar(lista)` recorre la lista con `for...of` y **desestructura** cada estudiante en la misma línea: `const { id, nombre, edad, nota } of lista`. Con eso arma un texto HTML y lo pone dentro de `<ul id="lista">`.

#### ✍️ Escribí en `js/estudiantes.js`

```js
// ─── Paso 1 · La lista y cómo mostrarla ───────────────────────

// Un arreglo de objetos: cada objeto es un estudiante
const estudiantes = [
  { id: 1, nombre: 'Ana', edad: 19, nota: 4.5 },
  { id: 2, nombre: 'Bruno', edad: 23, nota: 2.8 },
  { id: 3, nombre: 'Carla', edad: 17, nota: 3.9 },
];

let siguienteId = 4;

// Dibuja en la página la lista que reciba
function mostrar(lista) {
  let html = '';
  for (const { id, nombre, edad, nota } of lista) {
    const estado = nota >= 3 ? '✅' : '❌';
    html += `<li>
      <span>${estado} <strong>${nombre}</strong> · ${edad} años · nota ${nota}</span>
      <button type="button" onclick="cambiarNota(${id})">✏️</button>
      <button type="button" onclick="eliminar(${id})">🗑️</button>
    </li>`;
  }
  document.getElementById('lista').innerHTML = html;
}

// ─── Arranque ─────────────────────────────────────────────────

mostrar(estudiantes);
```

**🔍 Probá:** abrí `index.html`; tienen que aparecer Ana, Bruno y Carla. Bruno lleva ❌ porque tiene 2.8.

> 💡 ¿Por qué `mostrar` recibe una lista? Porque así la misma función dibuja **todos** los estudiantes, solo los aprobados o la lista ordenada (paso 5).

## 2️⃣ Paso 2 · Agregar (crear)

Cuando enviás el formulario se llama a `agregar()`. Ahí pasa esto:

1. `new FormData(formulario)` junta los campos que tienen `name`, y `Object.fromEntries` los convierte en un objeto: `{ nombre: 'Diego', edad: '21', nota: '4.2' }`. **Todo llega como texto.**
2. Un **`Set`** guarda los nombres que ya existen. Con `has` sabés al instante si el nuevo está repetido. Pasamos todo a minúsculas para que «ana» y «Ana» cuenten igual.
3. Se desestructura `datos`, se convierten `edad` y `nota` con `Number` y se agrega el objeto nuevo con `push`.

#### ✍️ Pegá arriba de `// ─── Arranque`

```js
// ─── Paso 2 · Agregar (crear) ─────────────────────────────────

function agregar() {
  const formulario = document.getElementById('formulario');
  const datos = Object.fromEntries(new FormData(formulario));

  // Set con los nombres que ya existen: no se permiten repetidos
  const nombres = new Set();
  for (const estudiante of estudiantes) {
    nombres.add(estudiante.nombre.toLowerCase());
  }
  if (nombres.has(datos.nombre.trim().toLowerCase())) {
    alert(`Ya existe un estudiante llamado ${datos.nombre}`);
    return;
  }

  // Desestructuración: saca cada campo; FormData entrega todo como texto
  const { nombre, edad, nota } = datos;
  const nuevo = { id: siguienteId, nombre: nombre.trim(), edad: Number(edad), nota: Number(nota) };
  siguienteId++;

  estudiantes.push(nuevo);
  formulario.reset();
  mostrar(estudiantes);
}
```

**🔍 Probá:** agregá a «Diego», 21 años, nota 4.2. Después intentá agregar «ana»: tiene que aparecer el aviso y la lista no cambia.

## 3️⃣ Paso 3 · Cambiar la nota (modificar)

El botón ✏️ llama a `cambiarNota(id)`. `findIndex` busca la **posición** del estudiante con ese `id`. `prompt` pide la nota nueva y devuelve `null` si tocás Cancelar.

En vez de cambiar el objeto, se pone **uno nuevo** en su lugar: `{ ...estudiante, nota: Number(texto) }`. El spread copia todas las propiedades y la `nota` que escribís después reemplaza a la copiada.

#### ✍️ Pegá arriba de `// ─── Arranque`

```js
// ─── Paso 3 · Modificar (actualizar) ──────────────────────────

function cambiarNota(id) {
  const posicion = estudiantes.findIndex((e) => e.id === id);
  const estudiante = estudiantes[posicion];

  const texto = prompt(`Nueva nota para ${estudiante.nombre}:`, estudiante.nota);
  if (texto === null || texto.trim() === '') {
    return; // Canceló o no escribió nada
  }

  // Un objeto nuevo: copia del anterior con la nota cambiada
  estudiantes[posicion] = { ...estudiante, nota: Number(texto) };
  mostrar(estudiantes);
}
```

**🔍 Probá:** cambiá la nota de Bruno a 3.5; el ❌ pasa a ✅. Tocá ✏️ y Cancelar: no cambia nada.

## 4️⃣ Paso 4 · Eliminar

`findIndex` da la posición y `splice(posicion, 1)` quita **un** elemento desde ahí. Antes se pregunta con `confirm`, que devuelve `true` (Aceptar) o `false` (Cancelar).

#### ✍️ Pegá arriba de `// ─── Arranque`

```js
// ─── Paso 4 · Eliminar ────────────────────────────────────────

function eliminar(id) {
  const posicion = estudiantes.findIndex((e) => e.id === id);
  if (confirm(`¿Eliminar a ${estudiantes[posicion].nombre}?`)) {
    estudiantes.splice(posicion, 1); // Quita 1 elemento desde esa posición
    mostrar(estudiantes);
  }
}
```

**🔍 Probá:** eliminá a Carla con 🗑️.

## 5️⃣ Paso 5 · Filtrar y ordenar

- `filter` devuelve una lista **nueva** con los estudiantes que cumplen la condición.
- `sort` **cambia** el arreglo que ordena. Por eso se ordena una copia, `[...estudiantes]`, y la lista original conserva su orden. `b.nota - a.nota` ordena de mayor a menor.

Ninguna de las dos funciones cambia `estudiantes`: solo le pasan otra lista a `mostrar`.

#### ✍️ Pegá arriba de `// ─── Arranque`

```js
// ─── Paso 5 · Filtrar y ordenar ───────────────────────────────

function verAprobados() {
  const aprobados = estudiantes.filter((e) => e.nota >= 3);
  mostrar(aprobados);
}

function ordenarPorNota() {
  // [...estudiantes] es una copia: sort no desordena la lista original
  const ordenados = [...estudiantes].sort((a, b) => b.nota - a.nota);
  mostrar(ordenados);
}
```

**🔍 Probá:** tocá ✅ Aprobados, después ⬇️ Por nota y después Todos: vuelve el orden original.

## 6️⃣ Paso 6 · Resumen con `Map` y JSON

Un **`Map`** asocia cada clave (`'✅ Aprobados'`, `'❌ Reprobados'`) con una cantidad. Para contar, se lee el valor con `get`, se le suma 1 y se guarda con `set`. Al recorrerlo con `for...of`, cada vuelta da un par `[clave, cantidad]`.

`JSON.stringify(estudiantes, null, 2)` convierte la lista en texto JSON con sangría de 2 espacios.

#### ✍️ Pegá arriba de `// ─── Arranque`

```js
// ─── Paso 6 · Resumen con Map y JSON ──────────────────────────

function mostrarResumen() {
  const conteo = new Map([
    ['✅ Aprobados', 0],
    ['❌ Reprobados', 0],
  ]);
  for (const { nota } of estudiantes) {
    const clave = nota >= 3 ? '✅ Aprobados' : '❌ Reprobados';
    conteo.set(clave, conteo.get(clave) + 1);
  }

  let texto = `Total: ${estudiantes.length}`;
  for (const [clave, cantidad] of conteo) {
    texto += ` · ${clave}: ${cantidad}`;
  }
  document.getElementById('resumen').textContent = texto;
}

function verJson() {
  document.getElementById('json').textContent = JSON.stringify(estudiantes, null, 2);
}
```

#### ✍️ Agregá una línea al final de `mostrar`

Así el resumen se actualiza cada vez que se dibuja la lista:

```js
  document.getElementById('lista').innerHTML = html;
  mostrarResumen();
}
```

**🔍 Probá:** debajo de la lista aparece `Total: 3 · ✅ Aprobados: 2 · ❌ Reprobados: 1`. Agregá un estudiante y mirá cómo cambia. Tocá `{ } JSON`.

## ✅ Código final

Si algo no anda, compará con [`codigo/js/estudiantes.js`](codigo/js/estudiantes.js) y mirá los errores en la consola (**F12**).

## 🚀 Retos

1. **Buscar:** agregá un campo de texto y una función que use `filter` con `includes` para mostrar los estudiantes cuyo nombre contenga lo escrito.
2. **Ordenar por nombre:** un botón que ordene una copia con `a.nombre.localeCompare(b.nombre)`.
3. **Validar la nota:** en `cambiarNota`, si la nota no está entre 0 y 5, mostrá un `alert` y no la guardes.
4. **Promedio del grupo:** sumá las notas con `for...of` y agregá el promedio al resumen con `toFixed(1)`.
