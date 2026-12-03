# 📘 Ejemplo 03 — Organizar la funcionalidad: el HTML llama, el script decide

> 🎓 **Resultados de aprendizaje:** RA-2
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Si el atributo contiene mucho código, el HTML se vuelve ilegible. La regla es **dejar en el atributo solo la llamada** y poner la lógica en funciones con nombre dentro del `<script>`.

El HTML de partida, dentro del `<body>`:

```html
<button onclick="agregar('Café', 4.5)">Café $4.5</button>
<button onclick="agregar('Té', 3.2)">Té $3.2</button>
<button onclick="vaciar()">Vaciar</button>
<p>Productos: <span id="cantidad">0</span> | Total: $<span id="total">0</span></p>
```

## 💻 Código

El archivo [`03-organizando-la-funcionalidad.html`](../recursos/ejemplos/03-organizando-la-funcionalidad.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const carrito = [];

function actualizar() {
  let total = 0;
  for (const linea of carrito) {
    total = total + linea.precio;
  }
  document.getElementById('cantidad').textContent = carrito.length;
  document.getElementById('total').textContent = total;
  console.log('Carrito: ' + carrito.length + ' productos, total $' + total);
}

function agregar(nombre, precio) {
  carrito.push({ nombre: nombre, precio: precio });
  actualizar();
}

function vaciar() {
  carrito.length = 0;
  actualizar();
}
```

## 🔍 Análisis paso a paso

1. **El HTML solo dice qué botón llama a qué función:** `agregar('Café', 4.5)`, `vaciar()`. No hay lógica en los atributos.
2. **La lógica vive en el script:** `agregar`, `vaciar` y `actualizar` son funciones con nombre, fáciles de leer, probar y reutilizar.
3. **Una función puede llamar a otra** (`agregar` llama a `actualizar`): así se evita repetir código.
4. **El estado** (el arreglo `carrito`) está en el script; la página solo lo muestra.
5. **El paso siguiente** es sacar también las llamadas del HTML con `addEventListener`, para que el HTML no conozca ninguna función (sección 4).

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando Café, Té y Vaciar:

```text
Carrito: 1 productos, total $4.5
Carrito: 2 productos, total $7.7
Carrito: 0 productos, total $0
```

- En los atributos conviene dejar solo la llamada; la lógica va en funciones con nombre.
- Separar el HTML del JavaScript mejora la lectura y el mantenimiento.
