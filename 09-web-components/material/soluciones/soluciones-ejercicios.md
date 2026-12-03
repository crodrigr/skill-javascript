# 🔑 Soluciones — Ejercicios de la Clase 09 (material docente)

No compartir este archivo con los estudiantes. Cada solución se ejecutó en Chrome sobre el HTML y el CSS del ejercicio (las de animación, en tiempo real, dos veces): pasa `validar_js.py --nivel 9` (sintaxis y alcance) y produce la salida indicada. Las acciones de la verificación (clics y cambios) se hicieron por código.

---

## 🟢 Básico 01 — Mi primera etiqueta

```js
class TarjetaProducto extends HTMLElement {
  connectedCallback() {
    this.textContent = this.getAttribute('nombre') + ' — $' + this.getAttribute('precio');
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const tarjetas = document.querySelectorAll('tarjeta-producto');
console.log('Tarjetas: ' + tarjetas.length);
console.log(tarjetas[0].textContent);
console.log(tarjetas[1].textContent);
console.log('Es una TarjetaProducto: ' + (tarjetas[0] instanceof TarjetaProducto));
console.log('Nombre registrado: ' + (customElements.get('tarjeta-producto') === TarjetaProducto));
```

**Salida:**

```text
Tarjetas: 2
Café — $4.5
Té — $3.2
Es una TarjetaProducto: true
Nombre registrado: true
```

**Respuesta.** El guion garantiza que HTML nunca use ese nombre para una etiqueta propia. Sin guion, `define` lanza `SyntaxError: … "tarjeta" is not a valid custom element name`.

---

## 🟡 Intermedio 01 — El ciclo de vida de un aviso

```js
class AvisoAroma extends HTMLElement {
  static get observedAttributes() {
    return ['texto'];
  }

  constructor() {
    super();
    console.log('constructor');
  }

  connectedCallback() {
    console.log('connectedCallback → texto: ' + this.getAttribute('texto'));
  }

  attributeChangedCallback(nombre, anterior, nuevo) {
    console.log('attributeChangedCallback → ' + nombre + ': ' + anterior + ' → ' + nuevo);
  }

  disconnectedCallback() {
    console.log('disconnectedCallback');
  }
}

customElements.define('aviso-aroma', AvisoAroma);

const zona = document.getElementById('zona');
console.log('1. Crear');
const aviso = document.createElement('aviso-aroma');
console.log('2. Poner el texto');
aviso.setAttribute('texto', 'Pedido listo');
console.log('3. Agregar');
zona.append(aviso);
console.log('4. Cambiar el texto');
aviso.setAttribute('texto', 'Pedido entregado');
console.log('5. Atributo que no se vigila');
aviso.setAttribute('color', 'rojo');
console.log('6. Quitar');
aviso.remove();
console.log('7. Volver a agregar');
zona.append(aviso);
```

**Salida:**

```text
1. Crear
constructor
2. Poner el texto
attributeChangedCallback → texto: null → Pedido listo
3. Agregar
connectedCallback → texto: Pedido listo
4. Cambiar el texto
attributeChangedCallback → texto: Pedido listo → Pedido entregado
5. Atributo que no se vigila
6. Quitar
disconnectedCallback
7. Volver a agregar
connectedCallback → texto: Pedido entregado
```

**Respuesta.** Una sola vez: el constructor se ejecuta cuando se crea el elemento, no cuando se reconecta. `color` no está en `observedAttributes`, así que el navegador no informa su cambio.

---

## 🔴 Desafío 01 — Contador de pedidos

```js
class ContadorPedidos extends HTMLElement {
  static get observedAttributes() {
    return ['valor'];
  }

  get maximo() {
    return Number(this.getAttribute('max')) || 5;
  }

  get valor() {
    return Number(this.getAttribute('valor')) || 0;
  }

  set valor(n) {
    this.setAttribute('valor', Math.min(this.maximo, Math.max(0, Number(n))));
  }

  connectedCallback() {
    if (this.querySelector('button') !== null) {
      return;
    }
    console.log('Armando los botones');
    const menos = document.createElement('button');
    menos.textContent = '−';
    menos.addEventListener('click', () => {
      this.valor = this.valor - 1;
    });
    const cuenta = document.createElement('span');
    const mas = document.createElement('button');
    mas.textContent = '+';
    mas.addEventListener('click', () => {
      this.valor = this.valor + 1;
    });
    this.append(menos, cuenta, mas);
    cuenta.textContent = this.valor;
  }

  attributeChangedCallback() {
    const cuenta = this.querySelector('span');
    if (cuenta !== null) {
      cuenta.textContent = this.valor;
    }
    console.log('Valor: ' + this.valor);
  }
}

customElements.define('contador-pedidos', ContadorPedidos);
```

