# 📘 Ejemplo 29 — El slot por defecto

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un **`<slot>`** (*ranura*) es un **hueco** en la sombra donde se muestran los **hijos** que la página puso dentro de la etiqueta. El contenido que se escribe **dentro del `<slot>`** es el **de reserva**.

El HTML de partida, dentro del `<body>`:

```html
<aviso-aroma id="a1">Pedido listo</aviso-aroma>
<aviso-aroma id="a2"></aviso-aroma>
```

## 💻 Código

El archivo [`29-slot-por-defecto.html`](../recursos/ejemplos/29-slot-por-defecto.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class AvisoAroma extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = '<p><strong>Aviso:</strong> <slot>Sin mensaje</slot></p>';
  }
}

customElements.define('aviso-aroma', AvisoAroma);

for (const id of ['a1', 'a2']) {
  const aviso = document.getElementById(id);
  const ranura = aviso.shadowRoot.querySelector('slot');
  const asignados = ranura.assignedNodes();
  console.log(id + ' → nodos asignados: ' + asignados.length + (asignados.length > 0 ? ' ("' + asignados[0].textContent + '")' : ''));
  const visibles = [];
  for (const nodo of ranura.assignedNodes({ flatten: true })) {
    visibles.push(nodo.textContent);
  }
  console.log(id + ' → lo que muestra el slot: ' + visibles.join(''));
  console.log(id + ' → hijos en el HTML (no cambian): ' + aviso.childNodes.length);
}
```

## 🔍 Análisis paso a paso

1. **`<slot>`** solo funciona **dentro de una sombra**.
2. **`a1` tiene un hijo** (el texto `Pedido listo`): se **proyecta** en el `<slot>`; `assignedNodes()` lo lista.
3. **`a2` no tiene hijos:** `assignedNodes()` está vacío y el `<slot>` muestra su **contenido de reserva** (`Sin mensaje`); `assignedNodes({ flatten: true })` devuelve lo que realmente se muestra (los hijos o, si no hay, el de reserva).
4. **El HTML original no cambia** (los hijos siguen siendo hijos de `<aviso-aroma>`); la sombra solo decide **dónde se dibujan**. A ese HTML se lo llama *light DOM* («DOM claro»).
5. **Para qué sirve:** el componente define la estructura y la página aporta el contenido, con HTML normal.
6. **Estilos:** el contenido proyectado se estiliza desde la página; `::slotted()` permite estilizarlo desde la sombra (más adelante).

## ✅ Resultado esperado

Al abrir `29-slot-por-defecto.html`, la consola muestra:

```text
a1 → nodos asignados: 1 ("Pedido listo")
a1 → lo que muestra el slot: Pedido listo
a1 → hijos en el HTML (no cambian): 1
a2 → nodos asignados: 0
a2 → lo que muestra el slot: Sin mensaje
a2 → hijos en el HTML (no cambian): 0
```

- `<slot>` es un hueco donde se muestran los hijos del componente; su contenido es el de reserva.
- Los hijos siguen en el HTML original; la sombra decide dónde se ven.
