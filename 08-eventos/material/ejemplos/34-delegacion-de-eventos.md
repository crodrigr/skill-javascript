# 📘 Ejemplo 34 — Delegación de eventos

> 🎓 **Resultados de aprendizaje:** RA-10
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

**Delegar** es poner **un solo manejador en el padre** y averiguar con `e.target` qué hijo originó el evento. Funciona también para los hijos que se agreguen **después**.

El HTML de partida, dentro del `<body>`:

```html
<ul id="lista">
  <li>Café <button class="quitar">Quitar</button></li>
  <li>Té <button class="quitar">Quitar</button></li>
</ul>
<p>Pedidos: <span id="cantidad">2</span></p>
```

## 💻 Código

El archivo [`34-delegacion-de-eventos.html`](../recursos/ejemplos/34-delegacion-de-eventos.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const lista = document.getElementById('lista');
const cantidad = document.getElementById('cantidad');

lista.addEventListener('click', (e) => {
  const boton = e.target.closest('.quitar');
  if (boton === null) {
    console.log('Clic fuera de un botón «Quitar»: se ignora');
    return;
  }
  const fila = boton.closest('li');
  console.log('Quitado: ' + fila.firstChild.textContent.trim());
  fila.remove();
  cantidad.textContent = lista.children.length;
});

const nuevo = document.createElement('li');
nuevo.innerHTML = 'Galleta <button class="quitar">Quitar</button>';
lista.append(nuevo);
cantidad.textContent = lista.children.length;
console.log('Pedidos: ' + cantidad.textContent + ' (un solo manejador registrado)');
```

## 🔍 Análisis paso a paso

1. **Un solo manejador** en `<ul>` atiende todos los botones: en lugar de uno por fila.
2. **`e.target.closest('.quitar')`** sube desde donde se hizo clic hasta encontrar el botón; si no hay, devuelve `null` y se ignora el clic (como el de la lista misma).
3. **Los hijos nuevos funcionan sin registrar nada:** la «Galleta» se agregó **después** de registrar el manejador y se puede quitar igual.
4. **`fila.remove()`** quita la fila (Clase 07).
5. **Ventajas:** menos manejadores, y funciona con elementos creados dinámicamente. **Condición:** el evento tiene que **burbujear** (por eso no sirve para eventos como `focus`).

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: un clic sobre la lista (fuera de un botón) y clics en los botones de la galleta y del café:

```text
Pedidos: 3 (un solo manejador registrado)
Clic fuera de un botón «Quitar»: se ignora
Quitado: Galleta
Quitado: Café
Quedan: 1
```

- Delegar es un manejador en el padre que identifica al hijo con `e.target.closest(…)`.
- Los hijos agregados después funcionan sin registrar nada.
