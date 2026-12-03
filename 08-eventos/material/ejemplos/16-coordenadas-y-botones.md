# 📘 Ejemplo 16 — Coordenadas y botón del ratón

> 🎓 **Resultados de aprendizaje:** RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Los eventos de ratón indican **dónde** y **con qué botón**: `clientX` / `clientY` (posición en la ventana), `button` (0 izquierdo, 1 central, 2 derecho) y las teclas modificadoras (`shiftKey`, `ctrlKey`, `altKey`).

El HTML de partida, dentro del `<body>`:

```html
<div id="zona" style="width:200px;height:100px">Zona</div>
```

## 💻 Código

El archivo [`16-coordenadas-y-botones.html`](../recursos/ejemplos/16-coordenadas-y-botones.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const zona = document.getElementById('zona');

zona.addEventListener('mousedown', (e) => {
  console.log('Posición: (' + e.clientX + ', ' + e.clientY + ')');
  console.log('Botón: ' + e.button + ' | con Shift: ' + e.shiftKey + ' | con Ctrl: ' + e.ctrlKey);
});
```

## 🔍 Análisis paso a paso

1. **`mousedown`** ocurre al **pulsar** (antes que `mouseup` y `click`).
2. **`clientX` y `clientY`** son la posición del puntero **relativa a la ventana visible**; `pageX/pageY` incluyen el desplazamiento de la página.
3. **`button`** es 0 para el izquierdo, 1 para el central y 2 para el derecho.
4. **`shiftKey`, `ctrlKey`, `altKey`** indican si esa tecla estaba pulsada durante el evento.
5. **Los valores se definieron en las opciones de `MouseEvent`** (esta verificación no usa un ratón real); con un ratón real, el navegador los completa solo.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: dos pulsaciones con posiciones y botones definidos en el evento:

```text
Posición: (40, 25)
Botón: 0 | con Shift: false | con Ctrl: false
Posición: (90, 60)
Botón: 2 | con Shift: true | con Ctrl: false
```

- `clientX`/`clientY` dan la posición y `button`, el botón; `shiftKey`/`ctrlKey`/`altKey`, las teclas modificadoras.
- Se leen del objeto evento, nunca de variables globales.
