# 📘 Ejemplo 17 — Eventos del teclado

> 🎓 **Resultados de aprendizaje:** RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

`keydown` ocurre al pulsar una tecla y `keyup` al soltarla. `key` dice **qué carácter o tecla** es; `code`, **qué tecla física**.

El HTML de partida, dentro del `<body>`:

```html
<form id="formulario"><input id="buscar" type="text" name="buscar" placeholder="Buscar producto"></form>
```

## 💻 Código

El archivo [`17-eventos-del-teclado.html`](../recursos/ejemplos/17-eventos-del-teclado.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const buscar = document.getElementById('buscar');

buscar.addEventListener('keydown', (e) => {
  console.log('keydown → key: ' + e.key + ', code: ' + e.code + ', repeat: ' + e.repeat);
  if (e.key === 'Enter') {
    console.log('Buscando: ' + buscar.value);
  }
});
buscar.addEventListener('keyup', (e) => console.log('keyup → key: ' + e.key));
```

## 🔍 Análisis paso a paso

1. **`key`** es el valor de la tecla (`'a'`, `'Enter'`, `'Escape'`); cambia con el idioma y con Shift. **`code`** es la tecla física (`'KeyA'`) y no cambia con el idioma.
2. **`repeat`** es `true` si la tecla se mantiene pulsada y el navegador repite el evento.
3. **Un uso típico:** reaccionar a `Enter` o `Escape` comparando `e.key`.
4. **`keypress` está en desuso:** se usan `keydown` y `keyup`.
5. **Aquí los eventos se emitieron con `KeyboardEvent`;** en una página real los genera la persona al escribir.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra:

```text
keydown → key: a, code: KeyA, repeat: false
keyup → key: a
keydown → key: Enter, code: Enter, repeat: false
Buscando: café
```

- `keydown` y `keyup` informan de la tecla con `key` (valor) y `code` (tecla física).
- Se compara `e.key` para detectar teclas como `Enter` o `Escape`.