**Salida:**

```text
Valor: 1
Armando los botones
```

**Caso A** (pulsar «+» tres veces y «−» una vez.) — salida:

```text
Valor: 1
Armando los botones
Valor: 2
Valor: 2
Valor: 2
Valor: 1
```

**Caso B** (asignar la propiedad `10`, después `-3`, y escribir el atributo `abc`.) — salida:

```text
Valor: 1
Armando los botones
Valor: 2
Valor: 0
Valor: 0
```

**Caso C** (quitar el componente, volver a agregarlo y pulsar «+».) — salida:

```text
Valor: 1
Armando los botones
Valor: 2
```

**Respuesta.** Para mantener **un solo origen de verdad**: el atributo. Así, cambiar `valor` desde JavaScript o desde el HTML da el mismo resultado y `attributeChangedCallback` actualiza la vista en ambos casos.

---

## 🟢 Básico 02 — Una sombra con estilos propios

```js
class EtiquetaPrecio extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>p { color: rgb(0, 128, 0); }</style><p id="precio"></p>';
  }

  connectedCallback() {
    this.shadowRoot.getElementById('precio').textContent = '$' + this.getAttribute('precio');
  }
}

customElements.define('etiqueta-precio', EtiquetaPrecio);

const etiqueta = document.querySelector('etiqueta-precio');
console.log('Texto: ' + etiqueta.shadowRoot.getElementById('precio').textContent);
console.log('Color de la página: ' + getComputedStyle(document.getElementById('fuera')).color);
console.log('Color de la sombra: ' + getComputedStyle(etiqueta.shadowRoot.getElementById('precio')).color);
console.log('document.getElementById("precio"): ' + document.getElementById('precio'));
```

**Salida:**

```text
Texto: $4.5
Color de la página: rgb(255, 0, 0)
Color de la sombra: rgb(0, 128, 0)
document.getElementById("precio"): null
```

**Respuesta.** Porque el CSS de la página **no entra** en la sombra: el Shadow DOM aísla los estilos en las dos direcciones. El párrafo toma el verde de su propio `<style>`.

---

## 🟡 Intermedio 02 — :host y retargeting

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    const raiz = this.attachShadow({ mode: 'open' });
    raiz.innerHTML = '<style>:host { display: block; border: 2px solid rgb(0, 0, 255); } :host([destacado]) { border-color: rgb(255, 0, 0); }</style><h3 id="nombre"></h3><button id="pedir">Pedir</button>';
    raiz.addEventListener('click', (e) => console.log('Dentro → target: ' + e.target.id));
  }

  connectedCallback() {
    this.shadowRoot.getElementById('nombre').textContent = this.getAttribute('nombre');
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const t = document.getElementById('t');
document.addEventListener('click', (e) => console.log('Fuera → target: ' + e.target.localName));

function borde() {
  return getComputedStyle(t).borderTopColor;
}

console.log('Con destacado: ' + borde());
t.removeAttribute('destacado');
console.log('Sin destacado: ' + borde());
```

**Salida:**

```text
Con destacado: rgb(255, 0, 0)
Sin destacado: rgb(0, 0, 255)
Dentro → target: pedir
Fuera → target: tarjeta-producto
```

**Respuesta.** Por el *retargeting*: desde afuera de la sombra, el navegador muestra el **anfitrión** como `event.target` para ocultar la estructura interna. `composedPath()` daría el camino completo si la sombra es abierta.

---

## 🔴 Desafío 02 — Aviso con evento público

```js
class AvisoAroma extends HTMLElement {
  static get observedAttributes() {
    return ['texto'];
  }

  constructor() {
    super();
    const raiz = this.attachShadow({ mode: 'open' });
    raiz.innerHTML = '<style>:host { display: block; border: 2px solid rgb(30, 64, 175); } :host([tipo="error"]) { border-color: rgb(185, 28, 28); }</style><p></p><button>Cerrar</button>';
    raiz.querySelector('button').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('aviso-cerrado', { detail: { texto: this.getAttribute('texto') }, bubbles: true, composed: true }));
    });
  }

  attributeChangedCallback(nombre, anterior, nuevo) {
    this.shadowRoot.querySelector('p').textContent = nuevo;
    console.log('Texto: ' + nuevo);
  }
}

