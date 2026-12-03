# 📚 Explicación conceptual — Web Components, Shadow DOM y Templates

Hasta ahora usaste las etiquetas que trae HTML (`<button>`, `<ul>`, `<article>`). En este módulo creás **las tuyas**: una etiqueta como `<tarjeta-producto>` que se usa en cualquier página, trae su propio aspecto y no se rompe cuando la página cambia sus estilos. Eso es un **Web Component**, y se arma con tres estándares del navegador: los **Custom Elements** (la etiqueta nueva), el **Shadow DOM** (un árbol interno aislado) y los **Templates** (moldes de HTML que se repiten con datos). Los ejemplos siguen con la tienda ficticia **«Aroma»**.

La clase se dicta en **tres sesiones**: la **sesión 1** cubre qué son los Web Components, sus ventajas y los componentes personalizados (secciones 1 a 3, con un repaso mínimo de clases); la **sesión 2**, el Shadow DOM (secciones 4 y 5); y la **sesión 3**, los Templates (sección 6) y el proyecto de cierre.

Resultados de aprendizaje de la clase:

- **RA-1**: explicar qué son los Web Components y qué ventajas dan.
- **RA-2**: escribir lo mínimo de clases necesario (`class`, `extends`, `constructor`, `super()`, métodos, `get`/`set`).
- **RA-3**: crear un Custom Element, registrarlo con `customElements.define` y usarlo en el HTML.
- **RA-4**: explicar y aplicar el ciclo de vida (`connectedCallback`, `disconnectedCallback`, `attributeChangedCallback`).
- **RA-5**: manejar atributos y propiedades de un componente y mantenerlos sincronizados.
- **RA-6**: explicar qué es el Shadow DOM, cómo aísla estilos y selectores, y crear una sombra con `attachShadow`.
- **RA-7**: seleccionar y manipular elementos dentro de la sombra y aplicar estilos con `:host` y `<style>`.
- **RA-8**: explicar y aplicar el comportamiento de los eventos en la sombra y emitir eventos propios desde un componente.
- **RA-9**: definir y usar plantillas HTML (`<template>`, `content`, `cloneNode`, `<slot>`).
- **RA-10**: renderizar contenido dinámico con plantillas y combinar los tres estándares en un componente de «Aroma».

## 🗒️ Glosario

| Término | Equivalente |
|---|---|
| *Web Component* | componente web: etiqueta propia y reutilizable |
| *Custom Element* | elemento personalizado: la etiqueta nueva registrada con `customElements.define` |
| *Shadow DOM* / *shadow root* | DOM de sombra / raíz de la sombra: el árbol interno aislado |
| *host* | anfitrión: el elemento que tiene la sombra |
| *light DOM* | DOM claro: los hijos que la página escribe dentro de la etiqueta |
| *template* | plantilla: un molde de HTML inerte |
| *slot* | ranura: un hueco donde se muestran los hijos del componente |
| *upgrade* | actualización: el momento en que una etiqueta ya presente se convierte en componente |
| *retargeting* | reapuntado: el cambio de `event.target` al anfitrión visto desde afuera |
| *callback* | función de retorno: la función que el navegador llama en un momento fijo |

> 📌 **Origen de la información.** El resultado de **todos** los ejemplos se obtuvo **ejecutando el código en el navegador** (Chrome); las acciones de las personas (clics) se **hicieron por código**. El aspecto (colores, bordes) se **midió con `getComputedStyle`** y no a simple vista. **No se contrastó con otro motor**; las descripciones siguen MDN y las especificaciones.
>
> 🧱 **Clases, lo mínimo.** Los Custom Elements se escriben con `class … extends HTMLElement`; por eso el módulo repasa solo lo necesario de clases (sin campos privados ni otros patrones).
>
> 🚫 **Lo que queda para más adelante.** No usamos *Declarative Shadow DOM*, `adoptedStyleSheets`, componentes asociados a formularios (`ElementInternals`), `::part()`, `::slotted()`, `slotchange`, módulos (`import`), bibliotecas (Lit, Stencil), `fetch` ni elementos integrados personalizados (`is="…"`).

---

## 🧩 ¿Qué son los Web Components?

### 🧭 1.1 · Qué son los Web Components

