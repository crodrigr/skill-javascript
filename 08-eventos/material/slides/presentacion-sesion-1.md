# 👂 Escuchar eventos

Curso **JavaScript** · Clase 08 · **Sesión 1**

---

## 🎯 Objetivos de la sesión

- 🔹 Explicar qué es un evento, un emisor y un manejador.
- 🔹 Asociar manejadores con atributos, con `onclick` y con `addEventListener`.
- 🔹 Pasar datos a un manejador, y quitarlo con `removeEventListener`.

---

## ❓ ¿Qué es un evento?

![Tres piezas conectadas. El emisor, por ejemplo un botón, es donde ocurre algo. El evento es el objeto que el navegador crea con los datos de lo ocurrido: tipo, destino y posición. El manejador es la función que se ejecuta con el evento como parámetro. addEventListener registra el manejador antes de que ocurra nada.](../imagenes/emisor-evento-manejador.svg)

- Algo **ocurre**; el navegador **avisa**; se ejecuta el **manejador**.
- Registrar un manejador **no lo ejecuta**.

---

## 🏷️ El atributo `onclick`

```html
<button onclick="pedir('Café')">Pedir</button>
```

- El valor es **código**; la función tiene que ser **global**.
- Si no existe: `ReferenceError` **al hacer clic**.

---

## 🧩 El HTML llama, el script decide

- En el atributo, **solo la llamada**.
- La lógica va en **funciones con nombre** del `<script>`.
- El estado (el carrito) vive en el script.

---

## 🔧 La propiedad `onclick`

```js
boton.onclick = saludar;   // sin paréntesis
boton.onclick = null;       // quitar
```

- Guarda **un solo** manejador: el siguiente **reemplaza**.
- `onclick = saludar()` **ejecuta** `saludar` en el acto.

---

## ⚖️ Tres formas

![Comparación de tres formas. El atributo HTML onclick escribe el código en la etiqueta y permite un solo manejador. La propiedad onclick se asigna desde JavaScript y también permite un solo manejador, que se quita con null. addEventListener permite varios manejadores, admite opciones como once y capture, y se quita con removeEventListener.](../imagenes/formas-de-asociar-un-manejador.svg)

- El atributo y la propiedad comparten **una ranura**.

---

## 📦 Pasar datos a un manejador

```js
boton.addEventListener('click', () => pedir(nombre, precio));
```

- La **flecha recuerda** los datos.
- `addEventListener('click', pedir(…))` ejecuta `pedir` al registrar.

---

## ✍️ `setAttribute`, `this` y `event`

- `setAttribute('onclick', texto)`: el atributo es **texto con código** (frágil).
- Atributo y función normal: `this` es el **elemento**; en una flecha, **no**.
- `evento.currentTarget` sirve siempre.

---

## 👂 `addEventListener`

```js
boton.addEventListener('click', contar);
boton.addEventListener('click', avisar);
```

- Los manejadores se **acumulan** y corren **en orden de registro**.
- La **misma función** dos veces no se duplica.

---

## ⚙️ Opciones: `once`, `capture`, `passive`

```js
boton.addEventListener('click', f, { once: true });
```

- `once`: se ejecuta **una vez** y se quita solo.
- `capture` y `passive` los veremos en las sesiones 2 y 3.

---

## 🗑️ `removeEventListener`

```js
boton.removeEventListener('click', f);
```

- Necesita **la misma función** (referencia) y la misma `capture`.
- Una **flecha escrita de nuevo** no se quita.
- Guardá los manejadores en un arreglo para quitarlos luego.

---

## ✍️ Actividad

- 🟢 [Básico 01](../ejercicios/basico-01.md), 🟡 [Intermedio 01](../ejercicios/intermedio-01.md) y 🔴 [Desafío 01](../ejercicios/desafio-01.md).
- 🛠️ [Taller 01 — Botonera de pedidos](../../actividades/talleres/taller-01.md).

---

## ✅ Resumen

- Evento = algo que ocurre; manejador = la función que responde.
- `addEventListener` acumula manejadores; `onclick` guarda uno.
- Para quitar, la misma referencia de función.
