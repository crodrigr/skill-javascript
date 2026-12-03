# 📘 Ejemplo 02 — Repaso mínimo de clases

> 🎓 **Resultados de aprendizaje:** RA-2
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Los Custom Elements se escriben con **clases**. Este ejemplo repasa solo lo necesario: `class`, `constructor`, métodos y `new`. (Es el único tema nuevo de lenguaje del módulo.)

El HTML de partida, dentro del `<body>`:

```html
<p>Esta página solo usa la consola.</p>
```

## 💻 Código

El archivo [`02-repaso-de-clases.html`](../recursos/ejemplos/02-repaso-de-clases.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

  descripcion() {
    return this.nombre + ' a $' + this.precio;
  }
}

const cafe = new Producto('Café', 4.5);
const te = new Producto('Té', 3.2);

console.log(cafe.descripcion());
console.log(te.descripcion());
console.log('typeof Producto: ' + typeof Producto);
console.log('cafe instanceof Producto: ' + (cafe instanceof Producto));
console.log('Son objetos distintos: ' + (cafe !== te));
```

## 🔍 Análisis paso a paso

1. **`class Producto { … }`** es un molde para crear objetos con la misma forma (Clase 03).
2. **`constructor(nombre, precio)`** se ejecuta **al crear** cada objeto con `new`; `this` es el objeto nuevo.
3. **Los métodos** (`descripcion`) se escriben **sin `function`** y se llaman con el punto.
4. **`new Producto(…)`** crea un objeto nuevo cada vez: `cafe` y `te` son distintos.
5. **`typeof Producto` es `function`:** por debajo, una clase sigue siendo una función; `instanceof` pregunta si un objeto salió de ese molde.
6. **Lo que no vemos:** campos privados (`#x`) y otros patrones de clases; no hacen falta para los componentes.

## ✅ Resultado esperado

Al abrir `02-repaso-de-clases.html`, la consola muestra:

```text
Café a $4.5
Té a $3.2
typeof Producto: function
cafe instanceof Producto: true
Son objetos distintos: true
```

- Una clase es un molde: el `constructor` arma cada objeto y los métodos le dan comportamiento.
- `new Clase(…)` crea un objeto; `instanceof` comprueba de qué clase salió.
