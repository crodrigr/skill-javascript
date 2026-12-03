# 📘 Ejemplo 11 — attributeChangedCallback y observedAttributes

> 🎓 **Resultados de aprendizaje:** RA-4
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

El navegador avisa cuando **cambia un atributo**, pero solo de los que el componente **vigila**: los lista una propiedad `static get observedAttributes()`. El *callback* recibe el nombre, el valor **anterior** y el **nuevo**.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t" nombre="Café" precio="4.5" color="rojo"></tarjeta-producto>
```

## 💻 Código

El archivo [`11-attribute-changed-callback.html`](../recursos/ejemplos/11-attribute-changed-callback.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  static get observedAttributes() {
    return ['nombre', 'precio'];
  }

  attributeChangedCallback(nombre, anterior, nuevo) {
    console.log('attributeChangedCallback: ' + nombre + ' ' + anterior + ' → ' + nuevo);
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);
console.log('--- registrada');

const t = document.getElementById('t');
t.setAttribute('nombre', 'Té');
t.setAttribute('precio', '3.2');
t.setAttribute('color', 'azul');
t.removeAttribute('precio');
t.setAttribute('nombre', 'Té');
console.log('--- fin');
```

## 🔍 Análisis paso a paso

1. **`static get observedAttributes()`** devuelve el arreglo de nombres vigilados: `nombre` y `precio`.
2. **Al registrar,** el navegador llama al *callback* por cada atributo vigilado que **ya está** en la etiqueta (valor anterior `null`).
3. **`setAttribute` y `removeAttribute`** disparan el *callback* (al quitar, el valor nuevo es `null`).
4. **`color` no está en la lista,** así que su cambio **no** se informa.
5. **Escribir el mismo valor otra vez** (`nombre` a `Té`) también dispara el *callback* (anterior y nuevo iguales): el componente debe tolerarlo.
6. **Para qué sirve:** actualizar lo que se muestra cuando cambia la configuración, sin volver a crear el componente.

## ✅ Resultado esperado

Al abrir `11-attribute-changed-callback.html`, la consola muestra:

```text
attributeChangedCallback: nombre null → Café
attributeChangedCallback: precio null → 4.5
--- registrada
attributeChangedCallback: nombre Café → Té
attributeChangedCallback: precio 4.5 → 3.2
attributeChangedCallback: precio 3.2 → null
attributeChangedCallback: nombre Té → Té
--- fin
```

- `observedAttributes` lista los atributos vigilados; `attributeChangedCallback(nombre, anterior, nuevo)` se ejecuta cuando cambian.
- Los atributos que no están en la lista no se informan.
