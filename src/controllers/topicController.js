// Importa el modelo que lee y modifica los datos persistidos.
const topicModel = require('../models/topicModel');

// Limpia texto comun quitando espacios al inicio y al final.
function cleanText(value) {
  // Convierte valores vacios o indefinidos en string seguro y los recorta.
  return String(value || '').trim();
}

// Limpia URLs con la misma idea que el texto simple.
function cleanUrl(value) {
  // Convierte la URL a string y elimina espacios accidentales.
  return String(value || '').trim();
}

// Centraliza la respuesta JSON que devuelve la lista actualizada.
function sendTopics(res, db) {
  // Envia al frontend solo el array de temas dentro de un objeto.
  res.json({ topics: db.topics });
}

// Valida que una request tenga los datos necesarios para un tema.
function validateTopic(req, res) {
  // Toma y limpia el titulo enviado por el cliente.
  const title = cleanText(req.body.title);
  // Toma y limpia la descripcion enviada por el cliente.
  const description = cleanText(req.body.description);

  // Rechaza la request si falta titulo o descripcion.
  if (!title || !description) {
    // Devuelve 400 porque el cliente envio datos incompletos.
    res.status(400).json({ error: 'El tema necesita titulo y descripcion.' });
    // Devuelve null para avisar al controlador que debe cortar la ejecucion.
    return null;
  }

  // Devuelve los datos limpios cuando la validacion sale bien.
  return { title, description };
}

// Valida que una request tenga los datos necesarios para un enlace.
function validateLink(req, res) {
  // Toma y limpia el titulo del enlace.
  const title = cleanText(req.body.title);
  // Toma y limpia la URL del enlace.
  const url = cleanUrl(req.body.url);

  // Rechaza la request si falta titulo o URL.
  if (!title || !url) {
    // Devuelve 400 porque el enlace esta incompleto.
    res.status(400).json({ error: 'El enlace necesita titulo y URL.' });
    // Devuelve null para que el controlador no continue.
    return null;
  }

  // Devuelve los datos limpios cuando el enlace es valido.
  return { title, url };
}

// Renderiza la pagina principal del proyecto.
async function renderHome(req, res, next) {
  // Usa try/catch para enviar errores inesperados al middleware de errores.
  try {
    // Pide al modelo todos los temas ya ordenados.
    const topics = await topicModel.getAll();
    // Renderiza index.ejs y le pasa el titulo y los temas iniciales.
    res.render('index', {
      // Define el texto del title del navegador.
      title: 'Learn It, Love It',
      // Entrega los temas para que EJS pinte la primera pantalla.
      topics
    });
  } catch (error) {
    // Delega errores inesperados al handler global.
    next(error);
  }
}

// Devuelve todos los temas como JSON.
async function listTopics(req, res, next) {
  // Protege la lectura de datos por si ocurre un error.
  try {
    // Obtiene los temas desde el modelo.
    const topics = await topicModel.getAll();
    // Responde con JSON para clientes o llamadas fetch.
    res.json({ topics });
  } catch (error) {
    // Delega el error al middleware final.
    next(error);
  }
}

// Crea un tema nuevo.
async function createTopic(req, res, next) {
  // Encierra la operacion asincrona para capturar errores.
  try {
    // Valida y limpia el cuerpo de la request.
    const data = validateTopic(req, res);

    // Corta si la validacion ya respondio con error.
    if (!data) {
      // Evita seguir hacia el modelo con datos invalidos.
      return;
    }

    // Crea el tema en el modelo y recibe la base actualizada.
    const db = await topicModel.createTopic(data);
    // Devuelve la lista actualizada al frontend.
    sendTopics(res, db);
  } catch (error) {
    // Envia errores inesperados al middleware de errores.
    next(error);
  }
}

// Actualiza un tema existente.
async function updateTopic(req, res, next) {
  // Captura errores de validacion, lectura o escritura.
  try {
    // Valida el nuevo titulo y descripcion.
    const data = validateTopic(req, res);

    // Corta si faltan datos obligatorios.
    if (!data) {
      // No continua porque ya se envio una respuesta 400.
      return;
    }

    // Pide al modelo actualizar el tema indicado en la URL.
    const db = await topicModel.updateTopic(req.params.topicId, data);

    // Si el modelo devuelve null, el tema no existe.
    if (!db) {
      // Devuelve 404 porque no se encontro el recurso.
      res.status(404).json({ error: 'Tema no encontrado.' });
      // Corta para no intentar enviar otra respuesta.
      return;
    }

    // Devuelve los temas actualizados.
    sendTopics(res, db);
  } catch (error) {
    // Delega errores inesperados.
    next(error);
  }
}

// Elimina un tema existente.
async function deleteTopic(req, res, next) {
  // Captura cualquier error del modelo.
  try {
    // Intenta borrar el tema cuyo id llega por params.
    const db = await topicModel.deleteTopic(req.params.topicId);

    // Si no hubo cambios, el tema no existia.
    if (!db) {
      // Responde 404 para indicar recurso inexistente.
      res.status(404).json({ error: 'Tema no encontrado.' });
      // Corta la ejecucion despues de responder.
      return;
    }

    // Devuelve la base actualizada sin el tema eliminado.
    sendTopics(res, db);
  } catch (error) {
    // Envia el error al handler global.
    next(error);
  }
}

