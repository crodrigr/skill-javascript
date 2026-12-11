# Callback vs Promesa vs async/await con json-server

El mismo flujo (usuario → sus posts → comentarios del primer post) en tres estilos.

## Ejecutar

El proyecto se inicia con Docker Compose (no requiere instalar nada más):

```bash
docker compose up
```

Esto levanta json-server en el puerto 3000 (API en http://localhost:3000 y página en http://localhost:3000/).
Para detenerlo usa `Ctrl+C` o, en otra terminal, `docker compose down`.

Abre http://localhost:3000 y usa los botones. Elige el usuario 99 para ver cómo se maneja un error en cada estilo.

Demo en consola (opcional, con el servidor ya levantado y Node instalado):
```bash
npm install
npm run demo
```

## Archivos
- `db.json`: datos (usuarios, posts, comentarios)
- `public/js/app.js`: las tres versiones en el navegador (XMLHttpRequest + callback, `new Promise` + `.then`, `fetch` + `async/await`, y `Promise.all` como bonus)
- `public/js/simulado.js`: las mismas tres versiones **sin servidor**, simulando la espera con `setTimeout` y datos en memoria (se compara lado a lado con la versión real en la página)
- `demo-node.js`: las mismas ideas en consola, más un POST/DELETE con async/await

## Nota sobre `db.json`
Los campos `usuarioId` y `postId` son **números**. Las versiones nuevas de json-server convierten
`?usuarioId=1` al número `1`, así que si se guardaran como texto (`"1"`) los filtros devolverían `[]`.
