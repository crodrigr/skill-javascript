# 📘 Ejemplo 23 — Eventos de la ventana: resize y scroll

> 🎓 **Resultados de aprendizaje:** RA-7
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

La ventana avisa cuando cambia su tamaño (`resize`) o se desplaza la página (`scroll`). Se emiten **muchas veces seguidas**, por eso el manejador debe ser liviano.

El HTML de partida, dentro del `<body>`:

```html
<p id="info">Sin cambios</p>
```

## 💻 Código

El archivo [`23-resize-y-scroll.html`](../recursos/ejemplos/23-resize-y-scroll.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const info = document.getElementById('info');
let avisos = 0;

window.addEventListener('resize', () => {
  avisos = avisos + 1;
  info.textContent = 'Cambió el tamaño (' + avisos + ' avisos)';
  console.log('resize → ' + info.textContent);
});

window.addEventListener('scroll', () => {
  console.log('scroll → scrollY es un número: ' + (typeof window.scrollY === 'number'));
});
```

## 🔍 Análisis paso a paso

1. **Los dos eventos se escuchan en `window`.** `resize` informa del cambio de tamaño; `scroll`, del desplazamiento (`window.scrollY`).
2. **Se emiten muchas veces:** arrastrar el borde de la ventana genera decenas de eventos por segundo. Un manejador lento hace lenta la página.
3. **No hay que hacer trabajo pesado dentro:** se guarda un valor y se actualiza una vez por cuadro (Clase 07) o se limita la frecuencia.
4. **Aquí se emitieron con `dispatchEvent`** (no hay una ventana que redimensionar en la verificación).
5. **`window.innerWidth`** da el ancho actual de la ventana.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra:

```text
resize → Cambió el tamaño (1 avisos)
resize → Cambió el tamaño (2 avisos)
scroll → scrollY es un número: true
```

- `resize` y `scroll` se escuchan en `window` y se emiten muchas veces seguidas.
- Sus manejadores deben ser livianos.
