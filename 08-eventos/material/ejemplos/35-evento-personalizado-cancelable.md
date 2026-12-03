# 📘 Ejemplo 35 — Un evento personalizado cancelable

> 🎓 **Resultados de aprendizaje:** RA-8, RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un evento propio puede ser **cancelable**: quien lo emite pregunta «¿puedo seguir?» y quien escucha puede responder **«no»** con `preventDefault()`. El valor de `dispatchEvent` lleva la respuesta.

El HTML de partida, dentro del `<body>`:

```html
<section id="carrito"><p>Carrito de la tienda</p></section>
```

## 💻 Código

El archivo [`35-evento-personalizado-cancelable.html`](../recursos/ejemplos/35-evento-personalizado-cancelable.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const carrito = document.getElementById('carrito');

carrito.addEventListener('producto-quitado', (e) => {
  if (e.detail.nombre === 'Café') {
    e.preventDefault();
    console.log('Regla: el café de la promoción no se puede quitar');
  }
});

function quitar(nombre) {
  const evento = new CustomEvent('producto-quitado', { detail: { nombre: nombre }, cancelable: true });
  const seguir = carrito.dispatchEvent(evento);
  console.log(seguir ? 'Quitado: ' + nombre : 'Cancelado: ' + nombre + ' se queda');
}

quitar('Té');
quitar('Café');
```

## 🔍 Análisis paso a paso

1. **`cancelable: true`** permite que los oyentes cancelen el evento; sin eso, `preventDefault()` no tiene efecto (Ejemplo 21).
2. **`dispatchEvent` devuelve `false`** si alguien canceló. Quien emite decide con ese valor.
3. **Es una forma de pedir permiso** sin que el emisor conozca las reglas: las reglas viven en los oyentes.
4. **Los oyentes se ejecutan antes de que `dispatchEvent` termine,** así que la decisión llega a tiempo.
5. **Usar con moderación:** no todo evento debe poder cancelarse; solo los que anuncian algo **que aún no ocurrió**.

## ✅ Resultado esperado

Al abrir `35-evento-personalizado-cancelable.html`, la consola muestra:

```text
Quitado: Té
Regla: el café de la promoción no se puede quitar
Cancelado: Café se queda
```

- Un evento personalizado `cancelable` permite que los oyentes lo veten con `preventDefault()`.
- Quien emite decide según el valor que devuelve `dispatchEvent`.
