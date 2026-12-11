// =====================================================================
//  SIMULACIÓN SIN SERVIDOR: el mismo ejercicio, pero los datos están
//  en memoria y la "espera de la red" la fingimos con setTimeout.
//
//  setTimeout(funcion, ms) ejecuta "funcion" después de "ms" milisegundos
//  SIN bloquear el programa, igual que una petición real a una API.
// =====================================================================

// "Base de datos" en memoria (la misma información que db.json)
const BD = {
  usuarios: [
    { id: "1", nombre: "Ana Gómez", email: "ana@correo.com" },
    { id: "2", nombre: "Luis Pérez", email: "luis@correo.com" },
    { id: "3", nombre: "Marta Ruiz", email: "marta@correo.com" },
  ],
  posts: [
    { id: "1", usuarioId: "1", titulo: "Aprendiendo callbacks" },
    { id: "2", usuarioId: "1", titulo: "Las promesas son geniales" },
    { id: "3", usuarioId: "2", titulo: "async/await al rescate" },
    { id: "4", usuarioId: "3", titulo: "JSON Server en 1 minuto" },
  ],
  comentarios: [
    { id: "1", postId: "1", texto: "¡Muy claro!" },
    { id: "2", postId: "1", texto: "Cuidado con el callback hell" },
    { id: "3", postId: "3", texto: "Prefiero async/await" },
  ],
};

const RETARDO_SIMULADO = 700; // "la red" tarda 0,7 s

// ---------------------------------------------------------------------
// 1) CALLBACK simulado: setTimeout + callback(err, datos)
// ---------------------------------------------------------------------
function buscarUsuarioCallback(id, callback) {
  setTimeout(() => {
    const usuario = BD.usuarios.find((u) => u.id === id);
    if (usuario) callback(null, usuario); // éxito
    else callback(new Error(`Usuario ${id} no encontrado (simulado)`)); // error
  }, RETARDO_SIMULADO);
}
function buscarPostsCallback(usuarioId, callback) {
  setTimeout(() => {
    callback(null, BD.posts.filter((p) => p.usuarioId === usuarioId));
  }, RETARDO_SIMULADO);
}
function buscarComentariosCallback(postId, callback) {
  setTimeout(() => {
    callback(null, BD.comentarios.filter((c) => c.postId === postId));
  }, RETARDO_SIMULADO);
}

function simDemoCallback(usuarioId, P) {
  log(P, `Buscando usuario ${usuarioId} (en memoria)...`);
  buscarUsuarioCallback(usuarioId, (err, usuario) => {
    if (err) return log(P, err.message, "error");
    log(P, `Usuario: ${usuario.nombre}`, "ok");

    buscarPostsCallback(usuario.id, (err, posts) => {
      if (err) return log(P, err.message, "error");
      log(P, `Posts: ${posts.map((p) => p.titulo).join(" | ")}`, "ok");

      buscarComentariosCallback(posts[0].id, (err, comentarios) => {
        if (err) return log(P, err.message, "error");
        log(P, `Comentarios: ${comentarios.length}`, "ok");
        comentarios.forEach((c) => log(P, `  → ${c.texto}`));
        log(P, "Fin (simulado con setTimeout)", "fin");
      });
    });
  });
  log(P, "Esta línea se imprime antes de la respuesta (no bloqueante)", "aviso");
}

// ---------------------------------------------------------------------
// 2) PROMESA simulada: new Promise + setTimeout + resolve/reject
// ---------------------------------------------------------------------
function buscarUsuarioPromesa(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuario = BD.usuarios.find((u) => u.id === id);
      if (usuario) resolve(usuario);
      else reject(new Error(`Usuario ${id} no encontrado (simulado)`));
    }, RETARDO_SIMULADO);
  });
}
function buscarPostsPromesa(usuarioId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(BD.posts.filter((p) => p.usuarioId === usuarioId)), RETARDO_SIMULADO);
  });
}
function buscarComentariosPromesa(postId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(BD.comentarios.filter((c) => c.postId === postId)), RETARDO_SIMULADO);
  });
}

