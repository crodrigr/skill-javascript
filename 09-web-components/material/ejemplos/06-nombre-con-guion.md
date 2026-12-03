# 📘 Ejemplo 06 — El nombre del componente lleva un guion

> 🎓 **Resultados de aprendizaje:** RA-3
>
> 💻 **Cómo se obtuvo.** Se abrió cada página en Chrome (modo página de la herramienta de verificación) y se anotó lo que imprimió la consola, con el archivo y la línea de cada error; los clics se hicieron por código. **No se contrastó con otro motor** (no hay otro navegador disponible para la verificación): las afirmaciones se apoyan, además, en MDN. La consola real muestra los elementos como un árbol que se despliega; aquí se imprimen textos concretos o el HTML (`outerHTML`). Los mensajes de error aparecen en **inglés**, tal como los entrega el navegador.

## 🧱 Situación inicial

El nombre de un Custom Element tiene reglas: **minúsculas** y **al menos un guion** (`mi-tarjeta`). Así el navegador distingue las etiquetas propias de las que HTML agregue en el futuro (que nunca llevan guion). Además, **cada nombre y cada clase se registran una sola vez**.

El HTML de partida, dentro del `<body>`:

```html
<mi-tarjeta></mi-tarjeta>
```

## 💻 Código

El archivo [`06-nombre-con-guion.html`](../recursos/ejemplos/06-nombre-con-guion.html) tiene este código dentro de `<script>`, **al final del `<body>`**:

```js
class MiTarjeta extends HTMLElement {}

customElements.define('mi-tarjeta', MiTarjeta);
console.log('mi-tarjeta registrada: ' + (customElements.get('mi-tarjeta') === MiTarjeta));
console.log('tarjeta (sin guion) registrada: ' + customElements.get('tarjeta'));
console.log('Nombres válidos: mi-tarjeta, tarjeta-producto, x-1. Inválidos: tarjeta, Mi-Tarjeta, mi_tarjeta');
```

La segunda página, [`06-nombre-con-guion-sin-guion.html`](../recursos/ejemplos/06-nombre-con-guion-sin-guion.html) (un nombre sin guion), tiene el mismo HTML y este código dentro de `<script>`:

```js
class Tarjeta extends HTMLElement {}

console.log('Antes de registrar');
customElements.define('tarjeta', Tarjeta);
console.log('Esta línea no se ejecuta');
```

La segunda página, [`06-nombre-con-guion-repetido.html`](../recursos/ejemplos/06-nombre-con-guion-repetido.html) (el mismo nombre registrado dos veces), tiene el mismo HTML y este código dentro de `<script>`:

```js
class MiTarjeta extends HTMLElement {}
class OtraTarjeta extends HTMLElement {}

customElements.define('mi-tarjeta', MiTarjeta);
console.log('Primer registro hecho');
customElements.define('mi-tarjeta', OtraTarjeta);
console.log('Esta línea no se ejecuta');
```

La segunda página, [`06-nombre-con-guion-misma-clase.html`](../recursos/ejemplos/06-nombre-con-guion-misma-clase.html) (la misma clase con dos nombres), tiene el mismo HTML y este código dentro de `<script>`:

```js
class MiTarjeta extends HTMLElement {}

customElements.define('mi-tarjeta', MiTarjeta);
console.log('Primer registro hecho');
customElements.define('otra-tarjeta', MiTarjeta);
console.log('Esta línea no se ejecuta');
```

La segunda página, [`06-nombre-con-guion-mayusculas.html`](../recursos/ejemplos/06-nombre-con-guion-mayusculas.html) (un nombre con mayúsculas), tiene el mismo HTML y este código dentro de `<script>`:

```js
class MiTarjeta extends HTMLElement {}

console.log('Antes de registrar');
customElements.define('Mi-Tarjeta', MiTarjeta);
console.log('Esta línea no se ejecuta');
```

## 🔍 Análisis paso a paso

1. **`mi-tarjeta`** es un nombre válido: minúsculas y un guion. Después de `define`, `customElements.get` devuelve la clase; antes (o con otro nombre) devuelve `undefined`.
2. **Sin guion** (`tarjeta`): `SyntaxError: Failed to execute 'define' on 'CustomElementRegistry': "tarjeta" is not a valid custom element name` (*«tarjeta» no es un nombre válido de elemento personalizado*).
3. **Nombre repetido:** `NotSupportedError: … the name "mi-tarjeta" has already been used with this registry` (*el nombre ya se usó en este registro*).
4. **Misma clase con dos nombres:** `NotSupportedError: … this constructor has already been used with this registry` (*este constructor ya se usó*).
5. **Con mayúsculas** (`Mi-Tarjeta`): también es un nombre inválido (`SyntaxError`).
6. **Costumbre:** un prefijo propio (`aroma-tarjeta`) evita choques con los componentes de otras personas.

## ✅ Resultado esperado

Al abrir `06-nombre-con-guion.html`, la consola muestra:

```text
mi-tarjeta registrada: true
tarjeta (sin guion) registrada: undefined
Nombres válidos: mi-tarjeta, tarjeta-producto, x-1. Inválidos: tarjeta, Mi-Tarjeta, mi_tarjeta
```

Al abrir `06-nombre-con-guion-sin-guion.html`, la consola muestra:

```text
Antes de registrar
Uncaught SyntaxError: Failed to execute 'define' on 'CustomElementRegistry': "tarjeta" is not a valid custom element name (06-nombre-con-guion-sin-guion.html:15)
```

Al abrir `06-nombre-con-guion-repetido.html`, la consola muestra:

```text
Primer registro hecho
Uncaught NotSupportedError: Failed to execute 'define' on 'CustomElementRegistry': the name "mi-tarjeta" has already been used with this registry (06-nombre-con-guion-repetido.html:17)
```

Al abrir `06-nombre-con-guion-misma-clase.html`, la consola muestra:

```text
Primer registro hecho
Uncaught NotSupportedError: Failed to execute 'define' on 'CustomElementRegistry': this constructor has already been used with this registry (06-nombre-con-guion-misma-clase.html:16)
```

Al abrir `06-nombre-con-guion-mayusculas.html`, la consola muestra:

```text
Antes de registrar
Uncaught SyntaxError: Failed to execute 'define' on 'CustomElementRegistry': "Mi-Tarjeta" is not a valid custom element name (06-nombre-con-guion-mayusculas.html:15)
```

- El nombre lleva minúsculas y al menos un guion; cada nombre y cada clase se registran una vez.
- Los errores del registro son `SyntaxError` (nombre inválido) y `NotSupportedError` (repetido).
