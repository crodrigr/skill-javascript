# 📘 Ejemplo 32 — Las fases de un evento: captura, destino y burbujeo

> 🎓 **Resultados de aprendizaje:** RA-9
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

Un evento viaja en **tres fases**: **captura** (de `window` hacia abajo, hasta el elemento), **destino** (el elemento) y **burbujeo** (hacia arriba). Por defecto se escucha en el burbujeo; con `capture: true`, en la captura.

El HTML de partida, dentro del `<body>`:

```html
<div id="a">
  <div id="b">
    <button id="c">Pedir</button>
  </div>
</div>
```

## 💻 Código

El archivo [`32-fases-y-captura.html`](../recursos/ejemplos/32-fases-y-captura.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
const nombres = ['', 'captura', 'destino', 'burbujeo'];

function escuchar(id, captura) {
  document.getElementById(id).addEventListener('click', (e) => {
    console.log(id + ' ' + (captura ? '(capture)' : '(normal)') + ' → fase ' + e.eventPhase + ': ' + nombres[e.eventPhase]);
  }, captura);
}

escuchar('a', false);
escuchar('b', false);
escuchar('c', false);
escuchar('a', true);
escuchar('b', true);
```

## 🔍 Análisis paso a paso

1. **El orden es siempre el mismo:** primero la **captura** de arriba hacia abajo (`a`, `b`), luego el **destino** (`c`) y al final el **burbujeo** de abajo hacia arriba (`b`, `a`).
2. **Los manejadores de captura** se registraron **después** en el código, pero se ejecutan **antes**: la fase manda, no el orden de registro.
3. **`evento.eventPhase`:** 1 = captura, 2 = destino, 3 = burbujeo.
4. **El tercer argumento `true`** (o `{ capture: true }`) elige la fase de captura.
5. **Cuándo se usa la captura:** para interceptar un evento **antes** de que llegue a su destino (por ejemplo, para bloquearlo). Casi siempre basta el burbujeo.

## ✅ Resultado esperado

Los eventos de esta página se provocaron **por código** (en una página real los provoca la persona). Con esas acciones, la consola muestra: un clic en el botón:

```text
a (capture) → fase 1: captura
b (capture) → fase 1: captura
c (normal) → fase 2: destino
b (normal) → fase 3: burbujeo
a (normal) → fase 3: burbujeo
```

- La captura va de arriba hacia abajo; el burbujeo, de abajo hacia arriba; en medio está el destino.
- `capture: true` registra el manejador en la fase de captura.
