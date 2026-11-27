# 🧮 Proyecto 01 — Calculadora paso a paso

Vas a construir una calculadora con botones, pantalla e historial.

| Paso | Qué construís |
|---|---|
| 0 | La estructura de la página |
| 1 | El diseño |
| 2 | Escribir en la pantalla |
| 3 | Borrar |
| 4 | Las cuatro operaciones |
| 5 | El resto de los botones y los errores |
| 6 | Historial y cuentas seguidas |

> 🧰 **Herramientas prestadas.** Una calculadora con botones necesita temas que se estudian más adelante: **funciones**, `if`, eventos (`onclick`), `try` / `catch` y `textContent`. Cada una se explica en una línea cuando aparece; por ahora alcanza con entender qué hace. Del módulo 01 vas a usar variables, cadenas, operadores, números y `Number.isFinite`.

## 🗺️ Mapa del proyecto

```text
codigo/
├── index.html          [paso 0] historial, pantalla y botones
├── css/
│   └── estilos.css     [paso 1] colores y rejilla del teclado
└── js/
    └── calculadora.js  [pasos 0 a 6] lo que hace cada botón
```

| Función | Para qué sirve | Paso |
|---|---|---|
| `escribir(tecla)` | Agrega un símbolo a la pantalla. | 2 |
| `borrar()` | Quita lo último escrito. | 3 |
| `traducir(texto)` | Convierte los símbolos en JavaScript. | 4 |
| `calcular()` | Calcula y muestra el resultado. | 4 |

## ✅ Requisitos

Un navegador (consola con **F12**) y un editor como VS Code. Creá la carpeta `codigo/` con las subcarpetas `css/` y `js/`.

## 🧱 Paso 0 · La estructura

La página tiene el **historial**, la **pantalla** y 24 **botones**. El atributo `onclick` indica qué se ejecuta al pulsar cada uno. El HTML **se escribe una sola vez**.

#### 📄 Creá `codigo/index.html`

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Calculadora | Café Aroma</title>
    <link rel="stylesheet" href="css/estilos.css">
  </head>
  <body>
    <main class="calculadora">
      <div id="historial"></div>
      <div id="pantalla"></div>

      <div class="teclado">
        <button class="borrar" onclick="borrar()">⌫</button>
        <button onclick="escribir('(')">(</button>
        <button onclick="escribir(')')">)</button>
        <button onclick="escribir('mod')">mod</button>
        <button onclick="escribir('π')">π</button>

        <button class="numero" onclick="escribir('7')">7</button>
        <button class="numero" onclick="escribir('8')">8</button>
        <button class="numero" onclick="escribir('9')">9</button>
        <button onclick="escribir('÷')">÷</button>
        <button onclick="escribir('√(')">√</button>

        <button class="numero" onclick="escribir('4')">4</button>
        <button class="numero" onclick="escribir('5')">5</button>
        <button class="numero" onclick="escribir('6')">6</button>
        <button onclick="escribir('×')">×</button>
        <button onclick="escribir('²')">x²</button>

        <button class="numero" onclick="escribir('1')">1</button>
        <button class="numero" onclick="escribir('2')">2</button>
        <button class="numero" onclick="escribir('3')">3</button>
        <button onclick="escribir('−')">−</button>
        <button class="igual" onclick="calcular()">=</button>

        <button class="numero" onclick="escribir('0')">0</button>
        <button onclick="escribir(',')">,</button>
        <button onclick="escribir('%')">%</button>
        <button onclick="escribir('+')">+</button>
      </div>
    </main>

    <script src="js/calculadora.js"></script>
  </body>
