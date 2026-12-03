# 📘 Ejemplo 05 — setAttribute('onclick', …): el atributo como texto

> 🎓 **Resultados de aprendizaje:** RA-3
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

También se puede escribir el atributo desde JavaScript con `setAttribute`. Como todos los atributos, su valor es **texto**; en este caso, un texto **con código** que el navegador convierte en el manejador.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`05-set-attribute-onclick.html`](../recursos/ejemplos/05-set-attribute-onclick.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
function pedir(producto) {
  console.log('Pedido: ' + producto);
}

const boton = document.getElementById('pedir');
console.log('Antes → onclick: ' + boton.onclick);

boton.setAttribute('onclick', "pedir('Té')");
console.log('Después → typeof onclick: ' + typeof boton.onclick);
console.log('El atributo guarda un texto: ' + boton.getAttribute('onclick'));

boton.setAttribute('onclick', "pedir('Galleta')");
console.log('Cambiado a: ' + boton.getAttribute('onclick'));
```

## 🔍 Análisis paso a paso

1. **`setAttribute('onclick', "pedir('Té')")`** escribe el atributo; el segundo argumento es un **texto** que contiene código (por eso lleva comillas, y las del producto son distintas de las del texto).
2. **Antes** el botón no tiene manejador (`null`); **después**, `onclick` es una función creada a partir del texto.
3. **Cambiar el atributo** vuelve a crear el manejador: al hacer clic se ejecuta el último (`pedir('Galleta')`).
4. **Es la forma más frágil:** armar código dentro de un texto es propenso a errores y, con datos de otra persona, **peligroso**.
5. **Una alternativa mejor** para pasar un dato es una función de flecha que lo recuerde (Ejemplo 06).

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón una vez:

```text
Antes → onclick: null
Después → typeof onclick: function
El atributo guarda un texto: pedir('Té')
Cambiado a: pedir('Galleta')
Pedido: Galleta
```

- `setAttribute('onclick', texto)` escribe el atributo: el valor es texto con código.
- Armar código en textos es frágil; conviene pasar los datos con una función.
