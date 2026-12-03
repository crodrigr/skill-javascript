# 📚 Explicación conceptual — Fundamentos de eventos y eventos personalizados

En las clases anteriores el programa se ejecutaba **de arriba abajo** y terminaba. Una página real **espera**: espera un clic, una tecla, el fin de una carga. Un **evento** es el aviso de que algo ocurrió, y programar con eventos es decirle al navegador «**cuando ocurra esto, ejecutá aquella función**». En este módulo aprendés a **escuchar** eventos (con atributos, propiedades y `addEventListener`), a usar el **objeto del evento** y a **cancelar** su acción por defecto, a conocer los eventos del **navegador**, a **inventar** eventos propios y a entender cómo un evento **viaja** por la página (propagación y delegación). Los ejemplos siguen con la tienda ficticia **«Aroma»**.

La clase se dicta en **tres sesiones**: la **sesión 1** cubre qué son los eventos y las formas de asociar un manejador (secciones 1 a 4); la **sesión 2**, los eventos nativos y los del navegador (secciones 5 y 7); y la **sesión 3**, los eventos personalizados, la emisión y la propagación (secciones 6, 8 y 9) y el proyecto de cierre.

Resultados de aprendizaje de la clase:

- **RA-1**: explicar qué es un evento, un emisor y un manejador.
- **RA-2**: asociar un manejador con un atributo HTML o con la propiedad `onclick`, y explicar sus límites.
- **RA-3**: pasar parámetros a un manejador y explicar `this` y `event`.
- **RA-4**: registrar y quitar manejadores con `addEventListener` y `removeEventListener`.
- **RA-5**: usar los eventos nativos del ratón, del teclado y de formularios y leer las propiedades del evento.
- **RA-6**: cancelar la acción por defecto de un evento y explicar los eventos cancelables y pasivos.
- **RA-7**: reaccionar a los eventos del navegador (carga, ventana, conexión, visibilidad).
- **RA-8**: crear y emitir eventos personalizados con `Event` y `CustomEvent`.
- **RA-9**: emitir eventos directamente o con propagación, y explicar las fases (captura, destino, burbujeo).
- **RA-10**: controlar la propagación y aplicar la delegación de eventos.

## 🗒️ Glosario

| Término | Equivalente |
|---|---|
| *event* | evento: algo que ocurre y se avisa |
| *event target* / *emitter* | emisor: el objeto donde ocurre el evento |
| *handler* / *listener* | manejador / oyente: la función que responde |
| *dispatch* | emitir: enviar un evento por código |
| *bubbling* | burbujeo: el evento sube por los ancestros |
| *capturing* | captura: el evento baja desde `window` hasta el elemento |
| *propagation* | propagación: el viaje completo del evento |
| *default action* | acción por defecto: lo que el navegador hace solo (seguir un enlace) |
| *delegation* | delegación: un manejador en el padre atiende a los hijos |
| *passive* | pasivo: un manejador que promete no cancelar el evento |

> 📌 **Origen de la información.** El resultado de **todos** los ejemplos se obtuvo **ejecutando el código en el navegador** (Chrome). Como no hay una persona que haga clic, los eventos se **provocaron por código** (con `click()` o `dispatchEvent`), así que `isTrusted` vale `false`; en una página real, con clics y teclas verdaderos, valdría `true`. **No se contrastó con otro motor**; las descripciones siguen MDN.
>
> 👀 **Los eventos reales.** Las posiciones del puntero, las teclas y el tamaño de la ventana de los ejemplos fueron definidos por el código; en tu navegador los completará el navegador solo.
>
> 🚫 **Lo que queda para más adelante.** No usamos `fetch`, `async`, clases, `AbortController` (opción `signal`), `MutationObserver`, `IntersectionObserver` ni arrastrar y soltar.

---

## ❓ ¿Qué son los eventos?

### 🧭 1.1 · Qué es un evento

*Resultados de aprendizaje: RA-1*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 01 — Qué es un evento](01-que-es-un-evento.md): emisor, evento y manejador

