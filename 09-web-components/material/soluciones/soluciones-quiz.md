# 🔑 Soluciones — Quiz 01 de la Clase 09 (material docente)

No compartir este archivo con los estudiantes. Las respuestas con valores se comprobaron ejecutando el código en Chrome (las acciones se hicieron por código).

| Ítem | Tipo | Respuesta correcta | RA | Sesión |
|---|---|---|---|---|
| 1 | Selección múltiple | **B** | RA-1 | 1 |
| 2 | Identificación de resultado | **D** | RA-3 | 1 |
| 3 | Selección múltiple | **A** | RA-3 | 1 |
| 4 | Identificación de resultado | **C** | RA-4 | 1 |
| 5 | Identificación de resultado | **B** | RA-4 | 1 |
| 6 | Identificación de resultado | **D** | RA-4 | 1 |
| 7 | Identificación de resultado | **A** | RA-5 | 1 |
| 8 | Selección múltiple | **C** | RA-2 | 1 |
| 9 | Identificación de resultado | **D** | RA-6 | 2 |
| 10 | Identificación de resultado | **B** | RA-6 | 2 |
| 11 | Selección múltiple | **C** | RA-7 | 2 |
| 12 | Identificación de resultado | **A** | RA-7 | 2 |
| 13 | Identificación de resultado | **D** | RA-6 | 2 |
| 14 | Identificación de resultado | **B** | RA-8 | 2 |
| 15 | Identificación de resultado | **A** | RA-8 | 2 |
| 16 | Selección múltiple | **C** | RA-6 | 2 |
| 17 | Identificación de resultado | **B** | RA-9 | 3 |
| 18 | Identificación de resultado | **D** | RA-9 | 3 |
| 19 | Identificación de resultado | **C** | RA-9 | 3 |
| 20 | Identificación de resultado | **A** | RA-9 | 3 |
| 21 | Identificación de resultado | **B** | RA-10 | 3 |
| 22 | Identificación de resultado | **D** | RA-10 | 3 |
| 23 | Selección múltiple | **A** | RA-10 | 3 |
| 24 | Problema breve | Ver abajo | RA-5, RA-9, RA-10 | 3 |

## Justificaciones

1. **B.** Los Web Components combinan Custom Elements (la etiqueta), Shadow DOM (el árbol aislado) y Templates (los moldes).
2. **D.** `customElements.get` devuelve la clase registrada (`true`) o `undefined` si el nombre no se registró.
3. **A.** El nombre lleva minúsculas y al menos un guion; los demás dan `SyntaxError`.
4. **C.** El constructor se ejecuta una vez; `connectedCallback` y `disconnectedCallback`, cada vez que el elemento entra o sale de la página.
5. **B.** Antes del registro la etiqueta es un elemento genérico (`:defined` falso); al registrar se actualiza (*upgrade*).
6. **D.** Al registrar se informa el atributo vigilado que ya estaba (`a=1`); después, el cambio de `a`. `b` no está en `observedAttributes`.
7. **A.** Los atributos son siempre texto: `getAttribute` devuelve el `string` `5` aunque se haya escrito un número.
8. **C.** En una clase derivada, `this` no existe hasta que `super()` crea el objeto: usarlo antes da `ReferenceError`.
9. **D.** El CSS de la página no entra en la sombra: el párrafo de adentro conserva el color por defecto (negro).
10. **B.** `document.querySelector` no encuentra lo que está en una sombra (`null`); `shadowRoot.querySelector` sí.
11. **C.** `:host` apunta al elemento anfitrión; entre paréntesis se pone una condición sobre él (aquí, el atributo).
12. **A.** Las variables CSS atraviesan la sombra: el párrafo toma el valor de `--c` definido en la página.
13. **D.** Con `mode: 'closed'`, `shadowRoot` devuelve `null`.
14. **B.** Desde afuera de la sombra, `event.target` es el anfitrión (*retargeting*).
15. **A.** Un evento propio necesita `composed: true` para salir de la sombra: solo `b` llega a `document`.
16. **C.** Un elemento que ya aloja una sombra no puede crear otra: `NotSupportedError`.
17. **B.** El contenido de un `<template>` es inerte: `document` no lo encuentra, pero está en `template.content`.
18. **D.** Agregar `content` sin clonar lo mueve y vacía la plantilla; el clon de una plantilla vacía no agrega nada.
19. **C.** El `<b slot="n">` va al slot con nombre; el texto, que no declara `slot`, va al slot por defecto (un nodo de texto).
20. **A.** Sin hijos asignados, `assignedNodes()` está vacío; con `flatten: true` se obtiene el contenido de reserva.
21. **B.** Se clona la plantilla una vez por elemento del arreglo: tres clones, tres elementos.
22. **D.** `textContent` muestra las etiquetas como texto (sin elementos hijos); `innerHTML` las interpreta (un elemento `<b>`).
23. **A.** Los atributos son siempre texto; los valores complejos (objetos, arreglos) se pasan por propiedad.

## Ítem 24 — Problema breve

Una solución posible (se ejecutó en Chrome, con clics por código):

```js
class EtiquetaProducto extends HTMLElement {
  static get observedAttributes() {
    return ['nombre'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).append(document.getElementById('tpl').content.cloneNode(true));
  }

  attributeChangedCallback(atributo, anterior, nuevo) {
    this.shadowRoot.querySelector('.nombre').textContent = nuevo;
    console.log('Nombre: ' + nuevo);
  }
}

customElements.define('etiqueta-producto', EtiquetaProducto);
```

Salida:

```text
Nombre: Café
Nombre: Té
Té
```

Criterios: clona la plantilla en la sombra; muestra el atributo `nombre` en el `<h3>`; vigila `nombre` con `observedAttributes` y actualiza el `<h3>` en `attributeChangedCallback`.
