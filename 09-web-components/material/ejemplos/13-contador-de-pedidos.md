# 📘 Ejemplo 13 — Contador de pedidos: integrador de la sesión 1

> 🎓 **Resultados de aprendizaje:** RA-3, RA-4, RA-5
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Cierre de la sesión 1: un **`<contador-pedidos>`** con botones «−» y «+» que arma su contenido en `connectedCallback` (sin duplicarlo si se reconecta), vigila el atributo `valor`, refleja la propiedad `valor` y **avisa** con un evento propio cuando cambia.

El HTML de partida, dentro del `<body>`:

```html
<contador-pedidos id="c" valor="2"></contador-pedidos>
```

## 💻 Código

El archivo [`13-contador-de-pedidos.html`](../recursos/ejemplos/13-contador-de-pedidos.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class ContadorPedidos extends HTMLElement {
  static get observedAttributes() {
    return ['valor'];
  }

  get valor() {
    return Number(this.getAttribute('valor'));
  }

  set valor(n) {
    this.setAttribute('valor', Math.max(0, Number(n)));
  }

  connectedCallback() {
    if (this.dataset.listo === 'si') {
      return;
    }
    this.dataset.listo = 'si';
    const menos = document.createElement('button');
    menos.textContent = '−';
    menos.addEventListener('click', () => {
      this.valor = this.valor - 1;
    });
    const cuenta = document.createElement('span');
    cuenta.className = 'cuenta';
    const mas = document.createElement('button');
    mas.textContent = '+';
    mas.addEventListener('click', () => {
      this.valor = this.valor + 1;
    });
    this.append(menos, cuenta, mas);
    this.mostrar();
  }

  attributeChangedCallback(nombre, anterior, nuevo) {
    if (anterior !== null) {
      this.dispatchEvent(new CustomEvent('cantidad-cambiada', { detail: { valor: Number(nuevo) }, bubbles: true }));
    }
    this.mostrar();
  }

  mostrar() {
    const cuenta = this.querySelector('.cuenta');
    if (cuenta !== null) {
      cuenta.textContent = this.valor;
    }
  }
}

customElements.define('contador-pedidos', ContadorPedidos);

const c = document.getElementById('c');
document.addEventListener('cantidad-cambiada', (e) => console.log('Evento cantidad-cambiada: ' + e.detail.valor));
console.log('Inicial: ' + c.valor + ', botones: ' + c.querySelectorAll('button').length);
```

## 🔍 Análisis paso a paso

1. **`connectedCallback` arma los botones y el texto** con las herramientas de la Clase 07; el aviso `dataset.listo` evita **duplicarlos** si el componente se quita y se vuelve a agregar.
2. **`valor` es una propiedad que refleja el atributo:** el `set` escribe el atributo (con un mínimo de `0`) y el `get` lo convierte a número.
3. **`attributeChangedCallback`** se ejecuta con cada cambio de `valor`: actualiza el texto y, si no es la carga inicial (`anterior` no es `null`), emite el evento propio **`cantidad-cambiada`** con `detail`.
4. **Los botones** cambian la propiedad, y la propiedad cambia el atributo: un solo camino para todo.
5. **Asignar `-5`** se corrige al mínimo (`0`): el `set` escribe `0` en el atributo y el evento sale con `0`.
6. **Combina las tres secciones:** clases (`extends`, `get`/`set`), registro y ciclo de vida, y atributos y propiedades.

## ✅ Resultado esperado

Las acciones de esta página se hicieron **por código** (en una página real las provocaría la persona). La consola muestra: dos clics en «+», uno en «−», asignar `-5`, quitar el componente y volver a agregarlo:

```text
Inicial: 2, botones: 2
Evento cantidad-cambiada: 3
Evento cantidad-cambiada: 4
Evento cantidad-cambiada: 3
Evento cantidad-cambiada: 0
Tras reconectar: 2 botones, valor 0
```

- Un componente completo combina `connectedCallback`, `observedAttributes`, `get`/`set` y un evento propio.
- Hay que evitar duplicar contenido y oyentes cuando el elemento se reconecta.
