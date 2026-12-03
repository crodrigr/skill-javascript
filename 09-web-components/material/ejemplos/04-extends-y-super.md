# 📘 Ejemplo 04 — extends y super()

> 🎓 **Resultados de aprendizaje:** RA-2
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

**`extends`** crea una clase a partir de otra: hereda sus métodos. En el constructor de la clase hija **hay que llamar a `super(...)` antes de usar `this`**. Los componentes siempre empiezan con `class X extends HTMLElement` y `super()`.

El HTML de partida, dentro del `<body>`:

```html
<p>Esta página solo usa la consola.</p>
```

## 💻 Código

El archivo [`04-extends-y-super.html`](../recursos/ejemplos/04-extends-y-super.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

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

class Bebida extends Producto {
  constructor(nombre, precio, tamanio) {
    super(nombre, precio);
    this.tamanio = tamanio;
  }

  descripcion() {
    return super.descripcion() + ' (' + this.tamanio + ')';
  }
}

const cafe = new Bebida('Café', 4.5, 'grande');
console.log(cafe.descripcion());
console.log('cafe instanceof Bebida: ' + (cafe instanceof Bebida));
console.log('cafe instanceof Producto: ' + (cafe instanceof Producto));
```

La segunda página, [`04-extends-y-super-sin-super.html`](../recursos/ejemplos/04-extends-y-super-sin-super.html) (una clase hija sin llamar a super()), tiene el mismo HTML y este código dentro de `<script>`:

```js
class Producto {
  constructor(nombre) {
    this.nombre = nombre;
  }
}

class Bebida extends Producto {
  constructor(nombre, tamanio) {
    this.tamanio = tamanio;
    super(nombre);
  }
}

console.log('Antes de crear la bebida');
const cafe = new Bebida('Café', 'grande');
console.log('Esta línea no se ejecuta');
```

## 🔍 Análisis paso a paso

1. **`class Bebida extends Producto`:** `Bebida` hereda `descripcion` y todo lo de `Producto`.
2. **`super(nombre, precio)`** llama al constructor de la clase madre: arma `nombre` y `precio`. Hay que hacerlo **antes** de tocar `this`.
3. **`super.descripcion()`** llama al método de la madre desde un método de la hija, para **extenderlo**.
4. **`instanceof`** da `true` para las dos clases: una `Bebida` también es un `Producto`.
5. **La segunda página** usa `this` antes de `super()`: da `ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor` (*hay que llamar al constructor de la clase madre antes de usar `this`*) y el programa se detiene en esa línea.
6. **En un componente** la clase madre es `HTMLElement`: por eso el constructor empieza con `super();`.

## ✅ Resultado esperado

Al abrir `04-extends-y-super.html`, la consola muestra:

```text
Café a $4.5 (grande)
cafe instanceof Bebida: true
cafe instanceof Producto: true
```

Al abrir `04-extends-y-super-sin-super.html`, la consola muestra:

```text
Antes de crear la bebida
Uncaught ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor (04-extends-y-super-sin-super.html:20)
```

- `extends` hereda de otra clase; `super(...)` llama a su constructor y va **antes** de usar `this`.
- Sin `super()`, el constructor de una clase hija da `ReferenceError`.