*Resultados de aprendizaje: RA-1*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 01 — Qué es un Web Component](01-que-es-un-web-component.md): un componente que usa las tres tecnologías

![Tres piezas se combinan en un Web Component. Los Custom Elements crean la etiqueta propia, por ejemplo tarjeta-producto, con una clase que extiende HTMLElement. El Shadow DOM le da un árbol interno aislado con sus propios estilos. Los Templates guardan el HTML como un molde que se clona. Juntos forman un componente reutilizable.](../imagenes/tres-tecnologias.svg)

#### 🌍 Contexto

Si querés una tarjeta de producto en diez lugares, hoy copiás y pegás el HTML (y sus estilos, y su código). Cuando cambia algo, lo cambiás diez veces.

#### 💡 Concepto

Un **Web Component** es una etiqueta HTML **propia**, reutilizable, con su estructura, su estilo y su comportamiento adentro. Se construye con tres estándares: **Custom Elements**, **Shadow DOM** y **Templates**.

#### 📖 Explicación

- **Custom Elements:** definen la etiqueta nueva (`<tarjeta-producto>`) con una clase de JavaScript.
- **Shadow DOM:** le da al componente un árbol interno **aislado** de la página.
- **Templates:** guardan la estructura como un molde que se **clona** con datos.
- **Se pueden usar por separado:** un Custom Element sin sombra, o una plantilla sin componentes.
- **Son estándares del navegador:** no hace falta instalar nada.

---

## ✅ Ventajas de utilizar Web Components

### 🧭 2.1 · Ventajas (y límites) de los Web Components

*Resultados de aprendizaje: RA-1*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 05 — Mi primer Custom Element](05-primer-custom-element.md): una etiqueta usada dos veces
> - [Ejemplo 15 — El aislamiento de estilos](15-aislamiento-de-estilos.md): estilos aislados
> - [Ejemplo 36 — Menú de Aroma con componentes: integrador de la sesión 3](36-menu-aroma-integrador.md): componentes que colaboran

#### 🌍 Contexto

Antes de aprender la técnica conviene saber para qué sirve.

#### 💡 Concepto

Las ventajas: **reutilización**, **encapsulación**, **interfaz clara** (atributos, propiedades, eventos y slots), **independencia de bibliotecas** y **compatibilidad** con cualquier página o herramienta.

#### 📖 Explicación

- **Reutilización:** se define una vez y se usa tantas veces como se quiera.
- **Encapsulación:** el CSS y los selectores de la página no rompen al componente (ni al revés).
- **Interfaz clara:** quien usa el componente solo necesita conocer sus atributos, propiedades, eventos y slots.
- **Sin bibliotecas:** funcionan con JavaScript puro y se pueden combinar con cualquier biblioteca.
- **Límites:** requieren JavaScript; las clases agregan un poco de sintaxis; los formularios y la accesibilidad necesitan trabajo extra (más adelante).

---

## 🏷️ Componentes personalizados

### 🧭 3.1.1 · Creación de Custom Elements — Repaso mínimo de clases

*Resultados de aprendizaje: RA-2*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 02 — Repaso mínimo de clases](02-repaso-de-clases.md): `class`, `constructor`, métodos y `new`
> - [Ejemplo 03 — get, set y static](03-get-set-y-static.md): `get`, `set` y `static`
> - [Ejemplo 04 — extends y super()](04-extends-y-super.md): `extends` y `super()`

#### 🌍 Contexto

Los Custom Elements se escriben con clases y el curso todavía no las usó.

#### 💡 Concepto

Una **clase** es un molde para crear objetos: el `constructor` los arma y los métodos les dan comportamiento. `extends` crea una clase a partir de otra y `super(…)` llama al constructor de la clase madre.

#### 📖 Explicación

- **`new Clase(…)`** crea un objeto; `instanceof` comprueba de qué clase salió.
- **`get` y `set`** hacen que leer y asignar una propiedad ejecute código; `static` define métodos de la clase.
- **En una clase hija,** `super(…)` va **antes** de usar `this`; si no, da `ReferenceError`.
- **Un componente** siempre empieza con `class X extends HTMLElement` y `super()`.
- **No vemos** campos privados (`#x`) ni otros patrones: no hacen falta.

### 🧭 3.1.2 · Creación de Custom Elements — Crear y registrar