</html>
```

#### 📄 Creá `codigo/js/calculadora.js`

```js
console.log('Calculadora lista');
```

▶️ Guardá y **recargá** la página (F5). Vas a ver botones sin estilo y, en la consola, `Calculadora lista`. Al pulsarlos la consola avisa `is not defined`: las funciones todavía no existen.

- [ ] Aparecen los botones.
- [ ] Veo el mensaje en la consola.

## 🎨 Paso 1 · El diseño

`grid` reparte los botones en **cinco columnas**. El botón `=` ocupa dos filas. Las clases `numero`, `borrar` e `igual` cambian el aspecto de algunos botones.

#### 📄 Creá `codigo/css/estilos.css`

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #111;
  font-family: Ubuntu, system-ui, sans-serif;
  color: #fff;
}

/* La calculadora: historial, pantalla y teclado, uno debajo del otro */
.calculadora {
  width: 100%;
  max-width: 340px;
  background: #242424;
  border-radius: 12px;
  overflow: hidden;
}

#historial {
  height: 220px;
  overflow-y: auto;
  padding: 12px;
  border-bottom: 1px solid #111;
  white-space: pre-wrap;
  text-align: right;
  color: #aaa;
}

#pantalla {
  height: 62px;
  overflow-x: auto;
  padding: 0 12px;
  border-bottom: 1px solid #111;
  white-space: nowrap;
  text-align: right;
  font-size: 28px;
  line-height: 62px;
}

/* Cinco columnas iguales */
.teclado {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-rows: 44px;
  gap: 4px;
  padding: 12px 4px 4px;
  background: #2c2c2c;
}

button {
  border: 1px solid #1c1c1c;
  border-radius: 6px;
  background: #373737;
  color: #fff;
  font: inherit;
  font-size: 16px;
  cursor: pointer;
}

button:hover {
  filter: brightness(1.25);
}

button:active {
  filter: brightness(0.85);
}

.numero {
  font-weight: bold;
}

.borrar {
  background: #a51124;
}

/* El botón = ocupa dos filas, en la última columna */
.igual {
  grid-column: 5;
  grid-row: span 2;
  background: #117a1e;
}
```

▶️ Guardá y **recargá** la página (F5). Ya tiene el aspecto de una calculadora.

- [ ] El teclado tiene cinco columnas.
- [ ] `⌫` es rojo y `=` verde y alto.

## ⌨️ Paso 2 · Escribir en la pantalla

Una **función** es un bloque con nombre que se ejecuta cuando la llamamos. `escribir` recibe el símbolo del botón y lo agrega con `+=`.

#### 📄 Reemplazá el contenido de `codigo/js/calculadora.js`

```js
const pantalla = document.getElementById('pantalla');

// Cada botón llama a escribir con su símbolo
function escribir(tecla) {
  pantalla.textContent += tecla;
}
```

▶️ Guardá y **recargá** la página (F5). Pulsá `7`, `+`, `2`: la pantalla muestra `7+2`.

- [ ] Los botones escriben.

## ⌫ Paso 3 · Borrar

`replace` cambia una parte de la cadena por otra; aquí, lo último escrito por nada. Lo que va entre `/ /` es un **patrón** de búsqueda.

#### 📄 Reemplazá el contenido de `codigo/js/calculadora.js`

```js
const pantalla = document.getElementById('pantalla');

// Cada botón llama a escribir con su símbolo
function escribir(tecla) {
  pantalla.textContent += tecla;
}

// Quita lo último escrito; 'mod' y '√(' se borran enteros
function borrar() {
  pantalla.textContent = pantalla.textContent.replace(/(mod|√\(|.)$/, '');
}
```

▶️ Guardá y **recargá** la página (F5). Escribí `8mod3` y pulsá `⌫` varias veces.

- [ ] Borro de a un símbolo, y `mod` de una vez.

## 🟰 Paso 4 · Las cuatro operaciones

JavaScript no entiende `×`, `÷`, `−` ni la coma decimal: primero los **traducimos** y después `eval` calcula el texto.

#### 📄 Reemplazá el contenido de `codigo/js/calculadora.js`

```js
const pantalla = document.getElementById('pantalla');

// Cada botón llama a escribir con su símbolo
function escribir(tecla) {
  pantalla.textContent += tecla;
}

// Quita lo último escrito; 'mod' y '√(' se borran enteros
function borrar() {
  pantalla.textContent = pantalla.textContent.replace(/(mod|√\(|.)$/, '');
}

// Cambia los símbolos de la pantalla por los de JavaScript
function traducir(texto) {
  return texto
    .replaceAll(',', '.')
    .replaceAll('×', ' * ')
    .replaceAll('÷', ' / ')
    .replaceAll('−', ' - ');
}

function calcular() {
  const valor = eval(traducir(pantalla.textContent));
  pantalla.textContent = String(valor).replace('.', ',');
}
```

