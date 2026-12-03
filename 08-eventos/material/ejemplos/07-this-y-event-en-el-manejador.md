# 📘 Ejemplo 07 — this y event dentro de un manejador

> 🎓 **Resultados de aprendizaje:** RA-3
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Dentro de un manejador hay dos datos útiles: **`event`** (el objeto del evento) y **`this`** (a qué apunta). Su valor depende de **cómo** se escribió el manejador.

El HTML de partida, dentro del `<body>`:

```html
<button id="normal" onclick="console.log('atributo → this: ' + this.id + ', event.type: ' + event.type)">Atributo</button>
<button id="uno">Función normal y flecha</button>
```

## 💻 Código

El archivo [`07-this-y-event-en-el-manejador.html`](../recursos/ejemplos/07-this-y-event-en-el-manejador.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const uno = document.getElementById('uno');

uno.addEventListener('click', function (evento) {
  console.log('función normal → this: ' + this.id + ', currentTarget: ' + evento.currentTarget.id);
});

uno.addEventListener('click', (evento) => {
  console.log('flecha → this es window: ' + (this === window) + ', currentTarget: ' + evento.currentTarget.id);
});
```

## 🔍 Análisis paso a paso

1. **En un atributo HTML**, `this` es el **elemento** y `event` está disponible sin declararlo.
2. **En una función normal** registrada con `addEventListener`, `this` también es el **elemento** (el mismo que `evento.currentTarget`).
3. **En una función de flecha**, `this` **no** es el elemento: es el `this` del lugar donde se escribió la flecha (aquí, `window`).
4. **Para ser independiente** de `this`, usá siempre `evento.currentTarget` (el elemento que tiene el manejador) o `evento.target` (donde ocurrió).
5. **El objeto `event`** llega siempre como primer parámetro del manejador; se puede llamar como quieras (`evento`, `e`).
6. **Lo veremos en detalle** en la sección 5 (propiedades del evento).

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón con atributo y después el segundo:

```text
atributo → this: normal, event.type: click
función normal → this: uno, currentTarget: uno
flecha → this es window: true, currentTarget: uno
```

- `this` es el elemento en un atributo y en una función normal; en una flecha, no.
- `evento.currentTarget` es una forma segura de obtener el elemento.