*Resultados de aprendizaje: RA-3*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 05 — Mi primer Custom Element](05-primer-custom-element.md): el primer componente
> - [Ejemplo 07 — Crear un componente desde JavaScript](07-crear-con-create-element.md): `createElement` y `new`

#### 🌍 Contexto

Una clase por sí sola no cambia el HTML: hay que **registrarla**.

#### 💡 Concepto

`customElements.define(nombre, clase)` asocia una etiqueta con una clase; desde ese momento la etiqueta se convierte en el componente.

#### 📖 Explicación

- **Una clase, muchos elementos:** cada etiqueta del HTML es un objeto de la clase.
- **También se crean por código** con `document.createElement('etiqueta')` o `new Clase()`.
- **Hasta que se conectan a la página** no se ejecuta su `connectedCallback`.
- **Se define al final del `<body>`;** las etiquetas anteriores se actualizan solas.
- **Solo vemos elementos autónomos** (`extends HTMLElement`); los integrados personalizados (`is="…"`) no los admite Safari y no los usamos.

### 🧭 3.1.3 · Creación de Custom Elements — El nombre con guion

*Resultados de aprendizaje: RA-3*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 06 — El nombre del componente lleva un guion](06-nombre-con-guion.md): nombre sin guion, repetido y con mayúsculas

#### 🌍 Contexto

No cualquier nombre sirve para una etiqueta propia.

#### 💡 Concepto

El nombre lleva **minúsculas** y **al menos un guion** (`mi-tarjeta`); cada nombre y cada clase se registran **una sola vez**.

#### 📖 Explicación

- **Sin guion:** `SyntaxError … is not a valid custom element name` (*no es un nombre válido*).
- **Repetido** o **la misma clase con dos nombres:** `NotSupportedError`.
- **El guion** garantiza que HTML nunca use ese nombre para una etiqueta propia.
- **Costumbre:** un prefijo propio (`aroma-tarjeta`).

### 🧭 3.2.1 · Ciclo de vida — El orden de los callbacks

*Resultados de aprendizaje: RA-4*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 08 — El ciclo de vida: constructor, connected y disconnected](08-ciclo-de-vida-orden.md): constructor, connected y disconnected

![Una línea de tiempo con los callbacks. Al crear el elemento se ejecuta el constructor una sola vez. Al entrar en la página se ejecuta connectedCallback. Cada vez que cambia un atributo vigilado se ejecuta attributeChangedCallback. Al salir de la página se ejecuta disconnectedCallback. Si el elemento se vuelve a agregar, se repiten connectedCallback y disconnectedCallback pero no el constructor. adoptedCallback solo ocurre al pasar a otro documento.](../imagenes/ciclo-de-vida-de-un-componente.svg)

#### 🌍 Contexto

El navegador llama a ciertas funciones del componente en momentos fijos: son su **ciclo de vida**.

#### 💡 Concepto

`constructor` (se crea), `connectedCallback` (entra en la página), `disconnectedCallback` (sale) y `attributeChangedCallback` (cambia un atributo vigilado).

#### 📖 Explicación

- **El `constructor` se ejecuta una vez;** `connectedCallback` y `disconnectedCallback`, cada vez que entra o sale.
- **En `connectedCallback`** se arma el contenido; hay que evitar **duplicarlo** si el elemento se reconecta.
- **En `disconnectedCallback`** se limpia (por ejemplo, oyentes de `document`).
- **`adoptedCallback`** (cuando pasa a otro documento) solo se menciona.

**Cuándo llama el navegador a cada función:**

| Función | Cuándo | Cuántas veces | Para qué se usa |
|---|---|---|---|
| `constructor` | al crear el elemento | una | `super()`, valores iniciales, la sombra |
| `connectedCallback` | cuando entra en la página | cada vez que se conecta | armar el contenido, registrar oyentes |
| `attributeChangedCallback` | cuando cambia un atributo de `observedAttributes` | cada cambio | actualizar la vista |
| `disconnectedCallback` | cuando sale de la página | cada vez que se quita | limpiar oyentes |
| `adoptedCallback` | al pasar a otro documento | rara vez | (solo mención) |

### 🧭 3.2.2 · Ciclo de vida — Elementos que ya estaban (upgrade)

*Resultados de aprendizaje: RA-4*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 09 — Elementos que existen antes de registrar la clase (upgrade)](09-upgrade-antes-del-registro.md): antes y después del registro