![Tres piezas conectadas. El emisor, por ejemplo un botón, es donde ocurre algo. El evento es el objeto que el navegador crea con los datos de lo ocurrido: tipo, destino y posición. El manejador es la función que se ejecuta con el evento como parámetro. addEventListener registra el manejador antes de que ocurra nada.](../imagenes/emisor-evento-manejador.svg)

#### 🌍 Contexto

Hasta ahora, tu código se ejecutaba al cargar la página. Pero una tienda tiene que **responder** a la persona: cuando pulsa «Pedir», debe pasar algo.

#### 💡 Concepto

Un **evento** es algo que ocurre (un clic, una tecla, el fin de una carga) y que el navegador avisa. El **emisor** es donde ocurre; el **manejador**, la función que responde.

#### 📖 Explicación

- **El navegador crea un objeto evento** con los datos de lo ocurrido y lo entrega al manejador como parámetro.
- **Registrar no ejecuta:** `addEventListener('click', avisar)` solo deja anotado «cuando ocurra, ejecutá `avisar`».
- **El manejador se pasa sin paréntesis:** con paréntesis se ejecutaría ya (Clase 04).
- **Un evento es asíncrono:** no se sabe cuándo ocurrirá, por eso se responde con un manejador y no con una espera.
- **Un mismo evento puede tener varios manejadores** y un mismo manejador puede servir a varios eventos.

---

## 🏷️ Eventos mediante HTML

### 🧭 2.1 · Eventos mediante HTML — El atributo onclick

*Resultados de aprendizaje: RA-2*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 02 — Un evento mediante un atributo HTML](02-evento-en-el-html.md): `onclick="pedir('Café')"` y el error de una función inexistente

![Comparación de tres formas. El atributo HTML onclick escribe el código en la etiqueta y permite un solo manejador. La propiedad onclick se asigna desde JavaScript y también permite un solo manejador, que se quita con null. addEventListener permite varios manejadores, admite opciones como once y capture, y se quita con removeEventListener.](../imagenes/formas-de-asociar-un-manejador.svg)

#### 🌍 Contexto

La forma más simple de reaccionar a un clic es escribirla en la propia etiqueta.

#### 💡 Concepto

Un atributo con el nombre del evento (`onclick`, `onkeydown`…) contiene **código JavaScript** que se ejecuta cuando ocurre el evento.

#### 📖 Explicación

- **El valor es código:** `onclick="pedir('Café')"` llama a la función `pedir` con un argumento.
- **La función tiene que ser global** (declarada en el script, fuera de otras funciones); si no existe, el clic da `ReferenceError`.
- **Un error en un manejador no corta el programa:** el resto del script ya se ejecutó.
- **Dentro del atributo,** `this` es el elemento y `event` es el objeto del evento.
- **Es apto para ejemplos chicos;** en proyectos mezcla HTML y JavaScript.

### 🧭 2.2 · Eventos mediante HTML — Organizar la funcionalidad

*Resultados de aprendizaje: RA-2*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 03 — Organizar la funcionalidad: el HTML llama, el script decide](03-organizando-la-funcionalidad.md): el HTML llama y el script decide
> - [Ejemplo 11 — Elegir la forma de asociar un manejador](11-elegir-la-forma.md): comparar las tres formas

#### 🌍 Contexto

Si el atributo contiene diez líneas, el HTML se vuelve ilegible.

#### 💡 Concepto

En el atributo va **solo la llamada**; la lógica vive en funciones con nombre dentro del `<script>`.

#### 📖 Explicación

- **El estado** (el carrito) está en el script; la página solo lo muestra.
- **Las funciones se pueden llamar entre sí** (`agregar` llama a `actualizar`).
- **El siguiente paso** es sacar también las llamadas del HTML con `addEventListener`.

### 🧭 2.3 · Eventos mediante HTML — La propiedad onclick

*Resultados de aprendizaje: RA-2*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 04 — La propiedad onclick: un solo manejador](04-propiedad-on-click.md): un solo manejador, `= null` y el error de los paréntesis
> - [Ejemplo 11 — Elegir la forma de asociar un manejador](11-elegir-la-forma.md): comparte ranura con el atributo

