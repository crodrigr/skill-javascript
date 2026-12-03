# 📘 Ejemplo 13 — Eventos del ratón

> 🎓 **Resultados de aprendizaje:** RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Los eventos nativos más usados son los del **ratón**: `click`, `dblclick`, `contextmenu` (botón derecho), `mouseover` y `mouseout`.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`13-eventos-del-raton.html`](../recursos/ejemplos/13-eventos-del-raton.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

for (const tipo of ['click', 'dblclick', 'contextmenu', 'mouseover', 'mouseout']) {
  pedir.addEventListener(tipo, (evento) => console.log('Ocurrió: ' + evento.type));
}
console.log('Escuchando cinco eventos del ratón');
```

## 🔍 Análisis paso a paso

1. **Un mismo manejador sirve para varios tipos:** el `for…of` registra la misma flecha para cinco eventos; `evento.type` dice cuál ocurrió.
2. **`click`:** se produce al pulsar y soltar el botón principal. **`dblclick`:** dos clics seguidos. **`contextmenu`:** botón derecho (o tecla de menú).
3. **`mouseover` / `mouseout`:** el puntero entra o sale del elemento (y también de sus hijos).
4. **Orden real en una página:** al hacer doble clic, el navegador emite `click`, `click` y por último `dblclick`. Aquí se provocaron por separado.
5. **`new MouseEvent(tipo, opciones)`** crea un evento de ratón a mano; `dispatchEvent` lo emite (sección 8).

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra:

```text
Escuchando cinco eventos del ratón
Ocurrió: mouseover
Ocurrió: click
Ocurrió: dblclick
Ocurrió: contextmenu
Ocurrió: mouseout
```

- Los eventos del ratón más usados son `click`, `dblclick`, `contextmenu`, `mouseover` y `mouseout`.
- Un mismo manejador puede registrarse para varios tipos; `evento.type` los distingue.