// Suma un voto a un tema.
async function voteTopic(req, res, next) {
  // Usa try/catch por la operacion asincrona del modelo.
  try {
    // Pide al modelo incrementar los votos del tema.
    const db = await topicModel.voteTopic(req.params.topicId);

    // Si el modelo no encuentra el tema, devuelve null.
    if (!db) {
      // Responde 404 porque no hay tema con ese id.
      res.status(404).json({ error: 'Tema no encontrado.' });
      // Evita enviar una segunda respuesta.
      return;
    }

    // Devuelve la lista reordenada por votos.
    sendTopics(res, db);
  } catch (error) {
    // Delega cualquier fallo no previsto.
    next(error);
  }
}

// Crea un enlace dentro de un tema.
async function createLink(req, res, next) {
  // Captura errores de validacion y persistencia.
  try {
    // Valida el titulo y la URL del enlace.
    const data = validateLink(req, res);

    // Corta si el enlace no tiene datos validos.
    if (!data) {
      // La respuesta 400 ya fue enviada por validateLink.
      return;
    }

    // Pide al modelo agregar el enlace al tema indicado.
    const db = await topicModel.createLink(req.params.topicId, data);

    // Si el tema no existe, el modelo devuelve null.
    if (!db) {
      // Responde 404 porque no se encontro el tema padre.
      res.status(404).json({ error: 'Tema no encontrado.' });
      // Corta para no continuar.
      return;
    }

    // Envia la lista actualizada con el nuevo enlace.
    sendTopics(res, db);
  } catch (error) {
    // Delega errores inesperados al middleware.
    next(error);
  }
}

// Actualiza un enlace existente.
async function updateLink(req, res, next) {
  // Envuelve la operacion para manejar fallos.
  try {
    // Valida el nuevo titulo y la nueva URL.
    const data = validateLink(req, res);

    // Detiene si faltan campos requeridos.
    if (!data) {
      // Ya existe una respuesta 400 enviada.
      return;
    }

    // Pide al modelo actualizar el enlace dentro del tema.
    const db = await topicModel.updateLink(req.params.topicId, req.params.linkId, data);

    // Si falta el tema o el enlace, el modelo devuelve null.
    if (!db) {
      // Responde 404 porque alguno de los recursos no existe.
      res.status(404).json({ error: 'Tema o enlace no encontrado.' });
      // Evita seguir despues de responder.
      return;
    }

    // Envia al frontend la lista actualizada.
    sendTopics(res, db);
  } catch (error) {
    // Delega errores al middleware final.
    next(error);
  }
}

// Elimina un enlace de un tema.
async function deleteLink(req, res, next) {
  // Captura errores de lectura o escritura.
  try {
    // Pide al modelo borrar el enlace indicado.
    const db = await topicModel.deleteLink(req.params.topicId, req.params.linkId);

    // Si no encuentra tema o enlace, no hay base actualizada.
    if (!db) {
      // Responde 404 por recurso inexistente.
      res.status(404).json({ error: 'Tema o enlace no encontrado.' });
      // Corta la ejecucion.
      return;
    }

    // Devuelve los temas actualizados sin ese enlace.
    sendTopics(res, db);
  } catch (error) {
    // Manda errores inesperados al handler global.
    next(error);
  }
}

// Suma un voto a un enlace.
async function voteLink(req, res, next) {
  // Protege la operacion asincrona.
  try {
    // Pide al modelo incrementar el voto del enlace indicado.
    const db = await topicModel.voteLink(req.params.topicId, req.params.linkId);

    // Si el tema o enlace no existe, el modelo devuelve null.
    if (!db) {
      // Responde 404 para avisar que no se encontro el recurso.
      res.status(404).json({ error: 'Tema o enlace no encontrado.' });
      // Corta para no enviar otra respuesta.
      return;
    }

    // Envia la lista actualizada y reordenada.
    sendTopics(res, db);
  } catch (error) {
    // Delega errores inesperados.
    next(error);
  }
}

// Middleware final para errores no controlados.
function handleError(error, req, res, next) {
  // Muestra el error en consola para poder depurarlo.
  console.error(error);
  // Devuelve un mensaje generico para no exponer detalles internos.
  res.status(500).json({ error: 'Ocurrio un error en el servidor.' });
}

// Exporta cada funcion para que las rutas puedan usarla.
module.exports = {
  // Controlador de la pagina principal.
  renderHome,
  // Controlador para listar temas por JSON.
  listTopics,
  // Controlador para crear temas.
  createTopic,
  // Controlador para actualizar temas.
  updateTopic,
  // Controlador para eliminar temas.
  deleteTopic,
  // Controlador para votar temas.
  voteTopic,
  // Controlador para crear enlaces.
  createLink,
  // Controlador para actualizar enlaces.
  updateLink,
  // Controlador para eliminar enlaces.
  deleteLink,
  // Controlador para votar enlaces.
  voteLink,
  // Middleware de errores.
  handleError
};
