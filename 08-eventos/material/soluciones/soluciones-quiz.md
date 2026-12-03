# 🔑 Soluciones — Quiz 01 de la Clase 08 (material docente)

No compartir este archivo con los estudiantes. Las respuestas con valores se comprobaron ejecutando el código en Chrome (los eventos se provocaron por código).

| Ítem | Tipo | Respuesta correcta | RA | Sesión |
|---|---|---|---|---|
| 1 | Selección múltiple | **B** | RA-4 | 1 |
| 2 | Identificación de resultado | **D** | RA-2 | 1 |
| 3 | Identificación de resultado | **A** | RA-2 | 1 |
| 4 | Identificación de resultado | **C** | RA-4 | 1 |
| 5 | Identificación de resultado | **B** | RA-4 | 1 |
| 6 | Selección múltiple | **D** | RA-1, RA-2 | 1 |
| 7 | Identificación de resultado | **A** | RA-4 | 1 |
| 8 | Selección múltiple | **C** | RA-3 | 1 |
| 9 | Identificación de resultado | **D** | RA-5 | 2 |
| 10 | Identificación de resultado | **B** | RA-6 | 2 |
| 11 | Selección múltiple | **C** | RA-5 | 2 |
| 12 | Identificación de resultado | **A** | RA-6 | 2 |
| 13 | Selección múltiple | **D** | RA-7 | 2 |
| 14 | Identificación de resultado | **B** | RA-7 | 2 |
| 15 | Identificación de resultado | **A** | RA-6 | 2 |
| 16 | Identificación de resultado | **C** | RA-5 | 2 |
| 17 | Identificación de resultado | **B** | RA-8 | 3 |
| 18 | Identificación de resultado | **D** | RA-8 | 3 |
| 19 | Identificación de resultado | **C** | RA-9 | 3 |
| 20 | Identificación de resultado | **A** | RA-9 | 3 |
| 21 | Identificación de resultado | **B** | RA-10 | 3 |
| 22 | Selección múltiple | **D** | RA-10 | 3 |
| 23 | Identificación de resultado | **A** | RA-10 | 3 |
| 24 | Problema breve | Ver abajo | RA-8, RA-9, RA-10 | 3 |

## Justificaciones

1. **B.** `addEventListener` acumula manejadores; la propiedad `onclick` y el atributo comparten una sola ranura y la reemplazan.
2. **D.** Con paréntesis, `saludar()` se ejecuta en el acto (muestra `hola`) y devuelve `undefined`; la propiedad queda en `null` y `typeof null` es `object`.
3. **A.** La propiedad `onclick` guarda un solo manejador: la segunda asignación reemplaza a la primera.
4. **C.** Registrar **la misma función** dos veces con las mismas opciones no la duplica.
5. **B.** La segunda flecha es **otra función**: `removeEventListener` necesita la misma referencia, así que no quita nada.
6. **D.** El atributo se evalúa **al hacer clic**: ahí da `ReferenceError`, sin afectar al script ya ejecutado.
7. **A.** `{ once: true }` ejecuta el manejador una vez y lo quita: `A` aparece solo en el primer clic.
8. **C.** En una función normal, `this` es el elemento; en una flecha es el `this` del lugar donde se escribió. `evento.currentTarget` sirve en ambos casos.
9. **D.** `target` es el elemento donde ocurrió el clic (`b`); `currentTarget`, el que tiene el manejador (`u`).
10. **B.** `dispatchEvent` devuelve `false` si el evento cancelable fue cancelado; un evento sin `cancelable: true` ignora `preventDefault()` y devuelve `true`.
11. **C.** `key` es el valor (cambia con el idioma y con Shift); `code`, la tecla física (`KeyA`).
12. **A.** `preventDefault()` cancela el envío y `defaultPrevented` pasa a `true`.
13. **D.** `online` y `offline` se escuchan en `window`.
14. **B.** Mientras se ejecuta el script, el documento sigue en `loading`; `DOMContentLoaded` ocurre después.
15. **A.** En un manejador pasivo, `preventDefault()` se ignora: `defaultPrevented` sigue en `false`.
16. **C.** Cada elemento tiene su propio manejador: el clic en cada uno ejecuta el suyo, en el orden de los clics.
17. **B.** `detail` lleva el objeto `{ n: 2 }`; el oyente lo multiplica por 2.
18. **D.** `Event` no tiene `detail` (`undefined`); `CustomEvent` lo tiene y vale `null` si no se indica.
19. **C.** Solo el segundo evento burbujea (`bubbles: true`) y llega al oyente de `a`.
20. **A.** La captura (de arriba hacia abajo) va primero (`C`), después el destino (`B`) y al final el burbujeo (`N`); la fase manda, no el orden de registro.
21. **B.** `stopImmediatePropagation()` frena los otros manejadores del mismo elemento (`b2`) y también el viaje hacia `a`.
22. **D.** El manejador está en el padre; los clics burbujean desde los hijos (nuevos o viejos) y `e.target.closest(…)` identifica al hijo.
23. **A.** Un clic en el `<li>` da `x`; un clic en la propia lista no tiene un `<li>` ancestro, así que `closest` devuelve `null`.

## Ítem 24 — Problema breve

Una solución posible (se ejecutó en Chrome, con clics por código):

```js
const menu = document.getElementById('menu');

menu.addEventListener('click', (e) => {
  const boton = e.target.closest('.pedir');
  if (boton !== null) {
    menu.dispatchEvent(new CustomEvent('producto-agregado', { detail: { nombre: boton.dataset.nombre }, bubbles: true }));
  }
});

menu.addEventListener('producto-agregado', (e) => {
  console.log('Agregado: ' + e.detail.nombre);
});
```

Salida:

```text
Agregado: Café
Agregado: Té
```

Criterios: **un solo manejador** en `#menu`; identifica el botón con `e.target.closest(…)` (y comprueba `null`); emite un `CustomEvent` con `detail.nombre` y `bubbles: true`; el oyente muestra `Agregado: NOMBRE`.
