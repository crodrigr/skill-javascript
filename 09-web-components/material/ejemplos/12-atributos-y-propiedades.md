# 📘 Ejemplo 12 — Atributos y propiedades de un componente

> 🎓 **Resultados de aprendizaje:** RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un componente se configura de dos maneras: con **atributos** en el HTML (siempre **texto**) y con **propiedades** en JavaScript (cualquier valor). Con `get`/`set` se las puede mantener **sincronizadas**.

El HTML de partida, dentro del `<body>`:

```html
<tarjeta-producto id="t" nombre="Café" precio="4.5" destacado></tarjeta-producto>
```

## 💻 Código

El archivo [`12-atributos-y-propiedades.html`](../recursos/ejemplos/12-atributos-y-propiedades.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  static get observedAttributes() {
    return ['nombre', 'precio', 'destacado'];
  }

  get nombre() {
    return this.getAttribute('nombre');
  }

  set nombre(valor) {
    this.setAttribute('nombre', valor);
  }

  get precio() {
    return Number(this.getAttribute('precio'));
  }

  set precio(valor) {
    this.setAttribute('precio', valor);
  }

  get destacado() {
    return this.hasAttribute('destacado');
  }

  set destacado(valor) {
    this.toggleAttribute('destacado', Boolean(valor));
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
console.log('Atributo (texto): ' + typeof t.getAttribute('precio') + ' → propiedad (número): ' + typeof t.precio);
console.log('nombre: ' + t.nombre + ', precio: ' + t.precio + ', destacado: ' + t.destacado);

t.nombre = 'Té';
t.precio = 3.2;
console.log('Tras las propiedades → atributos: ' + t.getAttribute('nombre') + ', ' + t.getAttribute('precio'));

t.setAttribute('nombre', 'Galleta');
console.log('Tras setAttribute → propiedad nombre: ' + t.nombre);

t.destacado = false;
console.log('destacado = false → tiene el atributo: ' + t.hasAttribute('destacado'));
t.toggleAttribute('destacado');
console.log('toggleAttribute → destacado: ' + t.destacado);
console.log('HTML: ' + t.outerHTML);
```

## 🔍 Análisis paso a paso

1. **Los atributos son texto:** `getAttribute('precio')` devuelve `"4.5"` (un `string`); la propiedad `precio` lo convierte con `Number`.
2. **`set nombre(valor)` llama a `setAttribute`:** la propiedad **refleja** el atributo; así los dos siempre coinciden.
3. **`get`/`set` + `attributeChangedCallback`** permiten reaccionar al cambio venga de donde venga (HTML o JavaScript).
4. **Atributos booleanos** (`destacado`): importa si **están o no**, no su valor. `toggleAttribute(nombre, forzar)` los agrega o quita; `hasAttribute` pregunta.
5. **Cuándo conviene una propiedad y no un atributo:** para valores que no son texto (objetos, arreglos), que no caben en un atributo. Esas propiedades **no** se reflejan.
6. **Un componente robusto** admite las dos formas y mantiene un solo origen de verdad (aquí, el atributo).

## ✅ Resultado esperado

Al abrir `12-atributos-y-propiedades.html`, la consola muestra:

```text
Atributo (texto): string → propiedad (número): number
nombre: Café, precio: 4.5, destacado: true
Tras las propiedades → atributos: Té, 3.2
Tras setAttribute → propiedad nombre: Galleta
destacado = false → tiene el atributo: false
toggleAttribute → destacado: true
HTML: <tarjeta-producto id="t" nombre="Galleta" precio="3.2" destacado=""></tarjeta-producto>
```

- Los atributos son texto; las propiedades pueden ser de cualquier tipo, y `get`/`set` las sincronizan.
- Los atributos booleanos se usan por presencia: `toggleAttribute` y `hasAttribute`.
