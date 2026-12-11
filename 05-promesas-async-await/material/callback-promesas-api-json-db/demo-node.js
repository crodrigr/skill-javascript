// Demo en consola (Node 18+ trae fetch nativo)
// Ejecuta:  npm run server   (en otra terminal)  y luego  npm run demo
import http from "node:http";

const API = "http://localhost:3000";

// ---------- 1) CALLBACK: módulo http nativo, estilo callback(err, data) ----------
function getCallback(path, cb) {
  http
    .get(API + path, (res) => {
      let body = "";
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => {
        if (res.statusCode !== 200) return cb(new Error(`HTTP ${res.statusCode} en ${path}`));
        cb(null, JSON.parse(body));
      });
    })
    .on("error", cb);
}

// ---------- 2) PROMESA: envolvemos el callback ----------
const getPromesa = (path) =>
  new Promise((resolve, reject) =>
    getCallback(path, (err, data) => (err ? reject(err) : resolve(data)))
  );

// ---------- 3) ASYNC/AWAIT: fetch devuelve promesas ----------
async function getAsync(path) {
  const res = await fetch(API + path);
  if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`);
  return res.json();
}

// ------------------------------------------------------------------
function conCallback(done) {
  console.log("\n=== 1) CALLBACK ===");
  getCallback("/usuarios/1", (err, usuario) => {
    if (err) return done(err);
    console.log("Usuario:", usuario.nombre);
    getCallback(`/posts?usuarioId=${usuario.id}`, (err, posts) => {
      if (err) return done(err);
      console.log("Posts:", posts.map((p) => p.titulo));
      done(null);
    });
  });
}

function conPromesa() {
  console.log("\n=== 2) PROMESA ===");
  return getPromesa("/usuarios/1")
    .then((usuario) => {
      console.log("Usuario:", usuario.nombre);
      return getPromesa(`/posts?usuarioId=${usuario.id}`);
    })
    .then((posts) => console.log("Posts:", posts.map((p) => p.titulo)));
}

async function conAsyncAwait() {
  console.log("\n=== 3) ASYNC/AWAIT ===");
  const usuario = await getAsync("/usuarios/1");
  console.log("Usuario:", usuario.nombre);
  const posts = await getAsync(`/posts?usuarioId=${usuario.id}`);
  console.log("Posts:", posts.map((p) => p.titulo));

  // CRUD con async/await: crear y borrar un post
  const nuevo = await fetch(`${API}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuarioId: 1, titulo: "Post creado con async/await" }),
  }).then((r) => r.json());
  console.log("POST creado:", nuevo);
  await fetch(`${API}/posts/${nuevo.id}`, { method: "DELETE" });
  console.log("DELETE ok → post", nuevo.id, "eliminado");

  // Manejo de errores con try/catch
  try {
    await getAsync("/usuarios/99");
  } catch (e) {
    console.log("Error capturado con try/catch:", e.message);
  }
}

// Ejecutamos en orden: callback → promesa → async/await
conCallback(async (err) => {
  if (err) return console.error("Error:", err.message);
  try {
    await conPromesa();
    await conAsyncAwait();
  } catch (e) {
    console.error("Error:", e.message, "\n¿Está corriendo json-server? (npm run server)");
  }
});