function simDemoPromesa(usuarioId, P) {
  log(P, `Buscando usuario ${usuarioId} (en memoria)...`);
  buscarUsuarioPromesa(usuarioId)
    .then((usuario) => {
      log(P, `Usuario: ${usuario.nombre}`, "ok");
      return buscarPostsPromesa(usuario.id);
    })
    .then((posts) => {
      log(P, `Posts: ${posts.map((p) => p.titulo).join(" | ")}`, "ok");
      return buscarComentariosPromesa(posts[0].id);
    })
    .then((comentarios) => {
      log(P, `Comentarios: ${comentarios.length}`, "ok");
      comentarios.forEach((c) => log(P, `  → ${c.texto}`));
    })
    .catch((err) => log(P, err.message, "error"))
    .finally(() => log(P, "Fin (simulado con setTimeout)", "fin"));
  log(P, "Esta línea se imprime antes de la respuesta (no bloqueante)", "aviso");
}

// ---------------------------------------------------------------------
// 3) ASYNC/AWAIT simulado
//    setTimeout NO devuelve una promesa, así que no se puede hacer
//    "await setTimeout(...)". Lo envolvemos en una función "dormir".
// ---------------------------------------------------------------------
const dormir = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function buscarUsuarioAsync(id) {
  await dormir(RETARDO_SIMULADO); // "esperamos a la red"
  const usuario = BD.usuarios.find((u) => u.id === id);
  if (!usuario) throw new Error(`Usuario ${id} no encontrado (simulado)`); // = reject
  return usuario; // = resolve
}
async function buscarPostsAsync(usuarioId) {
  await dormir(RETARDO_SIMULADO);
  return BD.posts.filter((p) => p.usuarioId === usuarioId);
}
async function buscarComentariosAsync(postId) {
  await dormir(RETARDO_SIMULADO);
  return BD.comentarios.filter((c) => c.postId === postId);
}

async function simDemoAsync(usuarioId, P) {
  log(P, `Buscando usuario ${usuarioId} (en memoria)...`);
  try {
    const usuario = await buscarUsuarioAsync(usuarioId);
    log(P, `Usuario: ${usuario.nombre}`, "ok");

    const posts = await buscarPostsAsync(usuario.id);
    log(P, `Posts: ${posts.map((p) => p.titulo).join(" | ")}`, "ok");

    const comentarios = await buscarComentariosAsync(posts[0].id);
    log(P, `Comentarios: ${comentarios.length}`, "ok");
    comentarios.forEach((c) => log(P, `  → ${c.texto}`));
  } catch (err) {
    log(P, err.message, "error");
  } finally {
    log(P, "Fin (simulado con setTimeout)", "fin");
  }
}

// ---------------------------------------------------------------------
// Botones: mostrar/ocultar comparación y ejecutar real / simulado / ambos
// ---------------------------------------------------------------------
const DEMOS = {
  callback: { real: demoCallback, sim: simDemoCallback },
  promesa: { real: demoPromesa, sim: simDemoPromesa },
  async: { real: demoAsyncAwait, sim: simDemoAsync },
};

document.querySelectorAll("[data-toggle]").forEach((btn) => {
  btn.onclick = () => {
    const caja = document.getElementById(btn.dataset.toggle);
    caja.hidden = !caja.hidden;
    btn.textContent = caja.hidden ? btn.dataset.mostrar : btn.dataset.ocultar;
  };
});

document.querySelectorAll("[data-run]").forEach((btn) => {
  btn.onclick = () => {
    const tema = btn.dataset.run; // callback | promesa | async
    const modo = btn.dataset.modo; // real | sim | ambos
    const id = usuarioSeleccionado();
    const panelReal = `cmp-${tema}-real`;
    const panelSim = `cmp-${tema}-sim`;
    if (modo === "real" || modo === "ambos") {
      limpiar(panelReal);
      DEMOS[tema].real(id, panelReal);
    }
    if (modo === "sim" || modo === "ambos") {
      limpiar(panelSim);
      DEMOS[tema].sim(id, panelSim);
    }
  };
});

// Ejemplo básico de setTimeout (sección "Antes de empezar")
document.getElementById("btn-settimeout").onclick = () => {
  const P = "panel-settimeout";
  limpiar(P);
  log(P, "1. Pido la comida");
  setTimeout(() => log(P, "3. ¡Comida lista! (pasaron 2 segundos)", "ok"), 2000);
  log(P, "2. Me siento a esperar", "aviso");
};

// Botones "Limpiar": vacían uno o varios paneles de resultado
document.querySelectorAll("[data-limpiar]").forEach((btn) => {
  btn.onclick = () => {
    if (btn.dataset.limpiar === "todo") {
      document.querySelectorAll(".panel").forEach((p) => (p.innerHTML = ""));
    } else {
      btn.dataset.limpiar.split(",").forEach(limpiar);
    }
  };
});
