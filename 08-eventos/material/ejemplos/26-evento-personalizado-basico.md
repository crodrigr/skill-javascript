# 📘 Ejemplo 26 — Un evento personalizado con Event

> 🎓 **Resultados de aprendizaje:** RA-8
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Además de los eventos del navegador, se pueden **inventar** eventos propios: se crea el evento con `new Event(nombre)`, se **emite** con `dispatchEvent` y se **escucha** con `addEventListener`, igual que uno nativo.

El HTML de partida, dentro del `<body>`:

```html
<section id="tienda"><p id="estado">Tienda cerrada</p></section>
```

## 💻 Código

El archivo [`26-evento-personalizado-basico.html`](../recursos/ejemplos/26-evento-personalizado-basico.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const tienda = document.getElementById('tienda');
const estado = document.getElementById('estado');

tienda.addEventListener('tienda-abierta', (evento) => {
  estado.textContent = 'Tienda abierta';
  console.log('Escuché: ' + evento.type + ' (isTrusted: ' + evento.isTrusted + ')');
});

console.log('Antes: ' + estado.textContent);
const evento = new Event('tienda-abierta');
tienda.dispatchEvent(evento);
console.log('Después: ' + estado.textContent);
```

## 🔍 Análisis paso a paso

1. **El nombre del evento es libre:** `'tienda-abierta'`. Se recomienda minúsculas con guiones, y un nombre que diga **qué pasó** (en pasado).
2. **`new Event(nombre)`** crea el evento; **`tienda.dispatchEvent(evento)`** lo emite sobre el elemento.
3. **El manejador se ejecuta de inmediato** (de forma **síncrona**): «Después» se imprime cuando el manejador ya terminó.
4. **`isTrusted` es `false`:** todo evento emitido por código lo es.
5. **Para qué sirve:** que una parte del programa **avise** de algo sin conocer a quienes escuchan. Quien emite y quien escucha quedan **desacoplados**.

## ✅ Resultado esperado

Al abrir `26-evento-personalizado-basico.html`, la consola muestra:

```text
Antes: Tienda cerrada
Escuché: tienda-abierta (isTrusted: false)
Después: Tienda abierta
```

- `new Event(nombre)` crea un evento y `dispatchEvent` lo emite; se escucha como uno nativo.
- Los manejadores de un evento emitido por código se ejecutan en el acto.
