# 📘 Ejemplo 15 — target y currentTarget con elementos anidados

> 🎓 **Resultados de aprendizaje:** RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un manejador en `<ul>` recibe también los clics de sus hijos. `target` dice **dónde** se hizo clic; `currentTarget`, **quién escucha**.

El HTML de partida, dentro del `<body>`:

```html
<ul id="menu">
  <li id="cafe">Café <button id="pedir-cafe">Pedir</button></li>
  <li id="te">Té</li>
</ul>
```

## 💻 Código

El archivo [`15-target-y-current-target.html`](../recursos/ejemplos/15-target-y-current-target.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const menu = document.getElementById('menu');

menu.addEventListener('click', (evento) => {
  console.log('target: ' + evento.target.id + ' (' + evento.target.tagName + ')');
  console.log('currentTarget: ' + evento.currentTarget.id);
  console.log('target es currentTarget: ' + (evento.target === evento.currentTarget));
});
```

## 🔍 Análisis paso a paso

1. **El manejador está solo en el `<ul>`,** pero escucha los clics de todo lo que hay dentro: los eventos **suben** (propagación, sección 9).
2. **`currentTarget` es siempre `menu`:** es donde está el manejador.
3. **`target` cambia:** es el elemento exacto donde ocurrió el clic (el botón, el `<li>` o la propia lista).
4. **Solo en el tercer caso coinciden.**
5. **Esta diferencia es la base de la delegación** (Ejemplo 34): un solo manejador en el padre atiende a muchos hijos.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: un clic en el botón, otro en el `<li>` del té y otro en la lista:

```text
target: pedir-cafe (BUTTON)
currentTarget: menu
target es currentTarget: false
target: te (LI)
currentTarget: menu
target es currentTarget: false
target: menu (UL)
currentTarget: menu
target es currentTarget: true
```

- `target` es donde ocurrió el evento; `currentTarget`, donde está el manejador.
- Un manejador en el padre recibe los eventos de los hijos.