#### 🌍 Contexto

Una etiqueta puede estar en el HTML **antes** de que se registre su clase.

#### 💡 Concepto

Una etiqueta con nombre válido **ya presente** es, antes del registro, un elemento genérico; al ejecutar `define`, el navegador la **actualiza** (*upgrade*).

#### 📖 Explicación

- **Orden de la actualización:** `constructor` → `attributeChangedCallback` (por cada atributo vigilado) → `connectedCallback`.
- **`:defined`** indica si el elemento ya se actualizó.
- **Se puede definir antes o después** de usar la etiqueta: el resultado es el mismo.
- **`customElements.whenDefined(nombre)`** devuelve una promesa (Clase 05).

### 🧭 3.2.3 · Ciclo de vida — Qué no hacer en el constructor

*Resultados de aprendizaje: RA-4*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 10 — El constructor no es el lugar para leer atributos](10-constructor-sin-atributos.md): atributos e hijos en el constructor

#### 🌍 Contexto

Es tentador leer los atributos en el constructor, pero no siempre están.

#### 💡 Concepto

En el constructor solo van `super()` y los valores iniciales; la lectura de atributos y el armado del contenido van en `connectedCallback` y `attributeChangedCallback`.

#### 📖 Explicación

- **Con una etiqueta del HTML** el constructor ve sus atributos; **con `createElement`**, no (se escriben después).
- **Agregar atributos o hijos en el constructor** hace que `createElement` informe `NotSupportedError` en Chrome.
- **Regla práctica:** el constructor no depende de atributos ni de hijos.

### 🧭 3.3.1 · Atributos y propiedades — observedAttributes y attributeChangedCallback

*Resultados de aprendizaje: RA-4*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 11 — attributeChangedCallback y observedAttributes](11-attribute-changed-callback.md): valor anterior y nuevo

#### 🌍 Contexto

Para reaccionar cuando cambia la configuración hay que saber **qué** vigilar.

#### 💡 Concepto

`static get observedAttributes()` lista los atributos vigilados; `attributeChangedCallback(nombre, anterior, nuevo)` se ejecuta cuando cambian.

#### 📖 Explicación

- **Al registrar,** se informan los atributos vigilados que ya estaban.
- **`removeAttribute`** da `null` como valor nuevo.
- **Un atributo no listado** no se informa.
- **Escribir el mismo valor** también dispara el *callback*.

### 🧭 3.3.2 · Atributos y propiedades — Sincronizarlos

*Resultados de aprendizaje: RA-5*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 12 — Atributos y propiedades de un componente](12-atributos-y-propiedades.md): texto, `get`/`set` y `toggleAttribute`

![El atributo del HTML, por ejemplo nombre igual a Café, siempre es texto. La propiedad de JavaScript, que se escribe con un set y se lee con un get, puede ser de cualquier tipo. El set llama a setAttribute y el get llama a getAttribute, de modo que los dos coinciden. Cuando el atributo cambia, el navegador ejecuta attributeChangedCallback, que actualiza la vista.](../imagenes/atributos-y-propiedades.svg)

#### 🌍 Contexto

Un componente se configura con atributos en el HTML y con propiedades en JavaScript.

#### 💡 Concepto

Los atributos son siempre **texto**; las propiedades pueden ser de cualquier tipo. Con `get`/`set` se **reflejan** y quedan sincronizados.

#### 📖 Explicación

- **`get precio()`** convierte el texto con `Number`; **`set precio(v)`** escribe el atributo.
- **Atributos booleanos:** importa si **están** o no (`toggleAttribute`, `hasAttribute`).
- **Los objetos y arreglos** no caben en un atributo: se pasan por propiedad (Ejemplo 34).
- **Un solo origen de verdad:** el atributo.

### 🧭 3.3.3 · Atributos y propiedades — Un componente completo

*Resultados de aprendizaje: RA-3, RA-4, RA-5*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 13 — Contador de pedidos: integrador de la sesión 1](13-contador-de-pedidos.md): contador de pedidos

#### 🌍 Contexto

Ahora se combina todo en un componente de «Aroma».

#### 💡 Concepto

Un componente completo arma su contenido en `connectedCallback` (sin duplicarlo), vigila sus atributos, refleja sus propiedades y avisa con un evento.

