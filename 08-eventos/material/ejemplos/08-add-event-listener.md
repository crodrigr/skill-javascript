# 📘 Ejemplo 08 — addEventListener: varios manejadores

> 🎓 **Resultados de aprendizaje:** RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

`addEventListener` es la forma recomendada: **acumula** manejadores (no se pisan) y los ejecuta **en el orden en que se registraron**.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`08-add-event-listener.html`](../recursos/ejemplos/08-add-event-listener.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

function contar() {
  console.log('contar: sumo un pedido');
}

pedir.addEventListener('click', contar);
pedir.addEventListener('click', () => console.log('avisar: se pidió un café'));
pedir.addEventListener('click', contar);

console.log('Tres registros hechos, dos manejadores distintos');
```

## 🔍 Análisis paso a paso

1. **Sintaxis:** `elemento.addEventListener(tipo, manejador)` (el tipo, sin el prefijo `on`: `'click'`).
2. **Se acumulan:** a diferencia de `onclick`, registrar un segundo manejador **no reemplaza** al primero.
3. **Se ejecutan en el orden de registro:** primero `contar`, después la flecha.
4. **Registrar la misma función dos veces** (con las mismas opciones) **no la duplica**: `contar` se ejecuta **una sola vez**, aunque se registró dos veces. En cambio, dos flechas iguales **sí** son dos funciones distintas.
5. **El manejador recibe el evento** como parámetro.
6. **Ventajas sobre los atributos:** el HTML queda limpio, se pueden registrar varios manejadores y se pueden quitar (Ejemplo 10).

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón una vez:

```text
Tres registros hechos, dos manejadores distintos
contar: sumo un pedido
avisar: se pidió un café
```

- `addEventListener` acumula manejadores y los ejecuta en el orden en que se registraron.
- La misma función registrada dos veces se ejecuta una sola vez.
