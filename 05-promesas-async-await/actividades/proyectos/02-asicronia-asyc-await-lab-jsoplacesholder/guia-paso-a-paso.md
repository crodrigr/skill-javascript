<div style="background:rgba(135,131,120,0.12);border-radius:10px;padding:4px 18px 8px">

<h1 style="border:0;margin-bottom:0.4em;font-size:1.6em">Taller de asincronía con async/await</h1>

<p><a href="https://jsonplaceholder.typicode.com/">API JSONPlaceholder</a></p>

<hr>

<details>
<summary><strong style="font-size:1.15em">1. Crear proyecto en vscode</strong></summary>

> 📷 _Captura pendiente: creación del proyecto en VS Code._

</details>

<details>
<summary><strong style="font-size:1.15em">2. Crear index.html</strong></summary>

```html
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Explorador de publicaciones</title>
    <link rel="stylesheet" href="css/estilos.css">
</head>

<body>

    <header>
        <h1>Explorador de publicaciones</h1>
        <p>Consulta publicaciones desde una API REST</p>
    </header>

    <main>
        <section class="busqueda">
            <input type="text" id="buscar" placeholder="Buscar por título...">
            <button id="btnBuscar">Buscar</button>
            <button id="btnCargar">Cargar publicaciones</button>
        </section>

        <p id="mensaje"></p>

        <section id="publicaciones" class="contenedor">
            <!-- Aquí se mostrarán las publicaciones -->
        </section>
    </main>

    <script src="js/app.js"></script>
</body>

</html>
```

</details>

<details>
<summary><strong style="font-size:1.15em">3. Crear estilos.css</strong></summary>

```css
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    margin: 0;
    background: #f4f6f9;
    color: #333;
}

header {
    background: #243b55;
    color: white;
    text-align: center;
    padding: 30px;
}

main {
    max-width: 1100px;
    margin: 30px auto;
    padding: 15px;
}

.busqueda {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
}

input {
    flex: 1;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

button {
    padding: 12px 18px;
    border: none;
    background: #2878c8;
    color: white;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {
    background: #155a9c;
}

.contenedor {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 15px;
}

.tarjeta {
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 6px #00000015;
}

.tarjeta h3 {
    color: #243b55;
}

#mensaje {
    margin: 15px 0;
    font-weight: bold;
}

@media (max-width: 600px) {
    .busqueda {
        flex-direction: column;
    }
}
```

</details>

<details>
<summary><strong style="font-size:1.15em">4. Consumir la API con JavaScript — <code>app.js</code></strong></summary>

```js
const contenedor = document.getElementById('publicaciones');
const mensaje = document.getElementById('mensaje');
const buscar = document.getElementById('buscar');

const URL = 'https://jsonplaceholder.typicode.com/posts';
```

</details>

<details>
<summary><strong style="font-size:1.15em">5. Crear la función para consultar publicaciones</strong></summary>

Aquí aprenderemos a utilizar `async/await`.

```js
async function cargarPublicaciones() {

    try {

        mensaje.textContent = 'Cargando publicaciones...';

        const respuesta = await fetch(URL);

        if (!respuesta.ok) {
            throw new Error('Error al consultar la API');
        }

        const publicaciones = await respuesta.json();

        mostrarPublicaciones(publicaciones);

        mensaje.textContent =
            `Se encontraron ${publicaciones.length} publicaciones`;

    } catch (error) {

        mensaje.textContent = error.message;
        console.error(error);

    }
}
```

**Explicación para los estudiantes:**

| Instrucción | ¿Qué hace? |
| --- | --- |
| `fetch(URL)` | Realiza la petición HTTP. |
| `await` | Espera el resultado de la operación asíncrona. |
| `respuesta.ok` | Verifica si la respuesta HTTP fue exitosa. |
| `respuesta.json()` | Convierte la respuesta a datos JavaScript. |
| `try/catch` | Permite manejar errores. |

</details>

<details>
<summary><strong style="font-size:1.15em">6. Mostrar las publicaciones en HTML</strong></summary>

Creamos una función que recibe un arreglo de publicaciones y genera tarjetas dinámicamente.

```js
function mostrarPublicaciones(lista) {

    contenedor.innerHTML = '';

    lista.forEach(publicacion => {

        const tarjeta = document.createElement('article');

        tarjeta.className = 'tarjeta';

        tarjeta.innerHTML = `
            <h3>${publicacion.title}</h3>
            <p>${publicacion.body}</p>
            <small>Usuario: ${publicacion.userId}</small>
            <br><br>
            <button onclick="verDetalle(${publicacion.id})">
                Ver detalle
            </button>
        `;

        contenedor.appendChild(tarjeta);

    });

}
```

</details>

<details>
<summary><strong style="font-size:1.15em">7. Buscar por título</strong></summary>

```js
async function buscarPublicaciones() {

    const termino = buscar.value.toLowerCase().trim();

    try {

        const respuesta = await fetch(URL);

        const publicaciones = await respuesta.json();

        const resultado = publicaciones.filter(publicacion =>
            publicacion.title.toLowerCase().includes(termino)
        );

        mostrarPublicaciones(resultado);

        mensaje.textContent =
            `Resultados encontrados: ${resultado.length}`;

    } catch (error) {

        mensaje.textContent = 'No fue posible realizar la búsqueda';

    }
}
```

</details>

<details>
<summary><strong style="font-size:1.15em">8. Consultar detalle de publicación</strong></summary>

```js
async function verDetalle(id) {

    try {

        const respuesta = await fetch(`${URL}/${id}`);

        if (!respuesta.ok) {
            throw new Error('Publicación no encontrada');
        }

        const publicacion = await respuesta.json();

        alert(`
            ID: ${publicacion.id}

            Título: ${publicacion.title}

            Contenido: ${publicacion.body}
        `);

    } catch (error) {

        alert(error.message);

    }
}
```

</details>

<details>
<summary><strong style="font-size:1.15em">9. Activar los botones</strong></summary>

**Finalmente, conectamos los eventos de los botones con las funciones.**

```js
document.getElementById('btnCargar')
    .addEventListener('click', cargarPublicaciones);

document.getElementById('btnBuscar')
    .addEventListener('click', buscarPublicaciones);

// Cargar publicaciones al iniciar la página
cargarPublicaciones();
```

</details>

<details>
<summary><strong style="font-size:1.15em">10. Desafío</strong></summary>

**Reto 1. Limpiar búsqueda**<br>
Agregar un botón para limpiar el campo de búsqueda y volver a mostrar todas las publicaciones.

**Reto 2. Buscar por ID**<br>
Permitir consultar una publicación escribiendo su número de identificación.

**Reto 3. Mostrar usuario**<br>
Consultar el endpoint /users y mostrar el nombre del usuario en cada tarjeta, en lugar del userId.

**Reto 4. Mostrar comentarios**<br>
Agregar un botón para consultar los comentarios asociados a cada publicación. endpoint /comments?postId=1

</details>

</div>