#### 🌍 Contexto

Desde JavaScript también se puede asignar el manejador, sin tocar el HTML.

#### 💡 Concepto

`elemento.onclick = función` guarda **un solo manejador**: asignar otro lo reemplaza; `= null` lo quita.

#### 📖 Explicación

- **El error típico:** `elemento.onclick = saludar()` ejecuta `saludar` en el acto y asigna lo que devuelve; se asigna **sin paréntesis**.
- **Comparte «ranura»** con el atributo `onclick` del HTML: asignar la propiedad reemplaza al atributo.
- **Si otro código asigna `onclick` después,** pisa el tuyo sin avisar.

**Las tres formas de asociar un manejador:**

| Forma | Cuántos manejadores | Opciones | Se quita con |
|---|---|---|---|
| Atributo `onclick="…"` | uno | no | cambiando el atributo |
| Propiedad `elemento.onclick = f` | uno (reemplaza) | no | `elemento.onclick = null` |
| `addEventListener(tipo, f, opciones)` | varios | `once`, `capture`, `passive` | `removeEventListener` |

---

## 🎯 Uso de parámetros enfocado en eventos

### 🧭 3.1 · Parámetros — Pasar datos a un manejador

*Resultados de aprendizaje: RA-3*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 06 — Pasar parámetros a un manejador](06-pasar-parametros.md): cuatro formas de pasar datos

#### 🌍 Contexto

¿Cómo sabe el manejador **qué producto** se pidió? Hay que pasarle los datos.

#### 💡 Concepto

Los datos se pasan como argumentos en el atributo, con `setAttribute` o, mejor, con una **función de flecha** que los recuerda.

#### 📖 Explicación

- **En el atributo:** `onclick="pedir('Café', 4.5)"`.
- **Con una flecha:** `() => pedir(producto.nombre, producto.precio)`; los datos pueden ser objetos.
- **No se escribe `pedir(…)` directamente en `addEventListener`:** se ejecutaría al registrar y se registraría `undefined`.
- **`this` en el atributo** es el elemento: `onclick="pedir(this.id)"`.

### 🧭 3.2 · Parámetros — setAttribute y el atributo como texto

*Resultados de aprendizaje: RA-3*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 05 — setAttribute('onclick', …): el atributo como texto](05-set-attribute-onclick.md): `setAttribute('onclick', …)`

#### 🌍 Contexto

A veces el manejador se arma desde JavaScript, como cualquier otro atributo.

#### 💡 Concepto

`elemento.setAttribute('onclick', texto)` escribe el atributo: el valor es **texto** que contiene código.

#### 📖 Explicación

- **Antes** el botón no tiene manejador (`null`); **después**, `onclick` es una función creada a partir del texto.
- **Cambiar el atributo** vuelve a crear el manejador.
- **Es la forma más frágil:** armar código en textos es propenso a errores y peligroso con datos de otra persona.
- **Es preferible** una flecha que recuerde los datos.

### 🧭 3.3 · Parámetros — this y event dentro del manejador

*Resultados de aprendizaje: RA-3*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 07 — this y event dentro de un manejador](07-this-y-event-en-el-manejador.md): atributo, función normal y flecha
> - [Ejemplo 14 — Propiedades del objeto event](14-propiedades-del-evento.md): propiedades del evento

#### 🌍 Contexto

Dentro de un manejador hay dos datos útiles: el elemento y el objeto del evento.

#### 💡 Concepto

`event` llega como primer parámetro; `this` depende de **cómo** se escribió el manejador.

#### 📖 Explicación

- **En un atributo y en una función normal,** `this` es el elemento.
- **En una función de flecha,** `this` no es el elemento: es el `this` del lugar donde se escribió.
- **`evento.currentTarget`** devuelve siempre el elemento con el manejador, sin depender de `this`.
- **El nombre del parámetro es libre** (`evento`, `e`).

---

## 👂 .addEventListener()

### 🧭 4.1 · addEventListener — Registrar manejadores

