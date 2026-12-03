# 📘 Ejemplo 01 — Qué es un evento

> 🎓 **Resultados de aprendizaje:** RA-1
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un **evento** es algo que **ocurre** en la página (un clic, una tecla, el fin de la carga) y que el navegador **avisa**. Quien lo origina es el **emisor**; la función que se ejecuta cuando ocurre es el **manejador** (*handler*).

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir café</button>
```

## 💻 Código

El archivo [`01-que-es-un-evento.html`](../recursos/ejemplos/01-que-es-un-evento.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

function avisar(evento) {
  console.log('Ocurrió un evento de tipo ' + evento.type + ' en #' + evento.target.id);
}

pedir.addEventListener('click', avisar);
console.log('Manejador registrado: todavía no ocurrió ningún evento');
```

## 🔍 Análisis paso a paso

1. **El emisor** es el botón: es donde ocurre el evento. En una página real, quien lo provoca es la persona con un clic.
2. **El evento** es el clic: un objeto con datos (aquí, su `type` y su `target`) que el navegador entrega al manejador.
3. **El manejador** es la función `avisar`: **no se llama a mano**; el navegador la ejecuta cuando ocurre el evento.
4. **`addEventListener('click', avisar)`** registra el manejador: «cuando ocurra un clic en este botón, ejecutá `avisar`». Registrar no ejecuta nada (por eso la primera línea sale al cargar y la segunda, solo tras el clic).
5. **Se pasa `avisar` sin paréntesis:** se entrega la función; con paréntesis se la ejecutaría ya (Clase 04).
6. **Un evento es asíncrono por naturaleza:** no se sabe cuándo ocurrirá. Por eso se registra un manejador en lugar de «esperar».

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón una vez:

```text
Manejador registrado: todavía no ocurrió ningún evento
Ocurrió un evento de tipo click en #pedir
```

- Un evento es algo que ocurre y se avisa; el manejador es la función que se ejecuta.
- `addEventListener` registra el manejador; no lo ejecuta.
