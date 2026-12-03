# 📘 Ejemplo 27 — CustomEvent y la propiedad detail

> 🎓 **Resultados de aprendizaje:** RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

`Event` no puede llevar datos propios. **`CustomEvent`** sí: su opción **`detail`** transporta cualquier valor (un objeto, un arreglo, un número).

El HTML de partida, dentro del `<body>`:

```html
<section id="tienda"><p id="ultimo">Nada agregado</p></section>
```

## 💻 Código

El archivo [`27-custom-event-con-detail.html`](../recursos/ejemplos/27-custom-event-con-detail.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const tienda = document.getElementById('tienda');
const ultimo = document.getElementById('ultimo');

tienda.addEventListener('producto-agregado', (evento) => {
  const { nombre, precio } = evento.detail;
  ultimo.textContent = nombre + ' ($' + precio + ')';
  console.log('Agregado: ' + nombre + ' a $' + precio);
});

tienda.dispatchEvent(new CustomEvent('producto-agregado', { detail: { nombre: 'Café', precio: 4.5 } }));
tienda.dispatchEvent(new CustomEvent('producto-agregado', { detail: { nombre: 'Té', precio: 3.2 } }));
console.log('Último: ' + ultimo.textContent);
```

## 🔍 Análisis paso a paso

1. **`new CustomEvent(nombre, { detail: … })`** crea un evento con datos.
2. **`evento.detail`** los entrega al manejador; aquí es un objeto y se **desestructura** (Clase 03).
3. **El mismo evento, con datos distintos,** se puede emitir muchas veces.
4. **`detail` es `null`** si no se indica.
5. **Conviene documentar** qué trae el `detail` de cada evento (el contrato del evento): aquí `{ nombre, precio }`.

## ✅ Resultado esperado

Al abrir `27-custom-event-con-detail.html`, la consola muestra:

```text
Agregado: Café a $4.5
Agregado: Té a $3.2
Último: Té ($3.2)
```

- `CustomEvent` agrega `detail`, la forma de enviar datos con el evento.
- `detail` suele ser un objeto; se desestructura en el manejador.