*Resultados de aprendizaje: RA-4*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 08 — addEventListener: varios manejadores](08-add-event-listener.md): varios manejadores, en orden
> - [Ejemplo 09 — Las opciones de addEventListener: once y capture](09-opciones-once-y-capture.md): `once` y `capture`
> - [Ejemplo 11 — Elegir la forma de asociar un manejador](11-elegir-la-forma.md): elegir la forma

#### 🌍 Contexto

Con el atributo y la propiedad solo cabe un manejador. Una página real necesita varios (contar, avisar, registrar).

#### 💡 Concepto

`elemento.addEventListener(tipo, manejador, opciones)` **acumula** manejadores y los ejecuta **en el orden en que se registraron**.

#### 📖 Explicación

- **El tipo va sin el prefijo `on`:** `'click'`.
- **La misma función registrada dos veces** (con las mismas opciones) se ejecuta **una sola vez**; dos flechas iguales son dos funciones distintas.
- **`{ once: true }`** ejecuta el manejador una vez y lo quita solo.
- **`capture`** elige la fase de captura (sección 8.3); **`passive`** promete no cancelar el evento (5.2.2).
- **Es la forma recomendada:** el HTML queda limpio y se pueden quitar los manejadores.

### 🧭 4.2 · addEventListener — removeEventListener

*Resultados de aprendizaje: RA-4*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 10 — removeEventListener: quitar un manejador](10-remove-event-listener.md): la misma referencia
> - [Ejemplo 12 — Pedidos con eventos: integrador de la sesión 1](12-pedidos-con-eventos.md): integrador: quitar los manejadores de varios botones

#### 🌍 Contexto

Cuando se cierra la caja, los botones de pedir deben dejar de responder.

#### 💡 Concepto

`removeEventListener(tipo, función)` quita un manejador **si** coincide el tipo, **la referencia de la función** y `capture`.

#### 📖 Explicación

- **Una flecha escrita de nuevo no se quita:** es otra función aunque se vea igual.
- **Para poder quitar un manejador,** guardalo en una función con nombre o en una variable (o en un arreglo, como en el Ejemplo 12).
- **Si no hay coincidencia, no pasa nada.**
- **Alternativa:** `{ once: true }`.

---

## 🖱️ Eventos nativos

### 🧭 5.1.1 · Propiedades del evento — Eventos del ratón y del teclado

*Resultados de aprendizaje: RA-5*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 13 — Eventos del ratón](13-eventos-del-raton.md): click, dblclick, contextmenu, mouseover y mouseout
> - [Ejemplo 16 — Coordenadas y botón del ratón](16-coordenadas-y-botones.md): coordenadas, botón y teclas modificadoras
> - [Ejemplo 17 — Eventos del teclado](17-eventos-del-teclado.md): `keydown`, `keyup`, `key` y `code`

#### 🌍 Contexto

Los eventos nativos más usados vienen del ratón y del teclado.

#### 💡 Concepto

Cada tipo de evento tiene su objeto (`MouseEvent`, `KeyboardEvent`) con propiedades propias: `clientX`, `button`, `key`, `code`…

#### 📖 Explicación

- **Ratón:** `click`, `dblclick`, `contextmenu`, `mouseover`, `mouseout`, `mousedown`; **teclado:** `keydown` y `keyup`.
- **`clientX` / `clientY`** son la posición en la ventana; **`button`**, 0 izquierdo, 1 central, 2 derecho.
- **`key`** es el valor (`'a'`, `'Enter'`); **`code`**, la tecla física (`'KeyA'`).
- **`shiftKey`, `ctrlKey`, `altKey`** indican las teclas modificadoras.
- **`keypress` está en desuso:** se usan `keydown` y `keyup`.

**Eventos nativos de uso frecuente:**

| Grupo | Eventos | Se escuchan en |
|---|---|---|
| Ratón | `click`, `dblclick`, `contextmenu`, `mousedown`, `mouseover` | el elemento |
| Teclado | `keydown`, `keyup` | el elemento con foco o `document` |
| Formulario | `input`, `change`, `submit` | el campo o el formulario |
| Navegador | `DOMContentLoaded`, `load`, `resize`, `scroll`, `online`, `offline`, `visibilitychange` | `document` o `window` |