#### 📖 Explicación

- **`dataset.listo`** evita duplicar el contenido si se reconecta.
- **El evento `cantidad-cambiada`** lleva `detail` (Clase 08).
- **Los botones cambian la propiedad,** la propiedad cambia el atributo y el atributo actualiza la vista.

---

## 🌑 ¿Qué es el Shadow DOM?

### 🧭 4.1 · Qué es el Shadow DOM — Un árbol aparte

*Resultados de aprendizaje: RA-6*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 14 — Qué es el Shadow DOM](14-que-es-el-shadow-dom.md): `attachShadow`, `host` y `shadowRoot`

![A la izquierda, el árbol del documento: html, body, un párrafo de la página y el anfitrión tarjeta-producto. Del anfitrión sale una flecha hacia el árbol de la sombra, a la derecha, que tiene su propia raíz shadowRoot, un style y un párrafo. El CSS de la página y los selectores de document no entran en la sombra, y el CSS de la sombra no sale. Las variables CSS y las propiedades heredadas sí atraviesan.](../imagenes/arbol-documento-y-sombra.svg)

#### 🌍 Contexto

Un componente que comparte el árbol de la página puede romperse con cualquier CSS ajeno.

#### 💡 Concepto

El **Shadow DOM** le da a un elemento un **árbol interno** propio. El elemento es el **anfitrión**; el árbol se llega por `shadowRoot` y se vuelve con `host`.

#### 📖 Explicación

- **`this.attachShadow({ mode: 'open' })`** crea la sombra.
- **El contenido de la sombra no es hijo del anfitrión:** `textContent` y `children` del anfitrión no lo incluyen.
- **`shadowRoot` es un `DocumentFragment`:** tiene `append`, `querySelector`, `children`…
- **La página ve una sola etiqueta;** por dentro hay otro árbol.

### 🧭 4.2 · Qué es el Shadow DOM — Aislamiento de estilos

*Resultados de aprendizaje: RA-6*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 15 — El aislamiento de estilos](15-aislamiento-de-estilos.md): rojo afuera, verde adentro

#### 🌍 Contexto

La página dice `p { color: red }` y el componente quiere sus párrafos verdes.

#### 💡 Concepto

El CSS de la página **no entra** en la sombra y el CSS de la sombra **no sale**: el aislamiento es en las dos direcciones.

#### 📖 Explicación

- **Sin sombra,** el componente comparte los estilos de la página.
- **Se mide con `getComputedStyle`** (Clase 07).
- **Protege** de choques de nombres de clase y de selectores.

**Qué atraviesa la sombra y qué no:**

| Elemento | ¿Atraviesa la sombra? | Detalle |
|---|---|---|
| CSS de la página con selectores (`p { … }`) | no | no entra |
| CSS de la sombra (`<style>`) | no | no sale |
| `document.querySelector` / `getElementById` | no | devuelven `null` para lo de adentro |
| Variables CSS (`--color-marca`) | **sí** | permiten personalizar |
| Propiedades heredadas (`color`, `font-size`) | **sí** | pasan del anfitrión a la sombra |
| Eventos (`click`, …) | **sí** (con *retargeting*) | `target` es el anfitrión desde afuera |
| Eventos propios | solo con `composed: true` | ver sección 5.2 |

### 🧭 4.3 · Qué es el Shadow DOM — Los selectores no la atraviesan

*Resultados de aprendizaje: RA-6*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 16 — Los selectores no atraviesan la sombra](16-selectores-y-la-sombra.md): `document.querySelector` frente a `shadowRoot.querySelector`

#### 🌍 Contexto

Desde la página, el código no encuentra lo que está dentro del componente.

#### 💡 Concepto

`document.querySelector` **no encuentra** los elementos de una sombra; hay que pedirle al `shadowRoot`.

#### 📖 Explicación

- **`getElementById` y los selectores compuestos** tampoco entran.
- **Un `id` del componente** no choca con los de la página.
- **La página** se comunica con el componente por su **interfaz** (atributos, propiedades, eventos), no por sus elementos.

### 🧭 4.4 · Qué es el Shadow DOM — Modos y límites

*Resultados de aprendizaje: RA-6*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 20 — El modo closed](20-modo-closed.md): `open` y `closed`
> - [Ejemplo 21 — Una sola sombra por elemento](21-attach-shadow-dos-veces.md): una sola sombra por elemento