▶️ Guardá y **recargá** la página (F5). Probá `7×6=` y `2,5+1=`.

- [ ] `7×6` da `42`.
- [ ] `2,5+1` da `3,5`.

## 🧠 Paso 5 · Todos los botones y los errores

`traducir` ahora entiende `π`, `√`, `x²`, `%` y `mod`. `try` / `catch` atrapa las cuentas mal escritas y `Number.isFinite` detecta la división entre cero.

#### 📄 Reemplazá el contenido de `codigo/js/calculadora.js`

```js
const pantalla = document.getElementById('pantalla');

// Cada botón llama a escribir con su símbolo
function escribir(tecla) {
  pantalla.textContent += tecla;
}

// Quita lo último escrito; 'mod' y '√(' se borran enteros
function borrar() {
  pantalla.textContent = pantalla.textContent.replace(/(mod|√\(|.)$/, '');
}

// Cambia los símbolos de la pantalla por los de JavaScript. El orden importa.
function traducir(texto) {
  return texto
    .replace(/([0-9)π²])(?=[π√(])/g, '$1*')     // 2π es 2*π
    .replace(/([π)²])(?=[0-9])/g, '$1*')        // π2 es π*2
    .replaceAll(',', '.')
    .replace(/(^|[^0-9.])0+(?=[0-9])/g, '$1')   // 010 es 10
    .replace(/([0-9.]+|π)²/g, '($1**2)')        // al cuadrado
    .replaceAll('²', '**2')
    .replace(/([0-9.]+)%/g, '($1/100)')         // porcentaje
    .replaceAll('%', '/100')
    .replaceAll('mod', '%')                     // resto
    .replaceAll('×', ' * ')
    .replaceAll('÷', ' / ')
    .replaceAll('−', '-')
    .replace(/(?<!e)([+-])/g, ' $1 ')           // permite 5−−3
    .replaceAll('π', 'Math.PI')
    .replaceAll('√', 'Math.sqrt');
}

function calcular() {
  const cuenta = pantalla.textContent;
  if (cuenta === '') return;

  let texto = 'Error';
  try {
    const valor = eval(traducir(cuenta));
    // Dividir entre cero da Infinity o NaN: también es un error
    if (Number.isFinite(valor)) {
      // 12 cifras: así 0,1+0,2 muestra 0,3
      texto = String(Number(valor.toPrecision(12))).replace('.', ',');
    }
  } catch (error) {
    console.log(error.message); // la cuenta está mal escrita
  }

  pantalla.textContent = texto;
}
```

▶️ Guardá y **recargá** la página (F5). Probá `√(16)=`, `200×10%=`, `1÷0=` y `0,1+0,2=`.

- [ ] Los resultados son `4`, `20`, `Error` y `0,3`.

## 📜 Paso 6 · Historial y cuentas seguidas

Cada cuenta se guarda arriba. La variable `hayResultado` recuerda si la pantalla muestra un resultado: así un número empieza de nuevo y un operador continúa.

#### 📄 Reemplazá el contenido de `codigo/js/calculadora.js`

