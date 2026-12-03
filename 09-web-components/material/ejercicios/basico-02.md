# 🟢 Básico 02 — Una sombra con estilos propios

> 🟢 **Nivel:** Básico · 🎓 **Resultados de aprendizaje:** RA-6 · 🗓️ **Sesión 2**

## 🧱 Estado inicial

Abrí [`basico-02.html`](../recursos/practica/basico-02.html) y su archivo [`js/basico-02.js`](../recursos/practica/js/basico-02.js), de la carpeta `practica`. La página trae este HTML:

```html
<p id="fuera">Párrafo de la página</p>
<etiqueta-precio precio="4.5"></etiqueta-precio>
```

y este CSS (dentro de un `<style>` en el `<head>`):

```css
p { color: rgb(255, 0, 0); }
```

Escribí tu código en el archivo `.js`; el `<script>` ya está al final del `<body>`.

## 🛠️ Proceso esperado

1. Escribí la clase `EtiquetaPrecio` y registrala como `etiqueta-precio`.
2. En el constructor, creá una sombra `open` con un `<style>` (`p { color: rgb(0, 128, 0); }`) y un `<p id="precio">`.
3. En `connectedCallback`, escribí en ese párrafo `$` seguido del atributo `precio`.
4. Mostrá `Texto:` y el texto del párrafo, `Color de la página:` y el color del párrafo `#fuera`, `Color de la sombra:` y el color del párrafo de la sombra (con `getComputedStyle`), y `document.getElementById("precio"):` con lo que devuelve `getElementById('precio')` desde `document`.

**Respondé:** ¿Por qué el párrafo de la sombra no es rojo, si la página tiene `p { color: red }`?

## ✅ Resultado esperado

Abrí la página.

La consola muestra:

```text
Texto: $4.5
Color de la página: rgb(255, 0, 0)
Color de la sombra: rgb(0, 128, 0)
document.getElementById("precio"): null
```

## 🚧 Restricciones

- 🚫 No cambies el HTML ni el CSS de la página.

## 🎓 Resultados de aprendizaje

- RA-6
