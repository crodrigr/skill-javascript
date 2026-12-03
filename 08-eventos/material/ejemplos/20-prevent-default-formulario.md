# 📘 Ejemplo 20 — preventDefault en un formulario: validar antes de enviar

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Validar antes de enviar es el uso más común de `preventDefault`: si los datos no sirven, se cancela el envío y se avisa.

El HTML de partida, dentro del `<body>`:

```html
<form id="pedido">
  <input id="cantidad" type="number" name="cantidad">
  <p id="mensaje"></p>
  <button type="submit">Pedir</button>
</form>
```

## 💻 Código

El archivo [`20-prevent-default-formulario.html`](../recursos/ejemplos/20-prevent-default-formulario.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const form = document.getElementById('pedido');
const cantidad = document.getElementById('cantidad');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', (e) => {
  const n = Number(cantidad.value);
  if (n < 1) {
    e.preventDefault();
    mensaje.textContent = 'La cantidad debe ser al menos 1';
    console.log('Envío cancelado: ' + mensaje.textContent);
  } else {
    e.preventDefault();
    mensaje.textContent = '';
    console.log('Datos válidos, se enviarían: ' + n + ' unidades');
  }
});
```

## 🔍 Análisis paso a paso

1. **El manejador de `submit`** lee el valor y decide.
2. **Si no es válido,** `preventDefault()` cancela el envío y se muestra el mensaje.
3. **Si es válido,** en una página real se dejaría seguir (sin `preventDefault`) o se enviaría con `fetch`. **En este ejemplo se cancela también** para que la página de práctica no se recargue.
4. **`Number(cantidad.value)`:** el valor de un campo siempre es **texto** (Clase 01).
5. **Atención:** hay que leer los datos **dentro** del manejador, no al cargar la página: así se leen los valores actuales.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: un envío con cantidad 0 y otro con 3:

```text
Envío cancelado: La cantidad debe ser al menos 1
Datos válidos, se enviarían: 3 unidades
```

- Validar en `submit` y cancelar con `preventDefault()` evita enviar datos incorrectos.
- El valor de un campo es siempre texto.