### 🧭 5.1.2 · Propiedades del evento — target, currentTarget y el resto

*Resultados de aprendizaje: RA-5*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 14 — Propiedades del objeto event](14-propiedades-del-evento.md): las propiedades del objeto evento
> - [Ejemplo 15 — target y currentTarget con elementos anidados](15-target-y-current-target.md): `target` y `currentTarget` con elementos anidados

![A la izquierda, el objeto event con sus propiedades: type, target, currentTarget, bubbles, cancelable, defaultPrevented e isTrusted. A la derecha, una lista ul con un manejador que contiene un botón: un clic en el botón da target igual al botón y currentTarget igual a la lista, porque la lista es quien tiene el manejador.](../imagenes/el-objeto-event.svg)

#### 🌍 Contexto

Un manejador en la lista recibe los clics de todos sus hijos. ¿Cómo saber cuál fue?

#### 💡 Concepto

`evento.target` es el elemento donde **ocurrió** el evento; `evento.currentTarget`, el que **tiene el manejador**.

#### 📖 Explicación

- **`type`** (qué ocurrió), **`bubbles`** (si sube), **`cancelable`** (si se puede cancelar), **`defaultPrevented`** (si se canceló).
- **`isTrusted`** es `true` si lo provocó una persona y `false` si lo emitió código (como en los ejemplos).
- **`target` y `currentTarget` coinciden solo** cuando el manejador está en el propio elemento.
- **Esta diferencia es la base de la delegación** (sección 9.2).

### 🧭 5.1.3 · Propiedades del evento — Eventos de formulario

*Resultados de aprendizaje: RA-5*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 18 — Eventos de formulario: input, change y submit](18-eventos-de-formulario.md): `input`, `change` y `submit`

#### 🌍 Contexto

Los formularios son el punto de entrada de los datos de la persona.

#### 💡 Concepto

`input` ocurre en cada cambio del valor; `change`, al confirmarlo; `submit`, al enviar el formulario.

#### 📖 Explicación

- **`submit` se emite en el formulario,** no en el botón, y es cancelable.
- **`requestSubmit()`** dispara `submit` como un clic en «Enviar»; `submit()` no lo dispara.
- **Cambiar `value` por código no emite `input` ni `change`.**
- **El valor de un campo es siempre texto:** convertilo con `Number`.

### 🧭 5.2.1 · Evitar la acción por defecto — preventDefault

*Resultados de aprendizaje: RA-6*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 19 — preventDefault en un enlace](19-prevent-default-enlace.md): cancelar el seguimiento de un enlace
> - [Ejemplo 20 — preventDefault en un formulario: validar antes de enviar](20-prevent-default-formulario.md): validar antes de enviar
> - [Ejemplo 25 — Pedido con validación: integrador de la sesión 2](25-pedido-con-validacion.md): integrador de la sesión 2

#### 🌍 Contexto

Algunos eventos hacen algo **por sí solos**: un clic en un enlace navega; un envío recarga la página.

#### 💡 Concepto

`evento.preventDefault()` **cancela la acción por defecto** del navegador; el evento sigue su camino.

#### 📖 Explicación

- **`defaultPrevented`** pasa a `true`; **`dispatchEvent`** devuelve `false` si algún manejador canceló.
- **No detiene la propagación:** los demás manejadores se ejecutan (para eso, `stopPropagation`, sección 9.1).
- **El uso más común:** validar en `submit` y cancelar el envío si los datos no sirven.
- **Solo funciona en eventos cancelables.**

### 🧭 5.2.2 · Evitar la acción por defecto — Eventos cancelables y pasivos

*Resultados de aprendizaje: RA-6*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 21 — Eventos no cancelables y listeners pasivos](21-cancelable-y-passive.md): `cancelable` y `passive`

#### 🌍 Contexto

No todo evento se puede cancelar, y a veces el navegador necesita saber que no lo vas a hacer.

#### 💡 Concepto

