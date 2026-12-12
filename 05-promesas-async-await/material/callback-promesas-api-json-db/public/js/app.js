// =====================================================================
//  Demo: Callback  vs  Promesa  vs  async/await  contra json-server
//  Objetivo en los 3 casos (mismo flujo, 3 estilos):
//    1) Traer el usuario 1
//    2) Traer los posts de ese usuario
//    3) Traer los comentarios del primer post
// =====================================================================

const API = "http://localhost:3000";

// Pequeña utilidad: escribe en el panel de la página y en la consola del navegador
function log(panelId, mensaje, tipo = "info") {
  const panel = document.getElementById(panelId);
  const linea = document.createElement("div");
  linea.className = `linea ${tipo}`;
  linea.textContent = `[${new Date().toLocaleTimeString()}] ${mensaje}`;
  panel.appendChild(linea);
  console.log(`[${panelId}] ${mensaje}`); // también en la consola (F12)
}

// Retardo artificial para que se "vea" la asincronía
const RETARDO_MS = 700;

// ---------------------------------------------------------------------
// 1) CALLBACKS
//    Usamos XMLHttpRequest (API antigua basada en eventos).
//    Convención Node: callback(error, datos)
// ---------------------------------------------------------------------
function getConCallback(url, callback) {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API + url);
  xhr.onload = () => {
    setTimeout(() => {
      if (xhr.status >= 200 && xhr.status < 300) {
        callback(null, JSON.parse(xhr.responseText)); // éxito
      } else {
        callback(new Error(`HTTP ${xhr.status} en ${url}`)); // error
      }
    }, RETARDO_MS);
  };
  xhr.onerror = () => callback(new Error("No se pudo conectar con json-server"));
  xhr.send();
}

function demoCallback(usuarioId = "1", P = "panel-callback") {
  log(P, `Pidiendo usuario ${usuarioId}...`);

  // Cada paso depende del anterior -> anidamiento = "callback hell"
  getConCallback(`/usuarios/${usuarioId}`, (err, usuario) => {
    if (err) return log(P, err.message, "error");
    log(P, `Usuario: ${usuario.nombre}`, "ok");

    getConCallback(`/posts?usuarioId=${usuario.id}`, (err, posts) => {
      if (err) return log(P, err.message, "error");
      log(P, `Posts: ${posts.map((p) => p.titulo).join(" | ")}`, "ok");

      getConCallback(`/comentarios?postId=${posts[0].id}`, (err, comentarios) => {
        if (err) return log(P, err.message, "error");
        log(P, `Comentarios: ${comentarios.length}`, "ok");
        comentarios.forEach((c) => log(P, `  → ${c.texto}`));
        log(P, "Fin (fíjate en la pirámide de llaves en el código)", "fin");
      });
    });
  });

  // Esto se ejecuta ANTES que los callbacks: el código no se bloquea
  log(P, "Esta línea se imprime antes de la respuesta (no bloqueante)", "aviso");
}

// ---------------------------------------------------------------------
// 2) PROMESAS
//    a) Convertimos el callback en Promesa con new Promise(resolve, reject)
//    b) Encadenamos con .then() / .catch() / .finally()
// ---------------------------------------------------------------------
function getConPromesa(url) {
  return new Promise((resolve, reject) => {
    getConCallback(url, (err, datos) => {
      if (err) reject(err); // estado: rejected
      else resolve(datos); // estado: fulfilled
    });
  });
}

