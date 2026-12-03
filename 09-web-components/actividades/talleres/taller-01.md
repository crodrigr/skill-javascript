# 🛠️ Taller 01 — Mi primera etiqueta

## 🎯 Objetivo

Aplicar lo aprendido en la sesión 1: repasar las clases (RA-2), crear y registrar un Custom Element (RA-3), usar el ciclo de vida (RA-4) y sincronizar atributos y propiedades (RA-5).

## 🌍 Contexto

Aroma quiere una etiqueta `<precio-producto>` para mostrar el precio de cada producto en cualquier página. Trabajás en un archivo `.html` con el `<script>` **al final del `<body>`** y la consola abierta (F12).

## 🪜 Pasos

1. **Clases.** En un archivo aparte de prueba, escribí una clase `Producto` con `constructor`, un método, un `get` y un `static`; creá dos objetos y mostralos.
2. **El componente.** Escribí `class PrecioProducto extends HTMLElement` y registrala como `precio-producto`. Probá registrar `precio` (sin guion) y anotá el error.
3. **Usarlo.** Escribí tres etiquetas `<precio-producto nombre="…" precio="…">` en el HTML y mostrá su texto (`NOMBRE: $PRECIO`) desde `connectedCallback`.
4. **Ciclo de vida.** Mostrá en la consola cuándo se ejecuta cada *callback* al crear un componente con `createElement`, agregarlo, quitarlo y volver a agregarlo. Anotá el orden.
5. **Atributos.** Vigilá el atributo `precio` con `observedAttributes`, actualizá el texto en `attributeChangedCallback` y probá cambiarlo con `setAttribute`.
6. **Propiedades.** Agregá `get`/`set` para `precio` (como número) que escriban el atributo; probá `elemento.precio = 5`.
7. **Upgrade.** Probá registrar la clase **antes** de crear las etiquetas (con `createElement`) y **después** de escribirlas en el HTML (como en el paso 3); anotá si el resultado final cambia y en qué orden se ejecutan los *callbacks*.

## 📦 Entregable

El archivo `.html` con el código y una nota con: el error del paso 2, el orden del paso 4, lo que pasó al cambiar el atributo y la propiedad, y la diferencia (o no) del paso 7.

## 📋 Criterios de evaluación

- ✔️ El componente se registra con un nombre válido y se usa varias veces.
- ✔️ El ciclo de vida se observa y se explica en el orden correcto.
- ✔️ Atributo y propiedad quedan sincronizados con `get`/`set` y `attributeChangedCallback`.
- ✔️ La nota explica por qué el constructor no debe leer atributos.
- ✔️ Se evita duplicar el contenido al reconectar.
