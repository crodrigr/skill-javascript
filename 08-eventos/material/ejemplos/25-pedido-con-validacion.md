# 📘 Ejemplo 25 — Pedido con validación: integrador de la sesión 2

> 🎓 **Resultados de aprendizaje:** RA-5, RA-6, RA-7
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Cierre de la sesión 2: un formulario que **valida con `input`**, **cancela el envío con `preventDefault`**, agrega el pedido a una lista y reacciona a **`Escape`** (limpiar) y a la **pérdida de conexión**.

El HTML de partida, dentro del `<body>`:

```html
<form id="pedido">
  <input id="producto" type="text" name="producto" placeholder="Producto">
  <input id="cantidad" type="number" name="cantidad" value="1">
  <button type="submit">Pedir</button>
</form>
<p id="mensaje"></p>
<ul id="lista"></ul>
```

## 💻 Código

El archivo [`25-pedido-con-validacion.html`](../recursos/ejemplos/25-pedido-con-validacion.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const form = document.getElementById('pedido');
const producto = document.getElementById('producto');
const cantidad = document.getElementById('cantidad');
const mensaje = document.getElementById('mensaje');
const lista = document.getElementById('lista');

producto.addEventListener('input', () => {
  mensaje.textContent = producto.value.trim() === '' ? 'Escribí un producto' : '';
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = producto.value.trim();
  const unidades = Number(cantidad.value);
  if (nombre === '' || unidades < 1) {
    mensaje.textContent = 'Revisá el producto y la cantidad';
    console.log('Rechazado: ' + mensaje.textContent);
    return;
  }
  const item = document.createElement('li');
  item.textContent = nombre + ' × ' + unidades;
  lista.append(item);
  form.reset();
  console.log('Agregado: ' + item.textContent + ' | pedidos: ' + lista.children.length);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    form.reset();
    mensaje.textContent = '';
    console.log('Escape: formulario limpio');
  }
});

window.addEventListener('offline', () => {
  mensaje.textContent = 'Sin conexión';
  console.log('offline → ' + mensaje.textContent);
});
```

## 🔍 Análisis paso a paso

1. **`input`** valida en vivo: avisa si el campo queda vacío.
2. **`submit`** cancela el envío con `preventDefault()`, valida los dos campos y, si todo está bien, crea un `<li>` y lo agrega con `append`.
3. **`form.reset()`** deja el formulario con sus valores iniciales (producto vacío, cantidad 1).
4. **`keydown` en `document`** reacciona a `Escape` sin importar dónde esté el foco.
5. **`offline` en `window`** informa de la pérdida de conexión.
6. **Combina las secciones 5 y 7:** eventos nativos, objeto evento, acción por defecto y eventos del navegador.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: un envío vacío, un pedido válido, la tecla Escape y la pérdida de conexión:

```text
Rechazado: Revisá el producto y la cantidad
Agregado: Café × 2 | pedidos: 1
Escape: formulario limpio
offline → Sin conexión
Producto tras Escape: ""
```

- Un formulario puede combinar `input`, `submit` con `preventDefault`, teclado y eventos del navegador.
- `form.reset()` restaura los valores iniciales.