customElements.define('aviso-aroma', AvisoAroma);

function estilo(id) {
  const aviso = document.getElementById(id);
  return getComputedStyle(aviso).borderTopColor + ' | ' + getComputedStyle(aviso.shadowRoot.querySelector('p')).color;
}

console.log('a → ' + estilo('a'));
console.log('b → ' + estilo('b'));
document.addEventListener('aviso-cerrado', (e) => {
  console.log('Cerrado: ' + e.detail.texto + ' (target: ' + e.target.id + ')');
});
```

**Salida:**

```text
Texto: Pedido listo
Texto: Sin stock
a → rgb(30, 64, 175) | rgb(0, 0, 0)
b → rgb(185, 28, 28) | rgb(0, 0, 0)
```

**Caso A** (cambiar el texto de `a` a `Pedido entregado`.) — salida:

```text
Texto: Pedido listo
Texto: Sin stock
a → rgb(30, 64, 175) | rgb(0, 0, 0)
b → rgb(185, 28, 28) | rgb(0, 0, 0)
Texto: Pedido entregado
```

**Caso B** (pulsar «Cerrar» del aviso `b`.) — salida:

```text
Texto: Pedido listo
Texto: Sin stock
a → rgb(30, 64, 175) | rgb(0, 0, 0)
b → rgb(185, 28, 28) | rgb(0, 0, 0)
Cerrado: Sin stock (target: b)
```

**Caso C** (pulsar «Cerrar» del aviso `a` tras cambiar su texto.) — salida:

```text
Texto: Pedido listo
Texto: Sin stock
a → rgb(30, 64, 175) | rgb(0, 0, 0)
b → rgb(185, 28, 28) | rgb(0, 0, 0)
Texto: Otro texto
Cerrado: Otro texto (target: a)
```

**Respuesta.** Sin `composed: true` el evento **no saldría de la sombra** y la página no lo recibiría. El texto interno no es rojo porque el CSS de la página no entra en la sombra (se mantiene el color por defecto, negro).

---

## 🟢 Básico 03 — Clonar una plantilla

```js
const nombres = ['Café', 'Té', 'Galleta'];
const plantilla = document.getElementById('tpl-item');
const lista = document.getElementById('lista');

console.log('Hijos de la plantilla antes: ' + plantilla.content.children.length);
for (const nombre of nombres) {
  const copia = plantilla.content.cloneNode(true);
  copia.querySelector('.item').textContent = nombre;
  lista.append(copia);
}

console.log('Elementos en la lista: ' + lista.children.length);
console.log('Primero: ' + lista.children[0].textContent);
console.log('Hijos de la plantilla después: ' + plantilla.content.children.length);
console.log('document.querySelectorAll(".item"): ' + document.querySelectorAll('.item').length);
```

**Salida:**

```text
Hijos de la plantilla antes: 1
Elementos en la lista: 3
Primero: Café
Hijos de la plantilla después: 1
document.querySelectorAll(".item"): 3
```

**Respuesta.** Porque agregar `content` sin clonar **mueve** su contenido a la página y la plantilla queda vacía: el segundo uso no tendría nada que copiar. Con `cloneNode(true)` cada uso recibe una copia y la plantilla sigue intacta.

---

## 🟡 Intermedio 03 — Slots con nombre

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<h3><slot name="nombre">Sin nombre</slot></h3><p><slot name="precio">Sin precio</slot></p><div><slot></slot></div>';
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

function visible(tarjeta, nombre) {
  const selector = nombre === '' ? 'slot:not([name])' : 'slot[name="' + nombre + '"]';
  const textos = [];
  for (const nodo of tarjeta.shadowRoot.querySelector(selector).assignedNodes({ flatten: true })) {
    textos.push(nodo.textContent);
  }
  return textos.join('').replace(/\s+/g, ' ').trim();
}

for (const id of ['t1', 't2']) {
  const tarjeta = document.getElementById(id);
  console.log(id + ' → nombre: ' + visible(tarjeta, 'nombre') + ' | precio: ' + visible(tarjeta, 'precio') + ' | resto: "' + visible(tarjeta, '') + '"');
}
const em = document.querySelector('#t1 em');
console.log('El <em> va al slot sin nombre: ' + (em.assignedSlot.name === ''));
console.log('Hijos de t1 en el HTML: ' + document.getElementById('t1').children.length);
```

