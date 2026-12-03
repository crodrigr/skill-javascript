# 🔴 Desafío 02 — Aviso con evento público

> 🔴 **Nivel:** Desafío · 🎓 **Resultados de aprendizaje:** RA-6, RA-7, RA-8 · 🗓️ **Sesión 2**

## 🧱 Estado inicial

Abrí [`desafio-02.html`](../recursos/practica/desafio-02.html) y su archivo [`js/desafio-02.js`](../recursos/practica/js/desafio-02.js), de la carpeta `practica`. La página trae este HTML:

```html
<aviso-aroma id="a" texto="Pedido listo"></aviso-aroma>
<aviso-aroma id="b" tipo="error" texto="Sin stock"></aviso-aroma>
```

y este CSS (dentro de un `<style>` en el `<head>`):

```css
p { color: rgb(255, 0, 0); }
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí `AvisoAroma` (sombra `open`) y registrala como `aviso-aroma`. La sombra lleva un `<style>`, un `<p>` y un `<button>Cerrar</button>`.
2. Con `:host` dale `display: block` y un borde azul (`rgb(30, 64, 175)`); con `:host([tipo="error"])`, borde rojo (`rgb(185, 28, 28)`).
3. Vigilá el atributo `texto` y mostralo en el `<p>` cada vez que cambie (incluida la carga); además mostrá en la consola `Texto: NUEVO`.
4. Al pulsar «Cerrar», emití desde el anfitrión el evento `aviso-cerrado` con `detail` `{ texto }`, que **suba** y **cruce la sombra**.
5. Al cargar, mostrá `a → BORDE | COLOR DEL TEXTO` y `b → BORDE | COLOR DEL TEXTO` (colores calculados). Escuchá `aviso-cerrado` en `document` y mostrá `Cerrado: TEXTO (target: ID)`.

**Respondé:** ¿Qué pasaría si el evento no tuviera `composed: true`? ¿Por qué el texto interno no es rojo, si la página tiene `p { color: red }`?

## ✅ Resultado esperado

El resultado se comprueba con los tres casos de prueba (más abajo).

## 🚧 Restricciones

- 🚫 No cambies el HTML ni el CSS de la página.
- 🚫 No uses atributos `onclick`.

## 🧪 Casos de prueba

**Caso A.** cambiar el texto de `a` a `Pedido entregado`.

La consola muestra (empezando por la línea de carga):

```text
Texto: Pedido listo
Texto: Sin stock
a → rgb(30, 64, 175) | rgb(0, 0, 0)
b → rgb(185, 28, 28) | rgb(0, 0, 0)
Texto: Pedido entregado
```

**Caso B.** pulsar «Cerrar» del aviso `b`.

La consola muestra (empezando por la línea de carga):

```text
Texto: Pedido listo
Texto: Sin stock
a → rgb(30, 64, 175) | rgb(0, 0, 0)
b → rgb(185, 28, 28) | rgb(0, 0, 0)
Cerrado: Sin stock (target: b)
```

**Caso C.** pulsar «Cerrar» del aviso `a` tras cambiar su texto.

La consola muestra (empezando por la línea de carga):

```text
Texto: Pedido listo
Texto: Sin stock
a → rgb(30, 64, 175) | rgb(0, 0, 0)
b → rgb(185, 28, 28) | rgb(0, 0, 0)
Texto: Otro texto
Cerrado: Otro texto (target: a)
```

## 🎓 Resultados de aprendizaje

- RA-6, RA-7, RA-8
