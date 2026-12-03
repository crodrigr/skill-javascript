# 📘 Ejemplo 19 — preventDefault en un enlace

> 🎓 **Resultados de aprendizaje:** RA-6
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Muchos eventos tienen una **acción por defecto** del navegador (seguir el enlace, enviar el formulario). `preventDefault()` la **cancela**; el evento sigue su camino.

El HTML de partida, dentro del `<body>`:

```html
<a id="carta" href="carta.html">Ver la carta</a>
```

## 💻 Código

El archivo [`19-prevent-default-enlace.html`](../recursos/ejemplos/19-prevent-default-enlace.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const carta = document.getElementById('carta');

carta.addEventListener('click', (e) => {
  console.log('cancelable: ' + e.cancelable + ', defaultPrevented antes: ' + e.defaultPrevented);
  e.preventDefault();
  console.log('defaultPrevented después: ' + e.defaultPrevented);
  console.log('Se cancela la navegación; la página sigue acá');
});
```

## 🔍 Análisis paso a paso

1. **La acción por defecto** de un clic en `<a href>` es navegar. **`e.preventDefault()`** la cancela.
2. **`defaultPrevented`** pasa de `false` a `true`.
3. **`preventDefault()` no detiene el evento:** otros manejadores se siguen ejecutando (para eso existe `stopPropagation`, sección 9).
4. **Solo funciona si el evento es `cancelable`:** los clics lo son.
5. **`dispatchEvent` devuelve `false`** si algún manejador canceló el evento.
6. **Un uso típico:** convertir un enlace en un botón que hace otra cosa (abrir un panel, por ejemplo).

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra:

```text
cancelable: true, defaultPrevented antes: false
defaultPrevented después: true
Se cancela la navegación; la página sigue acá
dispatchEvent devolvió: false (false = alguien canceló el evento)
La URL no cambió: true
```

- `preventDefault()` cancela la acción por defecto (seguir el enlace); no detiene la propagación.
- `defaultPrevented` y el valor de `dispatchEvent` indican que se canceló.
