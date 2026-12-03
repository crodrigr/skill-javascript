# 📘 Ejemplo 29 — Un emisor propio con EventTarget

> 🎓 **Resultados de aprendizaje:** RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Para emitir eventos **no hace falta un elemento de la página**: `new EventTarget()` crea un objeto que emite y escucha eventos. Sirve de «tablón de avisos» entre partes del programa.

El HTML de partida, dentro del `<body>`:

```html
<p>Sin elementos: el emisor es un objeto.</p>
```

## 💻 Código

El archivo [`29-bus-de-eventos-con-event-target.html`](../recursos/ejemplos/29-bus-de-eventos-con-event-target.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const tienda = new EventTarget();
const carrito = [];

tienda.addEventListener('producto-agregado', (e) => {
  carrito.push(e.detail.nombre);
  console.log('Carrito: ' + carrito.join(', '));
});
tienda.addEventListener('producto-agregado', (e) => {
  console.log('Cocina avisada: preparar ' + e.detail.nombre);
});

function agregar(nombre) {
  tienda.dispatchEvent(new CustomEvent('producto-agregado', { detail: { nombre: nombre } }));
}

agregar('Café');
agregar('Té');
```

## 🔍 Análisis paso a paso

1. **`new EventTarget()`** crea un emisor sin interfaz: tiene `addEventListener`, `removeEventListener` y `dispatchEvent`.
2. **`agregar` no sabe quién escucha:** solo avisa. El carrito y la cocina se enteran por separado.
3. **Se pueden sumar oyentes sin tocar `agregar`:** por ejemplo, uno que cuente las ventas.
4. **Los elementos de la página son `EventTarget`;** también `window` y `document`.
5. **Aquí no hay propagación:** un `EventTarget` suelto no tiene padre.

## ✅ Resultado esperado

Al abrir `29-bus-de-eventos-con-event-target.html`, la consola muestra:

```text
Carrito: Café
Cocina avisada: preparar Café
Carrito: Café, Té
Cocina avisada: preparar Té
```

- `new EventTarget()` es un emisor sin elemento: sirve de canal de avisos.
- Quien emite no necesita conocer a quienes escuchan.
