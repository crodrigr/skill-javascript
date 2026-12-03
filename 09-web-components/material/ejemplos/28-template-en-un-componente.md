# 📘 Ejemplo 28 — Una plantilla dentro de un componente

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

La combinación típica: la **estructura** va en un `<template>`; cada componente la **clona dentro de su sombra** y la completa con sus datos. El HTML se escribe una vez y no se arma con texto.

El HTML de partida, dentro del `<body>`:

```html
<template id="tpl-tarjeta">
  <article class="tarjeta">
    <h3 class="nombre"></h3>
    <p class="precio"></p>
    <button class="pedir">Pedir</button>
  </article>
</template>
<tarjeta-producto nombre="Café" precio="4.5"></tarjeta-producto>
<tarjeta-producto nombre="Té" precio="3.2"></tarjeta-producto>
```

## 💻 Código

El archivo [`28-template-en-un-componente.html`](../recursos/ejemplos/28-template-en-un-componente.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class TarjetaProducto extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const molde = document.getElementById('tpl-tarjeta');
    this.shadowRoot.replaceChildren(molde.content.cloneNode(true));
    this.shadowRoot.querySelector('.nombre').textContent = this.getAttribute('nombre');
    this.shadowRoot.querySelector('.precio').textContent = '$' + this.getAttribute('precio');
  }
}

customElements.define('tarjeta-producto', TarjetaProducto);

const tarjetas = document.querySelectorAll('tarjeta-producto');
for (const tarjeta of tarjetas) {
  console.log(tarjeta.shadowRoot.querySelector('.nombre').textContent + ' → ' + tarjeta.shadowRoot.querySelector('.precio').textContent);
}
console.log('La plantilla sigue completa: ' + document.getElementById('tpl-tarjeta').content.children.length + ' hijo');
console.log('Tarjetas en la sombra del primero: ' + tarjetas[0].shadowRoot.querySelectorAll('.tarjeta').length);
```

## 🔍 Análisis paso a paso

1. **La plantilla** (`#tpl-tarjeta`) está en el HTML de la página, con la estructura de la tarjeta.
2. **`connectedCallback`** clona la plantilla y **reemplaza** el contenido de la sombra con `replaceChildren` (así no se duplica si el componente se reconecta).
3. **Los datos** vienen de los atributos y se asignan con `textContent`: sin armar HTML con texto.
4. **La plantilla no se consume:** cada tarjeta recibió su propia copia.
5. **Nota:** la plantilla está en la página; en proyectos más grandes se crea con `document.createElement('template')` dentro del archivo del componente (Ejemplo 1).

## ✅ Resultado esperado

Al abrir `28-template-en-un-componente.html`, la consola muestra:

```text
Café → $4.5
Té → $3.2
La plantilla sigue completa: 1 hijo
Tarjetas en la sombra del primero: 1
```

- Un componente clona la plantilla dentro de su sombra y la completa con sus datos.
- `replaceChildren` evita duplicar el contenido si el componente se reconecta.