#### 🌍 Contexto

Hay dos modos y reglas sobre dónde se puede crear una sombra.

#### 💡 Concepto

`open` expone `shadowRoot`; `closed` da `null` y el componente guarda su propia referencia. Un elemento tiene **a lo sumo una sombra** y no todas las etiquetas la admiten.

#### 📖 Explicación

- **`closed` no es una medida de seguridad;** se recomienda `open`.
- **El segundo `attachShadow`** da `NotSupportedError`.
- **`<input>`** no admite sombra (`NotSupportedError`).

---

## 🔬 Uso de Shadow DOM

### 🧭 5.1.1 · Selección y manipulación — Dentro de la sombra

*Resultados de aprendizaje: RA-7*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 17 — Seleccionar y modificar dentro de la sombra](17-seleccionar-y-modificar.md): `querySelector`, `textContent`, `classList` y `append`

#### 🌍 Contexto

Dentro de la sombra se trabaja como en la Clase 07, pero desde `shadowRoot`.

#### 💡 Concepto

Se usan las mismas herramientas del DOM, pidiéndolas al `shadowRoot` (o a un elemento de adentro).

#### 📖 Explicación

- **`this.shadowRoot.querySelector(…)`** busca solo dentro de la sombra.
- **Un método del componente** (`mostrar(nombre, precio)`) es una forma segura de modificar su interior.
- **`innerHTML` con texto fijo** escrito por el autor del componente es seguro; con datos de otra persona, `textContent`.

### 🧭 5.1.2 · Selección y manipulación — Estilos con :host

*Resultados de aprendizaje: RA-7*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 18 — :host y :host([atributo])](18-host-y-host-atributo.md): `:host` y `:host([atributo])`

#### 🌍 Contexto

El componente quiere dar estilo a **su propia etiqueta**.

#### 💡 Concepto

`:host` da estilo al anfitrión desde adentro; `:host([destacado])` lo hace según sus atributos.

#### 📖 Explicación

- **Por defecto** una etiqueta personalizada es `display: inline`: conviene un `:host { display: block }`.
- **`:host([atributo])`** reacciona sin JavaScript.
- **La página gana a `:host`:** `:host` define valores por defecto.

### 🧭 5.1.3 · Selección y manipulación — Variables CSS y herencia

*Resultados de aprendizaje: RA-7*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 19 — Lo que sí atraviesa la sombra: variables CSS y herencia](19-variables-css-y-herencia.md): lo que sí atraviesa la sombra

#### 🌍 Contexto

La página quiere cambiar el color de un componente **sin** romper su aislamiento.

#### 💡 Concepto

Las **variables CSS** y las propiedades **heredadas** atraviesan la sombra a propósito.

#### 📖 Explicación

- **`var(--color-marca)`** lee una variable de la página.
- **`var(--color-borde, rgb(0, 0, 0))`** usa un respaldo si no existe.
- **Documentar** las variables de un componente es parte de su interfaz.
- **`::part()` y `::slotted()`** se mencionan.

### 🧭 5.2.1 · Eventos en el Shadow DOM — Dentro de la sombra

*Resultados de aprendizaje: RA-8*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 22 — Eventos dentro de la sombra](22-eventos-dentro-de-la-sombra.md): oyentes en el botón y en la raíz

#### 🌍 Contexto

Los eventos de la Clase 08 siguen valiendo dentro de la sombra.

#### 💡 Concepto

Dentro de la sombra los eventos se escuchan en el elemento o en la raíz, y la **delegación** con `closest` funciona igual.

#### 📖 Explicación

- **`e.target`** es el elemento real donde ocurrió.
- **Orden:** destino y después burbujeo hacia la raíz.
- **La raíz** puede tener oyentes como cualquier elemento.

### 🧭 5.2.2 · Eventos en el Shadow DOM — Retargeting y composedPath

*Resultados de aprendizaje: RA-8*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 23 — Retargeting y composedPath()](23-retargeting-y-composed-path.md): qué ven los de afuera

