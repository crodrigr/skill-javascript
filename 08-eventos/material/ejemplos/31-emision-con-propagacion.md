# 📘 Ejemplo 31 — Emisión con propagación: bubbles

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Con `bubbles: true`, el evento emitido en un elemento **sube** por sus ancestros: los manejadores del `<ul>` y del `<div>` también lo escuchan.

El HTML de partida, dentro del `<body>`:

```html
<div id="tienda">
  <ul id="menu">
    <li id="cafe">Café</li>
  </ul>
</div>
```

## 💻 Código

El archivo [`31-emision-con-propagacion.html`](../recursos/ejemplos/31-emision-con-propagacion.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const tienda = document.getElementById('tienda');
const menu = document.getElementById('menu');
const cafe = document.getElementById('cafe');

tienda.addEventListener('seleccionado', (e) => console.log('tienda escucha (target: ' + e.target.id + ')'));
menu.addEventListener('seleccionado', (e) => console.log('menu escucha (target: ' + e.target.id + ')'));
cafe.addEventListener('seleccionado', (e) => console.log('cafe escucha (target: ' + e.target.id + ')'));

console.log('--- sin bubbles');
cafe.dispatchEvent(new CustomEvent('seleccionado'));

console.log('--- con bubbles');
cafe.dispatchEvent(new CustomEvent('seleccionado', { bubbles: true }));
```

## 🔍 Análisis paso a paso

1. **Sin `bubbles`:** solo escucha el elemento donde se emitió.
2. **Con `bubbles: true`:** el evento sube del elemento a su padre, al padre del padre… (`cafe` → `menu` → `tienda`, y luego `body`, `html`, `document` y `window`).
3. **`target` no cambia** durante el viaje (siempre `cafe`); `currentTarget` va cambiando.
4. **Elegir:** un evento que **avisa a un solo interesado** no necesita burbujear; uno que cualquier ancestro puede querer atender (para delegar), sí.
5. **Los eventos nativos** como `click` burbujean siempre (su `bubbles` es `true`).

## ✅ Resultado esperado

Al abrir `31-emision-con-propagacion.html`, la consola muestra:

```text
--- sin bubbles
cafe escucha (target: cafe)
--- con bubbles
cafe escucha (target: cafe)
menu escucha (target: cafe)
tienda escucha (target: cafe)
```

- `bubbles: true` hace que el evento suba por los ancestros del elemento emisor.
- `target` no cambia en el viaje; `currentTarget` sí.
