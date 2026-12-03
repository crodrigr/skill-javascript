# 📘 Ejemplo 06 — Pasar parámetros a un manejador

> 🎓 **Resultados de aprendizaje:** RA-3
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

¿Cómo sabe el manejador **qué producto** pidió la persona? Hay que **pasarle datos**. Estas son las formas, de la más frágil a la más clara.

El HTML de partida, dentro del `<body>`:

```html
<button id="a" onclick="pedir('Café', 4.5)">Atributo HTML</button>
<button id="b">setAttribute</button>
<button id="c">Función de flecha</button>
<button id="d" onclick="pedir(this.id, 0)">Con this</button>
```

## 💻 Código

El archivo [`06-pasar-parametros.html`](../recursos/ejemplos/06-pasar-parametros.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
function pedir(producto, precio) {
  console.log('Pedido: ' + producto + ' a $' + precio);
}

document.getElementById('b').setAttribute('onclick', "pedir('Té', 3.2)");

const medialuna = { nombre: 'Medialuna', precio: 2.2 };
document.getElementById('c').addEventListener('click', () => pedir(medialuna.nombre, medialuna.precio));

console.log('Listo: cuatro botones, cuatro formas de pasar datos');
```

## 🔍 Análisis paso a paso

1. **Argumentos en el atributo** (`onclick="pedir('Café', 4.5)"`): los datos están escritos en el HTML.
2. **Con `setAttribute`:** lo mismo, pero armando un texto desde JavaScript.
3. **Con una función de flecha** (`() => pedir(…)`): la flecha **recuerda** los datos (`medialuna`) y llama a `pedir` cuando ocurre el evento. Es la forma recomendada: los datos pueden ser objetos, no solo textos.
4. **`this` en el atributo** es el **elemento** que tiene el atributo: `onclick="pedir(this.id, 0)"` le pasa su propio `id`.
5. **La flecha es necesaria:** `addEventListener('click', pedir('Té', 3.2))` ejecutaría `pedir` al registrar y registraría `undefined`.
6. **El manejador también recibe el objeto `event`** como primer parámetro, sin que lo pidas (Ejemplo 07).

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando los cuatro botones en orden:

```text
Listo: cuatro botones, cuatro formas de pasar datos
Pedido: Café a $4.5
Pedido: Té a $3.2
Pedido: Medialuna a $2.2
Pedido: d a $0
```

- Para pasar datos: argumentos en el atributo, `setAttribute` o (mejor) una función de flecha que los recuerde.
- No se escribe `pedir(…)` directamente en `addEventListener`: se ejecutaría al registrar.