![Un clic en el botón dentro de la sombra. Dentro de la sombra, event.target es el botón. Desde afuera, en document, event.target es el anfitrión tarjeta-producto, porque el navegador reapunta el destino. composedPath muestra el camino completo: botón, raíz de la sombra, anfitrión, body, html, document y window. A la derecha, una tabla: un evento propio necesita bubbles para subir y composed para cruzar la sombra.](../imagenes/eventos-y-retargeting.svg)

#### 🌍 Contexto

Quien escucha desde afuera un clic dentro del componente no debería depender de su estructura.

#### 💡 Concepto

Desde afuera, `event.target` es el **anfitrión** (*retargeting*); el camino completo se pide con `composedPath()`.

#### 📖 Explicación

- **Con la sombra abierta,** `composedPath()` incluye el botón, la raíz y el anfitrión; con la **cerrada**, desde afuera empieza en el anfitrión.
- **Los eventos del navegador** como `click` ya son `composed`.
- **`composedPath()`** devuelve un arreglo de nodos (y `window`).

### 🧭 5.2.3 · Eventos en el Shadow DOM — Eventos propios que salen del componente

*Resultados de aprendizaje: RA-8*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 24 — Eventos propios: bubbles y composed](24-eventos-propios-y-composed.md): las cuatro combinaciones
> - [Ejemplo 25 — Aviso de Aroma: integrador de la sesión 2](25-aviso-aroma.md): el aviso que se cierra

#### 🌍 Contexto

Un componente necesita **avisar** a la página de lo que pasa adentro.

#### 💡 Concepto

Un evento propio necesita `bubbles: true` para subir y `composed: true` para **cruzar** la sombra.

#### 📖 Explicación

- **Para un evento público:** `bubbles: true` y `composed: true`, emitido desde el anfitrión (`this.dispatchEvent`).
- **`detail`** lleva los datos.
- **El componente avisa;** la página decide qué hacer.

**`bubbles` y `composed` en un evento propio emitido dentro de la sombra:**

| `bubbles` | `composed` | Raíz de la sombra | Anfitrión | `document` |
|---|---|---|---|---|
| sí | no | sí | no | no |
| sí | sí | sí | sí | sí |
| no | sí | no | sí | no |
| no | no | no | no | no |

---

## 📄 ¿Qué son los Templates?

### 🧭 6.1.1 · Definición y uso de HTML Templates — Un molde inerte

*Resultados de aprendizaje: RA-9*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 26 — El contenido de un template es inerte](26-template-es-inerte.md): no se muestra ni se carga

#### 🌍 Contexto

A veces la estructura de un componente es larga y escribirla como texto es incómodo.

#### 💡 Concepto

Un `<template>` guarda HTML que **no se muestra**, **no se carga** y **no se encuentra** con `document.querySelector` hasta que se lo clona y agrega.

#### 📖 Explicación

- **Su contenido está en `template.content`,** un `DocumentFragment`; `template.children` está vacío.
- **Las imágenes** (`naturalWidth` en `0`) y los scripts no se activan hasta clonarlos y agregarlos.
- **No cuesta nada** hasta que se usa.

### 🧭 6.1.2 · Definición y uso de HTML Templates — Clonar el contenido

*Resultados de aprendizaje: RA-9*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 27 — Clonar el contenido: cloneNode(true) frente a mover](27-clonar-el-contenido.md): `cloneNode(true)` frente a mover

#### 🌍 Contexto

Para usar la plantilla hay que **copiarla**.

#### 💡 Concepto

`template.content.cloneNode(true)` copia el contenido (copia profunda); agregar `template.content` sin clonar **lo mueve** y vacía la plantilla.

#### 📖 Explicación

- **El clon es un `DocumentFragment`;** al agregarlo se insertan sus hijos.
- **Siempre se clona:** nunca se agrega `content` directo.
- **Cada clon es independiente.**

### 🧭 6.1.3 · Definición y uso de HTML Templates — En un componente

*Resultados de aprendizaje: RA-9*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 28 — Una plantilla dentro de un componente](28-template-en-un-componente.md): plantilla clonada en la sombra

#### 🌍 Contexto

La combinación típica une las tres tecnologías.

#### 💡 Concepto

El componente clona la plantilla dentro de su sombra con `replaceChildren` y la completa con sus datos.

#### 📖 Explicación

- **`replaceChildren`** evita duplicar el contenido al reconectarse.
- **Los datos** se asignan con `textContent`.
- **La plantilla** puede estar en el HTML o crearse con `document.createElement('template')`.