```js
const pantalla = document.getElementById('pantalla');
const historial = document.getElementById('historial');
let hayResultado = false;

// Cada botón llama a escribir con su símbolo
function escribir(tecla) {
  if (hayResultado) {
    // Tras un resultado, un número empieza otra cuenta; un operador la continúa
    const empiezaDeNuevo = pantalla.textContent === 'Error' || '0123456789,π(√('.includes(tecla);
    if (empiezaDeNuevo) {
      pantalla.textContent = '';
    } else if (tecla === '²') {
      pantalla.textContent = `(${pantalla.textContent})`;
    }
    hayResultado = false;
  }
  pantalla.textContent += tecla;
}

// Quita lo último escrito; 'mod' y '√(' se borran enteros
function borrar() {
  if (hayResultado) {
    pantalla.textContent = '';
    hayResultado = false;
    return;
  }
  pantalla.textContent = pantalla.textContent.replace(/(mod|√\(|.)$/, '');
}

// Cambia los símbolos de la pantalla por los de JavaScript. El orden importa.
function traducir(texto) {
  return texto
    .replace(/([0-9)π²])(?=[π√(])/g, '$1*')     // 2π es 2*π
    .replace(/([π)²])(?=[0-9])/g, '$1*')        // π2 es π*2
    .replaceAll(',', '.')
    .replace(/(^|[^0-9.])0+(?=[0-9])/g, '$1')   // 010 es 10
    .replace(/([0-9.]+|π)²/g, '($1**2)')        // al cuadrado
    .replaceAll('²', '**2')
    .replace(/([0-9.]+)%/g, '($1/100)')         // porcentaje
    .replaceAll('%', '/100')
    .replaceAll('mod', '%')                     // resto
    .replaceAll('×', ' * ')
    .replaceAll('÷', ' / ')
    .replaceAll('−', '-')
    .replace(/(?<!e)([+-])/g, ' $1 ')           // permite 5−−3
    .replaceAll('π', 'Math.PI')
    .replaceAll('√', 'Math.sqrt');
}

function calcular() {
  const cuenta = pantalla.textContent;
  if (cuenta === '') return;

  let texto = 'Error';
  try {
    const valor = eval(traducir(cuenta));
    // Dividir entre cero da Infinity o NaN: también es un error
    if (Number.isFinite(valor)) {
      // 12 cifras: así 0,1+0,2 muestra 0,3
      texto = String(Number(valor.toPrecision(12))).replace('.', ',');
    }
  } catch (error) {
    console.log(error.message); // la cuenta está mal escrita
  }

  pantalla.textContent = texto;
  historial.textContent += `${cuenta} = ${texto}\n`;
  historial.scrollTop = historial.scrollHeight;
  hayResultado = true;
}
```

▶️ Guardá y **recargá** la página (F5). Hacé `2+3=`, luego `×4=` y luego un `7`.

- [ ] El historial muestra las dos cuentas.
- [ ] El `7` empieza una cuenta nueva.

> ⚠️ **Sobre `eval`.** Ejecuta cualquier texto como si fuera código. Aquí el texto solo sale de nuestros botones; **nunca** lo uses con algo que escriba otra persona.

## 🧪 Casos de prueba

Pulsá los botones y después `=` (`x²` escribe `²` y `√` escribe `√(`, así que cerrá el paréntesis).

| Cuenta | Resultado |
|---|---|
| `7×6` | `42` |
| `2,5+1` | `3,5` |
| `9−12` | `-3` |
| `0,1+0,2` | `0,3` |
| `17mod5` | `2` |
| `200×10%` | `20` |
| `√(16)` | `4` |
| `5x²` | `25` |
| `2π` | `6,28318530718` |
| `(2+3)×4` | `20` |
| `2+3×4` | `14` |
| `010+1` | `11` |
| `5−−3` | `8` |
| `1÷0` | `Error` |
| `5+` | `Error` |

## 🆘 Si algo falla

| Síntoma | Causa probable |
|---|---|
| Se ve sin colores | La ruta `css/estilos.css` no coincide. |
| `escribir is not defined` | El `.js` no cargó, tiene un error de sintaxis o estás antes del paso 2. |
| Un botón no responde | Revisá las comillas de su `onclick`. |
| `Identifier '...' has already been declared` | Pegaste el código debajo del anterior: hay que **reemplazarlo**. |

## 🏁 Retos

1. Agregá un botón `C` que vacíe la pantalla y el historial.
2. Hacé que el teclado de la computadora también funcione.
3. Cambiá los colores para crear un tema claro.

## 💻 Código terminado

Está en [`codigo/`](codigo/): [`index.html`](codigo/index.html), [`css/estilos.css`](codigo/css/estilos.css) y [`js/calculadora.js`](codigo/js/calculadora.js).
