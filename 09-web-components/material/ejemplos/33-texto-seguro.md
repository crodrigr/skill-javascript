# 📘 Ejemplo 33 — Datos como texto, nunca como HTML

> 🎓 **Resultados de aprendizaje:** RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Los datos que escribe **otra persona** (un nombre, un comentario) pueden traer HTML. Con `textContent` se muestran **como texto**; con `innerHTML` se **interpretan**. Aquí el «ataque» es inofensivo: solo cambia una marca (`window.hackeado`).

El HTML de partida, dentro del `<body>`:

```html
<template id="tpl-tarjeta">
  <article class="tarjeta">
    <h3 class="nombre"></h3>
    <p class="precio"></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<div id="seguro"></div>
<div id="inseguro"></div>
```

## 💻 Código

El archivo [`33-texto-seguro.html`](../recursos/ejemplos/33-texto-seguro.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const malicioso = { nombre: 'Té <b>verde</b> <img src="img/no-existe.png" onerror="window.hackeado = true">', precio: 3.2 };

function crearTarjeta(producto) {
  const copia = document.getElementById('tpl-tarjeta').content.cloneNode(true);
  copia.querySelector('.nombre').textContent = producto.nombre;
  copia.querySelector('.precio').textContent = '$' + producto.precio;
  return copia;
}

document.getElementById('seguro').append(crearTarjeta(malicioso));
const nombre = document.getElementById('seguro').querySelector('.nombre');
console.log('Con textContent → elementos dentro del nombre: ' + nombre.children.length);
console.log('Se ve como texto: ' + nombre.textContent);

setTimeout(() => {
  console.log('¿Se ejecutó el código? ' + (window.hackeado === true));
  const inseguro = document.getElementById('inseguro');
  inseguro.innerHTML = '<h3 class="nombre">' + malicioso.nombre + '</h3>';
  console.log('Con innerHTML → elementos dentro del nombre: ' + inseguro.querySelector('.nombre').children.length);
  setTimeout(() => {
    console.log('¿Se ejecutó el código? ' + (window.hackeado === true));
  }, 200);
}, 200);
```

## 🔍 Análisis paso a paso

1. **Con `textContent`:** las etiquetas `<b>` e `<img>` se muestran como **texto** (no hay elementos hijos) y el código del `onerror` **no se ejecuta**.
2. **Con `innerHTML`:** el texto se **interpreta**: aparecen una `<b>` y una `<img>`, y como la imagen falla, se ejecuta el `onerror` y cambia la marca (`true`).
3. **Es el riesgo XSS** (*cross-site scripting*): código de otra persona que se ejecuta en tu página. En un caso real podría robar datos.
4. **Regla:** los datos van con `textContent` o con atributos; `innerHTML` solo con HTML fijo escrito por quien hace el componente.
5. **Las plantillas ayudan:** la estructura está fija en el `<template>` y los datos entran solo por `textContent`.

## ✅ Resultado esperado

Al abrir `33-texto-seguro.html`, la consola muestra:

```text
Con textContent → elementos dentro del nombre: 0
Se ve como texto: Té <b>verde</b> <img src="img/no-existe.png" onerror="window.hackeado = true">
¿Se ejecutó el código? false
Con innerHTML → elementos dentro del nombre: 2
¿Se ejecutó el código? true
```

- Los datos de otra persona se muestran con `textContent`, no con `innerHTML`.
- Una plantilla fija la estructura y los datos entran solo como texto.
