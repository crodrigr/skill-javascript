# 📘 Ejemplo 03 — get, set y static

> 🎓 **Resultados de aprendizaje:** RA-2
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un **`get`** hace que un método se lea como una propiedad (`producto.precioConIva`); un **`set`** hace que una asignación (`producto.precio = 5`) ejecute código. **`static`** pone un método en la **clase**, no en los objetos. Los componentes usan `get`/`set` para sus propiedades y `static` para `observedAttributes`.

El HTML de partida, dentro del `<body>`:

```html
<p>Esta página solo usa la consola.</p>
```

## 💻 Código

El archivo [`03-get-set-y-static.html`](../recursos/ejemplos/03-get-set-y-static.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this._precio = precio;
  }

  get precio() {
    return this._precio;
  }

  set precio(valor) {
    this._precio = Number(valor);
    console.log('set precio → ' + this._precio);
  }

  get precioConIva() {
    return Math.round(this._precio * 1.21 * 100) / 100;
  }

  static desde(datos) {
    return new Producto(datos.nombre, datos.precio);
  }
}

const cafe = new Producto('Café', 4.5);
console.log('get precio: ' + cafe.precio);
cafe.precio = '5';
console.log('Con IVA: ' + cafe.precioConIva);
const te = Producto.desde({ nombre: 'Té', precio: 3.2 });
console.log('static desde → ' + te.nombre + ' a $' + te.precio);
console.log('cafe.desde existe: ' + (typeof cafe.desde));
```

## 🔍 Análisis paso a paso

1. **`get precio()`** se usa como `cafe.precio` (sin paréntesis) y **ejecuta** la función.
2. **`set precio(valor)`** se ejecuta con `cafe.precio = '5'`: aquí convierte el texto a número y avisa.
3. **El dato real se guarda en `_precio`** (un nombre distinto): si el `set` guardara en `this.precio`, se llamaría a sí mismo.
4. **`get precioConIva`** es una propiedad **calculada**: no se guarda, se obtiene al leerla.
5. **`static desde(datos)`** pertenece a la **clase** (`Producto.desde`); los objetos no la tienen (`cafe.desde` es `undefined`).
6. **Para los componentes:** `get`/`set` sincronizan propiedad y atributo (Ejemplo 12) y `static get observedAttributes()` lista los atributos que se vigilan (Ejemplo 11).

## ✅ Resultado esperado

Al abrir `03-get-set-y-static.html`, la consola muestra:

```text
get precio: 4.5
set precio → 5
Con IVA: 6.05
static desde → Té a $3.2
cafe.desde existe: undefined
```

- `get` y `set` hacen que leer y asignar una propiedad ejecute código.
- `static` define métodos de la clase, no de los objetos.