`preventDefault()` solo actúa si el evento es **cancelable** y el manejador **no es pasivo** (`{ passive: true }`).

#### 📖 Explicación

- **Un evento no cancelable** ignora `preventDefault()`.
- **`passive: true`** es una promesa de no cancelar: permite al navegador desplazar la página sin esperar.
- **Si un manejador pasivo llama a `preventDefault()`,** se ignora y el navegador avisa en la consola.
- **Los eventos propios** son cancelables solo con `cancelable: true`.

---

## 🧩 Eventos personalizados

### 🧭 6.1 · Eventos personalizados — Crear y emitir un evento propio

*Resultados de aprendizaje: RA-8*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 26 — Un evento personalizado con Event](26-evento-personalizado-basico.md): `new Event` y `dispatchEvent`

![Un emisor llama a dispatchEvent con un CustomEvent llamado producto-agregado que lleva en detail el nombre y el precio. Dos oyentes registrados con addEventListener, el carrito y la cocina, reciben el mismo evento y cada uno hace lo suyo. El emisor no conoce a los oyentes.](../imagenes/evento-personalizado.svg)

#### 🌍 Contexto

La tienda necesita avisar de cosas propias: «se agregó un producto», «se vació el carrito».

#### 💡 Concepto

Se crea con `new Event(nombre)`, se **emite** con `dispatchEvent` y se **escucha** con `addEventListener`, como uno nativo.

#### 📖 Explicación

- **El nombre es libre:** minúsculas con guiones y en pasado (`producto-agregado`).
- **Los manejadores se ejecutan de inmediato** (de forma síncrona) al emitir.
- **Quien emite no conoce a quien escucha:** las partes del programa quedan desacopladas.
- **`isTrusted` es `false`** en todo evento emitido por código.

### 🧭 6.2 · Eventos personalizados — Event frente a CustomEvent

*Resultados de aprendizaje: RA-8*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 27 — CustomEvent y la propiedad detail](27-custom-event-con-detail.md): `CustomEvent` y `detail`
> - [Ejemplo 28 — Event frente a CustomEvent](28-event-frente-a-custom-event.md): qué tienen en común y en qué difieren

#### 🌍 Contexto

Para avisar «se agregó **el café a $4.5**» hace falta enviar datos con el evento.

#### 💡 Concepto

`CustomEvent` es un `Event` que agrega **`detail`**, donde va cualquier valor (un objeto, un número).

#### 📖 Explicación

- **`Event`** no tiene `detail`; **`CustomEvent`** sí (`null` si no se indica).
- **Por defecto ninguno burbujea ni es cancelable:** se pide con `bubbles: true` y `cancelable: true`.
- **`detail` suele ser un objeto** que se desestructura en el manejador (Clase 03).
- **Ante la duda,** `CustomEvent`.

### 🧭 6.3 · Eventos personalizados — Un emisor propio con EventTarget

*Resultados de aprendizaje: RA-8*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 29 — Un emisor propio con EventTarget](29-bus-de-eventos-con-event-target.md): `new EventTarget()` como canal de avisos

#### 🌍 Contexto

A veces no hay un elemento al cual atar el evento: solo partes del programa que se hablan.

#### 💡 Concepto

`new EventTarget()` crea un objeto que emite y escucha eventos, sin interfaz.

#### 📖 Explicación

- **Tiene** `addEventListener`, `removeEventListener` y `dispatchEvent`.
- **Se pueden sumar oyentes** sin tocar a quien emite.
- **Los elementos, `window` y `document`** también son `EventTarget`.
- **No hay propagación:** un `EventTarget` suelto no tiene padre.

### 🧭 6.4 · Eventos personalizados — Cancelables

*Resultados de aprendizaje: RA-8*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 35 — Un evento personalizado cancelable](35-evento-personalizado-cancelable.md): «¿puedo seguir?»

#### 🌍 Contexto

Antes de quitar un producto, el programa quiere preguntar si alguna regla lo impide.

#### 💡 Concepto

Un evento propio `cancelable` permite que los oyentes lo veten con `preventDefault()`; el emisor decide con lo que devuelve `dispatchEvent`.