function demoPromesa(usuarioId = "1", P = "panel-promesa") {
  log(P, `Pidiendo usuario ${usuarioId}...`);

  // Cadena plana: cada .then devuelve una nueva promesa
  getConPromesa(`/usuarios/${usuarioId}`)
    .then((usuario) => {
      log(P, `Usuario: ${usuario.nombre}`, "ok");
      return getConPromesa(`/posts?usuarioId=${usuario.id}`);
    })
    .then((posts) => {
      log(P, `Posts: ${posts.map((p) => p.titulo).join(" | ")}`, "ok");
      return getConPromesa(`/comentarios?postId=${posts[0].id}`);
    })
    .then((comentarios) => {
      log(P, `Comentarios: ${comentarios.length}`, "ok");
      comentarios.forEach((c) => log(P, `  → ${c.texto}`));
    })
    .catch((err) => log(P, err.message, "error")) // UN solo manejo de errores
    .finally(() => log(P, "Fin (cadena plana con .then)", "fin"));

  log(P, "Esta línea se imprime antes de la respuesta (no bloqueante)", "aviso");
}

// ---------------------------------------------------------------------
// 3) ASYNC / AWAIT
//    fetch() ya devuelve una Promesa. async/await es "azúcar sintáctico"
//    sobre promesas: el código se lee como si fuera síncrono.
// ---------------------------------------------------------------------
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function getConFetch(url) {
  const respuesta = await fetch(API + url); // espera la respuesta HTTP
  await esperar(RETARDO_MS);
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status} en ${url}`);
  return respuesta.json(); // async siempre devuelve una Promesa
}

async function demoAsyncAwait(usuarioId = "1", P = "panel-async") {
  log(P, `Pidiendo usuario ${usuarioId}...`);
  try {
    const usuario = await getConFetch(`/usuarios/${usuarioId}`);
    log(P, `Usuario: ${usuario.nombre}`, "ok");

    const posts = await getConFetch(`/posts?usuarioId=${usuario.id}`);
    log(P, `Posts: ${posts.map((p) => p.titulo).join(" | ")}`, "ok");

    const comentarios = await getConFetch(`/comentarios?postId=${posts[0].id}`);
    log(P, `Comentarios: ${comentarios.length}`, "ok");
    comentarios.forEach((c) => log(P, `  → ${c.texto}`));
  } catch (err) {
    log(P, err.message, "error"); // try/catch normal
  } finally {
    log(P, "Fin (código lineal con await)", "fin");
  }
  //log(P, "Esta línea se imprime antes de la respuesta (no bloqueante)", "aviso");
}




// Bonus: peticiones en PARALELO con Promise.all + await
async function demoParalelo() {
  const P = "panel-async";
  log(P, "Paralelo: usuarios, posts y comentarios a la vez...");
  console.time("paralelo");
  const [usuarios, posts, comentarios] = await Promise.all([
    getConFetch("/usuarios"),
    getConFetch("/posts"),
    getConFetch("/comentarios"),
  ]);
  console.timeEnd("paralelo");
  log(P, `Total → ${usuarios.length} usuarios, ${posts.length} posts, ${comentarios.length} comentarios`, "ok");
  log(P, "Fin (las 3 peticiones tardaron como UNA sola)", "fin");
}

// ---------------------------------------------------------------------
// Conexión con los botones
// ---------------------------------------------------------------------
const usuarioSeleccionado = () => document.getElementById("usuario").value;
const limpiar = (id) => (document.getElementById(id).innerHTML = "");

document.getElementById("btn-callback").onclick = () => {
  limpiar("panel-callback");
  demoCallback(usuarioSeleccionado());
};
document.getElementById("btn-promesa").onclick = () => {
  limpiar("panel-promesa");
  demoPromesa(usuarioSeleccionado());
};
document.getElementById("btn-async").onclick = () => {
  limpiar("panel-async");
  demoAsyncAwait(usuarioSeleccionado());
};
document.getElementById("btn-paralelo").onclick = () => {
  limpiar("panel-async");
  demoParalelo().catch((e) => log("panel-async", e.message, "error"));
};
document.getElementById("btn-todos").onclick = () => {
  ["panel-callback", "panel-promesa", "panel-async"].forEach(limpiar);
  const id = usuarioSeleccionado();
  demoCallback(id);
  demoPromesa(id);
  demoAsyncAwait(id);
};
