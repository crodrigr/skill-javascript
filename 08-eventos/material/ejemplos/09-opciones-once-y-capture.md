# 📘 Ejemplo 09 — Las opciones de addEventListener: once y capture

> 🎓 **Resultados de aprendizaje:** RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

`addEventListener` admite un tercer argumento con **opciones**. La más práctica es **`once`**: el manejador se ejecuta **una sola vez** y se quita solo.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`09-opciones-once-y-capture.html`](../recursos/ejemplos/09-opciones-once-y-capture.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

pedir.addEventListener('click', () => console.log('bienvenida (once)'), { once: true });
pedir.addEventListener('click', () => console.log('pedido registrado'));

function f() {
  console.log('f se ejecutó');
}

pedir.addEventListener('click', f);
pedir.addEventListener('click', f, true);
console.log('f registrada dos veces, con capture distinto');
```

## 🔍 Análisis paso a paso

1. **`{ once: true }`:** el manejador de bienvenida se ejecuta en el **primer** clic y se **elimina**; en el segundo clic ya no está.
2. **Los otros manejadores siguen:** `once` solo afecta al que lo lleva.
3. **`capture`** (`true` o `{ capture: true }`) elige en qué **fase** de la propagación escucha el manejador (Ejemplo 32). Como `capture` forma parte de la identidad del registro, `f` registrada con y sin `capture` cuenta como **dos registros**: se ejecuta dos veces (en un elemento sin hijos, las dos en la fase de destino).
4. **`passive: true`** promete que el manejador no llamará a `preventDefault` (para pantallas táctiles y rueda); lo vemos en el Ejemplo 21.
5. **Existe además `signal`** (para quitar muchos manejadores a la vez), que veremos más adelante.

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón dos veces:

```text
f registrada dos veces, con capture distinto
f se ejecutó
bienvenida (once)
pedido registrado
f se ejecutó
--- segundo clic
f se ejecutó
pedido registrado
f se ejecutó
```

- `{ once: true }` ejecuta el manejador una sola vez y lo quita.
- `capture` forma parte de la identidad del registro.
