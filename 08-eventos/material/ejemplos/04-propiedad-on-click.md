# 📘 Ejemplo 04 — La propiedad onclick: un solo manejador

> 🎓 **Resultados de aprendizaje:** RA-2
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Cada evento tiene también una **propiedad** (`onclick`, `onkeydown`…) en el elemento. Sirve igual que el atributo, pero se asigna desde JavaScript. Tiene un límite: **un solo manejador** por evento.

El HTML de partida, dentro del `<body>`:

```html
<button id="pedir">Pedir</button>
```

## 💻 Código

El archivo [`04-propiedad-on-click.html`](../recursos/ejemplos/04-propiedad-on-click.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const pedir = document.getElementById('pedir');

pedir.onclick = () => console.log('Primer manejador');
pedir.onclick = () => console.log('Segundo manejador');
console.log('Tipo de la propiedad: ' + typeof pedir.onclick);

function saludar() {
  console.log('Hola desde saludar');
}

pedir.onclick = saludar();
console.log('Después de asignar saludar(): ' + pedir.onclick);
```

## 🔍 Análisis paso a paso

1. **`pedir.onclick = función`** asigna el manejador. Como la propiedad guarda **uno solo**, la segunda asignación **reemplaza** a la primera (el «Primer manejador» nunca se ejecuta).
2. **El error típico:** `pedir.onclick = saludar();` con paréntesis **ejecuta** `saludar` en ese momento (sale «Hola desde saludar» al cargar) y asigna lo que devuelve (`undefined`, así que la propiedad queda en `null`: sin manejador): por eso el primer clic no muestra nada. Hay que asignar la función **sin** paréntesis.
3. **`pedir.onclick = null`** quita el manejador.
4. **Cuándo conviene:** casi nunca más que para pruebas rápidas. Si otro código asigna `onclick` después, pisa el tuyo (sin avisar).
5. **La alternativa** es `addEventListener`, que acumula manejadores sin pisarlos (sección 4).

## ✅ Resultado esperado

Al abrir la página, sin hacer clic, la consola muestra solo lo que escribe el código al cargar. Con los clics que se indican (en la verificación se hicieron por código con `click()`), queda así: pulsando el botón (sin manejador útil), asignando uno nuevo, pulsando, quitándolo con `onclick = null` y pulsando otra vez:

```text
Tipo de la propiedad: function
Hola desde saludar
Después de asignar saludar(): null
Un manejador nuevo
Tras onclick = null, el clic ya no hace nada
```

- La propiedad `onclick` guarda un solo manejador: asignar otro reemplaza el anterior.
- Se asigna la función sin paréntesis; con paréntesis se ejecuta en el acto.