**Salida:**

```text
t1 → nombre: Café | precio: $4.5 | resto: "Recién molido"
t2 → nombre: Sin nombre | precio: Sin precio | resto: ""
El <em> va al slot sin nombre: true
Hijos de t1 en el HTML: 3
```

**Respuesta.** Porque `t2` no tiene hijos con `slot="nombre"` ni `slot="precio"`: cada `<slot>` muestra su **contenido de reserva**. El HTML de `t1` **no cambió** (siguen siendo sus tres hijos): la sombra solo decide dónde se dibujan.

---

## 🔴 Desafío 03 — Lista del menú con plantilla y eventos

```js
class ListaMenu extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._productos = [];
    this.shadowRoot.addEventListener('click', (e) => {
      const boton = e.target.closest('.pedir');
      if (boton === null) {
        return;
      }
      const tarjeta = boton.closest('.tarjeta');
      this.dispatchEvent(new CustomEvent('producto-agregado', {
        detail: { nombre: tarjeta.dataset.nombre, precio: Number(tarjeta.dataset.precio) },
        bubbles: true,
        composed: true
      }));
    });
  }

  get productos() {
    return this._productos;
  }

  set productos(valor) {
    this._productos = valor;
    const tarjetas = [];
    for (const producto of valor) {
      const copia = document.getElementById('tpl-tarjeta').content.cloneNode(true);
      copia.querySelector('.nombre').textContent = producto.nombre;
      copia.querySelector('.precio').textContent = '$' + producto.precio;
      copia.querySelector('.tarjeta').dataset.nombre = producto.nombre;
      copia.querySelector('.tarjeta').dataset.precio = producto.precio;
      tarjetas.push(copia);
    }
    this.shadowRoot.replaceChildren(...tarjetas);
    let hijos = 0;
    for (const nombre of this.shadowRoot.querySelectorAll('.nombre')) {
      hijos = hijos + nombre.children.length;
    }
    console.log('Dibujadas: ' + this.shadowRoot.querySelectorAll('.tarjeta').length + ' | elementos dentro de los nombres: ' + hijos);
  }
}

customElements.define('lista-menu', ListaMenu);

document.addEventListener('producto-agregado', (e) => {
  console.log('Pedido: ' + e.detail.nombre + ' a $' + e.detail.precio);
});
```

**Salida:**

```text
```

**Caso A** (asignar tres productos y pulsar «Pedir» del segundo.) — salida:

```text
Dibujadas: 3 | elementos dentro de los nombres: 0
Pedido: Té a $3.2
```

**Caso B** (asignar dos listas distintas seguidas y después una vacía.) — salida:

```text
Dibujadas: 2 | elementos dentro de los nombres: 0
Dibujadas: 1 | elementos dentro de los nombres: 0
Dibujadas: 0 | elementos dentro de los nombres: 0
```

**Caso C** (asignar un producto con etiquetas en el nombre (`Té <b>verde</b>`) y pulsar un precio (que no es un botón).) — salida:

```text
Dibujadas: 1 | elementos dentro de los nombres: 0
```

**Respuesta.** Un arreglo de objetos no cabe en un atributo (los atributos son texto), así que se pasa por **propiedad**. `replaceChildren` reemplaza **todo** el contenido, de modo que las tarjetas viejas no se acumulan al volver a dibujar.
