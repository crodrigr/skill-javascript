# 📘 Ejemplo 18 — Eventos de formulario: input, change y submit

> 🎓 **Resultados de aprendizaje:** RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Los formularios emiten `input` (cada cambio del valor), `change` (al terminar el cambio) y `submit` (al enviar).

El HTML de partida, dentro del `<body>`:

```html
<form id="pedido">
  <input id="producto" type="text" name="producto">
  <button type="submit">Enviar</button>
</form>
```

## 💻 Código

El archivo [`18-eventos-de-formulario.html`](../recursos/ejemplos/18-eventos-de-formulario.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const form = document.getElementById('pedido');
const producto = document.getElementById('producto');

producto.addEventListener('input', (e) => console.log('input → ' + e.target.value));
producto.addEventListener('change', (e) => console.log('change → ' + e.target.value));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  console.log('submit → se enviaría: ' + producto.value);
});
```

## 🔍 Análisis paso a paso

1. **`input`** se dispara **con cada cambio** del valor (cada letra); **`change`** al **confirmarlo** (al salir del campo o pulsar Enter).
2. **`submit`** se emite en el **formulario** (no en el botón) y es **cancelable**.
3. **`e.preventDefault()`** evita que el navegador envíe y recargue la página: lo vemos en la sección 5.2.
4. **`requestSubmit()`** dispara el evento `submit` como lo haría un clic en «Enviar» (a diferencia de `submit()`, que **no** lo dispara).
5. **Cambiar `value` por código no emite `input` ni `change`:** por eso se emitieron a mano.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra:

```text
input → Té
change → Té
submit → se enviaría: Té
```

- `input` ocurre en cada cambio; `change`, al confirmar; `submit`, al enviar el formulario.
- Cambiar `value` por código no dispara `input` ni `change`.
