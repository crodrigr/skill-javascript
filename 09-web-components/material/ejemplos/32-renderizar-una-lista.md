# 📘 Ejemplo 32 — Renderizar una lista de datos

> 🎓 **Resultados de aprendizaje:** RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Con un **arreglo** de datos, se clona la plantilla **una vez por elemento**: un `for…of` y listo. Si cambian los datos, se vuelve a dibujar.

El HTML de partida, dentro del `<body>`:

```html
<template id="tpl-tarjeta">
  <article class="tarjeta">
    <h3 class="nombre"></h3>
    <p class="precio"></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<div id="menu"></div>
```

## 💻 Código

El archivo [`32-renderizar-una-lista.html`](../recursos/ejemplos/32-renderizar-una-lista.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const productos = [
  { nombre: 'Café', precio: 4.5 },
  { nombre: 'Té', precio: 3.2 },
  { nombre: 'Galleta', precio: 1.8 },
  { nombre: 'Medialuna', precio: 2.2 }
];

function crearTarjeta(producto) {
  const copia = document.getElementById('tpl-tarjeta').content.cloneNode(true);
  copia.querySelector('.nombre').textContent = producto.nombre;
  copia.querySelector('.precio').textContent = '$' + producto.precio;
  return copia;
}

const menu = document.getElementById('menu');
for (const producto of productos) {
  menu.append(crearTarjeta(producto));
}

console.log('Productos: ' + productos.length + ' → tarjetas: ' + menu.children.length);
const nombres = [];
for (const tarjeta of menu.children) {
  nombres.push(tarjeta.querySelector('.nombre').textContent);
}
console.log('En orden: ' + nombres.join(', '));

menu.append(crearTarjeta({ nombre: 'Brownie', precio: 2.8 }));
console.log('Con un producto más: ' + menu.children.length + ' tarjetas');
```

## 🔍 Análisis paso a paso

1. **Un clon por elemento del arreglo:** 4 productos, 4 tarjetas, en el mismo orden.
2. **El código no cambia** si el arreglo tiene 4 o 400 productos: es la ventaja de separar molde y datos.
3. **Agregar un dato** es agregar un clon más.
4. **Si cambia un dato existente,** hay que actualizar su tarjeta o volver a dibujar todo (Ejemplo 34).
5. **Los datos son texto** (`textContent`); nunca se arma HTML con texto de otra persona (Ejemplo 33).

## ✅ Resultado esperado

Al abrir `32-renderizar-una-lista.html`, la consola muestra:

```text
Productos: 4 → tarjetas: 4
En orden: Café, Té, Galleta, Medialuna
Con un producto más: 5 tarjetas
```

- Para una lista, se clona la plantilla una vez por elemento del arreglo.
- El mismo código sirve para cualquier cantidad de datos.