### 🧭 6.1.4 · Definición y uso de HTML Templates — Slots

*Resultados de aprendizaje: RA-9*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 29 — El slot por defecto](29-slot-por-defecto.md): el slot por defecto y el de reserva
> - [Ejemplo 30 — Slots con nombre](30-slot-con-nombre.md): slots con nombre

#### 🌍 Contexto

El componente define la estructura; la página quiere aportar el contenido con HTML normal.

#### 💡 Concepto

Un `<slot>` es un hueco de la sombra donde se muestran los **hijos** del componente; `slot="nombre"` elige un hueco con nombre; lo escrito dentro del `<slot>` es el contenido de reserva.

#### 📖 Explicación

- **Solo funciona dentro de una sombra.**
- **Los hijos siguen en el HTML** (*light DOM*); la sombra decide dónde se ven.
- **`assignedElements()`** y **`assignedNodes()`** (con los nodos de texto) listan lo que recibe cada ranura; `assignedSlot` hace el camino inverso.
- **`::slotted()`** y `slotchange` se mencionan.

### 🧭 6.2.1 · Renderización de contenido dinámico — Renderizar datos

*Resultados de aprendizaje: RA-10*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 31 — Renderizar un dato con una plantilla](31-renderizar-un-dato.md): un dato
> - [Ejemplo 32 — Renderizar una lista de datos](32-renderizar-una-lista.md): una lista

![A la izquierda, un template con un artículo que tiene un título, un precio y un botón. En el centro, un arreglo de productos: Café, Té y Galleta. A la derecha, tres tarjetas, una por cada producto: se clona la plantilla con cloneNode true, se completan los huecos con textContent y se agrega el resultado. La plantilla original no cambia.](../imagenes/plantilla-y-datos.svg)

#### 🌍 Contexto

La tienda tiene un arreglo de productos y quiere una tarjeta para cada uno.

#### 💡 Concepto

**Renderizar** es dibujar datos: se clona la plantilla, se completan los huecos y se agrega el resultado, una vez por elemento del arreglo.

#### 📖 Explicación

- **`crearTarjeta(producto)`** clona, completa y devuelve.
- **El mismo código** sirve para cualquier cantidad de datos.
- **La plantilla queda intacta.**

### 🧭 6.2.2 · Renderización de contenido dinámico — Texto seguro

*Resultados de aprendizaje: RA-10*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 33 — Datos como texto, nunca como HTML](33-texto-seguro.md): `textContent` frente a `innerHTML`

#### 🌍 Contexto

Los datos de otra persona pueden traer HTML malicioso.

#### 💡 Concepto

Con `textContent` los datos se muestran **como texto**; con `innerHTML` se **interpretan** y pueden ejecutar código (XSS).

#### 📖 Explicación

- **Los datos van con `textContent`** o atributos; `innerHTML` solo con HTML fijo.
- **El ejemplo** usa una marca inofensiva (`window.hackeado`).
- **Una plantilla** fija la estructura y los datos entran solo como texto.

### 🧭 6.2.3 · Renderización de contenido dinámico — Actualizar la vista y componentes que colaboran

*Resultados de aprendizaje: RA-8, RA-10*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 34 — Actualizar la vista cuando cambian los datos](34-actualizar-la-vista.md): una propiedad que vuelve a dibujar
> - [Ejemplo 35 — Lista del menú que emite eventos](35-lista-menu-con-eventos.md): lista con eventos
> - [Ejemplo 36 — Menú de Aroma con componentes: integrador de la sesión 3](36-menu-aroma-integrador.md): menú integrador

#### 🌍 Contexto

Cuando cambian los datos, la vista debe cambiar; y los componentes tienen que colaborar.

#### 💡 Concepto

Una propiedad con `set` guarda los datos y **vuelve a dibujar** con `replaceChildren`; los componentes colaboran con **eventos públicos**.

#### 📖 Explicación

- **Los arreglos** se pasan por propiedad (no caben en un atributo).
- **La interfaz de un componente:** atributos, propiedades, slots y eventos.
- **Los oyentes de `document`** se registran en `connectedCallback` y se quitan en `disconnectedCallback`.
- **Volver a dibujar todo** es lo más simple; para listas largas se actualizaría solo lo que cambió (más adelante).
