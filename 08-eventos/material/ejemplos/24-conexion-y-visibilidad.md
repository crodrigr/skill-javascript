# 📘 Ejemplo 24 — Eventos del navegador: conexión y visibilidad

> 🎓 **Resultados de aprendizaje:** RA-7
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

El navegador también avisa de la **conexión** (`online`, `offline`) y de si la pestaña está **visible** (`visibilitychange`).

El HTML de partida, dentro del `<body>`:

```html
<p id="estado">Conectado</p>
```

## 💻 Código

El archivo [`24-conexion-y-visibilidad.html`](../recursos/ejemplos/24-conexion-y-visibilidad.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const estado = document.getElementById('estado');

window.addEventListener('offline', () => {
  estado.textContent = 'Sin conexión: los pedidos quedan guardados';
  console.log('offline → ' + estado.textContent);
});

window.addEventListener('online', () => {
  estado.textContent = 'Conectado';
  console.log('online → ' + estado.textContent);
});

document.addEventListener('visibilitychange', () => {
  console.log('visibilitychange → el estado es un texto: ' + (typeof document.visibilityState === 'string'));
});
```

## 🔍 Análisis paso a paso

1. **`offline` y `online`** se escuchan en `window`: la persona perdió o recuperó la conexión. `navigator.onLine` da el estado actual.
2. **`visibilitychange`** se escucha en `document`: ocurre cuando la pestaña pasa a estar oculta o visible; `document.visibilityState` vale `'visible'` o `'hidden'`.
3. **Usos típicos:** avisar al usuario, pausar animaciones o consultas cuando la pestaña está oculta.
4. **Aquí se emitieron por código:** en la verificación no se puede desconectar la red ni cambiar de pestaña.
5. **Un evento puede escucharse en distintos objetos:** `window`, `document` y elementos.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra:

```text
offline → Sin conexión: los pedidos quedan guardados
online → Conectado
visibilitychange → el estado es un texto: true
```

- `online`/`offline` avisan de la conexión; `visibilitychange`, de la visibilidad de la pestaña.
- Se escuchan en `window` o `document`, no en un elemento.