#### 📖 Explicación

- **Las reglas viven en los oyentes,** no en el emisor.
- **Los oyentes se ejecutan antes de que `dispatchEvent` termine.**
- **Usalo para eventos que anuncian algo que aún no ocurrió.**

---

## 🌐 Eventos del navegador

### 🧭 7.1 · Eventos del navegador — Carga de la página

*Resultados de aprendizaje: RA-7*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 22 — Eventos de carga de la página](22-eventos-de-carga.md): `DOMContentLoaded`, `load` y `readyState`

#### 🌍 Contexto

¿Cuándo está lista la página para que el script la use?

#### 💡 Concepto

`DOMContentLoaded` avisa que el HTML ya es un árbol; `load`, que todo terminó de cargar.

#### 📖 Explicación

- **`document.readyState`** pasa por `loading`, `interactive` y `complete`.
- **Con el `<script>` al final del `<body>`** no hace falta esperar a `DOMContentLoaded`.
- **`load` se escucha en `window`;** `DOMContentLoaded`, en `document`.

### 🧭 7.2 · Eventos del navegador — Ventana, conexión y visibilidad

*Resultados de aprendizaje: RA-7*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 23 — Eventos de la ventana: resize y scroll](23-resize-y-scroll.md): `resize` y `scroll`
> - [Ejemplo 24 — Eventos del navegador: conexión y visibilidad](24-conexion-y-visibilidad.md): `online`, `offline` y `visibilitychange`
> - [Ejemplo 25 — Pedido con validación: integrador de la sesión 2](25-pedido-con-validacion.md): integrador

#### 🌍 Contexto

Una tienda quiere avisar si se corta Internet, y no gastar recursos si la pestaña está oculta.

#### 💡 Concepto

`resize` y `scroll` avisan de la ventana; `online` y `offline`, de la conexión; `visibilitychange`, de la visibilidad de la pestaña.

#### 📖 Explicación

- **`resize` y `scroll`** se emiten muchas veces seguidas: el manejador debe ser liviano.
- **`online` / `offline`** se escuchan en `window`; `navigator.onLine` da el estado actual.
- **`visibilitychange`** se escucha en `document`; `document.visibilityState` es `'visible'` o `'hidden'`.
- **En los ejemplos se emitieron por código,** porque no se puede cambiar el tamaño ni cortar la red desde la verificación.

---

## 📡 Emisión de eventos

### 🧭 8.1 · Emisión de eventos — Emisión directa

*Resultados de aprendizaje: RA-9*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 30 — Emisión directa con dispatchEvent](30-emision-directa.md): `dispatchEvent` y lo que devuelve

#### 🌍 Contexto

Para probar un manejador o avisar de algo hay que emitir el evento por código.

#### 💡 Concepto

La **emisión directa** emite el evento sobre un elemento y solo lo escucha ese elemento (no burbujea).

#### 📖 Explicación

- **`dispatchEvent` es síncrono:** los manejadores terminan antes de la línea siguiente.
- **Devuelve `true`** si nadie canceló, `false` si alguien canceló un evento cancelable.
- **`new Event('click')`** ejecuta los manejadores de `click`, pero no la acción por defecto; **`elemento.click()`** simula un clic completo.

### 🧭 8.2 · Emisión de eventos — Emisión con propagación

*Resultados de aprendizaje: RA-9*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 31 — Emisión con propagación: bubbles](31-emision-con-propagacion.md): `bubbles: true`
> - [Ejemplo 36 — Panel de pedidos con eventos propios: integrador de la sesión 3](36-panel-de-pedidos-integrador.md): eventos propios que burbujean hasta el panel

#### 🌍 Contexto

Quien atiende un evento propio puede estar **más arriba** que el elemento que lo emitió.

#### 💡 Concepto

Con `bubbles: true`, el evento emitido **sube** por los ancestros del elemento.

#### 📖 Explicación

- **`target` no cambia** en el viaje; `currentTarget` va cambiando.
- **Un evento que avisa a un solo interesado** no necesita burbujear.
- **Los eventos nativos** como `click` burbujean siempre.

### 🧭 8.3 · Emisión de eventos — Captura

*Resultados de aprendizaje: RA-9*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 32 — Las fases de un evento: captura, destino y burbujeo](32-fases-y-captura.md): las tres fases y `eventPhase`
> - [Ejemplo 09 — Las opciones de addEventListener: once y capture](09-opciones-once-y-capture.md): `capture` forma parte de la identidad del registro

![Tres elementos anidados: a contiene a b y b contiene al botón c. Al hacer clic en c, el evento baja de a a b en la fase de captura, llega a c en la fase de destino y sube de c a b y a en la fase de burbujeo. El orden de los manejadores es: a captura, b captura, c destino, b burbujeo, a burbujeo.](../imagenes/fases-de-la-propagacion.svg)

#### 🌍 Contexto

Hay casos donde se quiere ver el evento **antes** de que llegue a su destino.

#### 💡 Concepto

Un evento viaja en tres fases: **captura** (de arriba a abajo), **destino** y **burbujeo** (de abajo a arriba); `capture: true` escucha en la captura.

#### 📖 Explicación

- **`eventPhase`:** 1 captura, 2 destino, 3 burbujeo.
- **El orden lo manda la fase,** no el orden de registro.
- **La captura se usa poco:** para interceptar un evento antes de que llegue a su destino.

---

## 🔀 Propagación de eventos

### 🧭 9.1 · Propagación — Detenerla

*Resultados de aprendizaje: RA-10*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 33 — Detener la propagación](33-detener-la-propagacion.md): `stopPropagation` y `stopImmediatePropagation`

#### 🌍 Contexto

A veces un manejador quiere que el evento **no siga** hacia arriba.

#### 💡 Concepto

`stopPropagation()` impide que el evento llegue a **otros elementos**; `stopImmediatePropagation()` también frena a los **otros manejadores del mismo elemento**.

#### 📖 Explicación

- **No es `preventDefault()`:** este cancela la acción por defecto; `stopPropagation()` detiene el viaje.
- **Usalo con cuidado:** rompe a quienes dependen de oír el evento (delegación, menús que se cierran al hacer clic afuera).
- **Casi siempre hay una alternativa** sin detener la propagación.

**Qué detiene cada método:**

| Método | Otros elementos | Otros manejadores del mismo elemento | Acción por defecto |
|---|---|---|---|
| `stopPropagation()` | sí, los detiene | no | no |
| `stopImmediatePropagation()` | sí, los detiene | sí, los detiene | no |
| `preventDefault()` | no | no | sí, la cancela |

### 🧭 9.2 · Propagación — Delegación de eventos

*Resultados de aprendizaje: RA-10*

> 🔗 **Ejemplos de este concepto**
>
> - [Ejemplo 34 — Delegación de eventos](34-delegacion-de-eventos.md): un manejador en el padre
> - [Ejemplo 36 — Panel de pedidos con eventos propios: integrador de la sesión 3](36-panel-de-pedidos-integrador.md): integrador de la sesión 3

![A la izquierda, sin delegar: una lista con tres botones Quitar y un manejador en cada botón, tres manejadores en total, y los elementos nuevos no tienen manejador. A la derecha, delegando: un solo manejador en la lista usa evento.target.closest para saber qué botón se pulsó, y atiende también a los elementos agregados después.](../imagenes/delegacion-de-eventos.svg)

#### 🌍 Contexto

Una lista con cien botones «Quitar» no necesita cien manejadores; y los botones que se agreguen después, tampoco.

#### 💡 Concepto

**Delegar** es poner **un solo manejador en el padre** e identificar al hijo con `e.target.closest(selector)`.

#### 📖 Explicación

- **`closest` devuelve `null`** si el clic no fue en un hijo de interés; hay que ignorarlo.
- **Funciona con los hijos creados después.**
- **Requiere que el evento burbujee:** `click` sí; `focus` no.
- **Combinada con eventos propios** (Ejemplo 36) permite aplicaciones donde cada parte emite o escucha sin conocer a las demás.
