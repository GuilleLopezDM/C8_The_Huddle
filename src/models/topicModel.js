// Importa fs/promises para leer y escribir archivos con async/await.
const fs = require('fs/promises');
// Importa path para armar la ruta del archivo JSON de forma segura.
const path = require('path');
// Importa crypto para generar ids unicos.
const crypto = require('crypto');

// Guarda la ruta absoluta al archivo que funciona como base de datos.
const dbPath = path.join(__dirname, '../../data/db.json');

// Lee la base de datos desde el archivo JSON.
async function readDb() {
  // Lee el contenido del archivo como texto UTF-8.
  const content = await fs.readFile(dbPath, 'utf8');
  // Convierte el JSON a objeto y elimina un posible BOM al inicio.
  const db = JSON.parse(content.replace(/^\uFEFF/, ''));
  // Devuelve siempre una estructura con topics ordenados.
  return {
    // Usa un array vacio si el archivo no trae topics.
    topics: sortTopics(db.topics || [])
  };
}

// Escribe la base de datos en el archivo JSON.
async function writeDb(db) {
  // Ordena los datos antes de guardarlos.
  const sortedDb = {
    // Mantiene los temas y enlaces ordenados por votos.
    topics: sortTopics(db.topics || [])
  };

  // Guarda el JSON con indentacion de 2 espacios para que sea legible.
  await fs.writeFile(dbPath, JSON.stringify(sortedDb, null, 2));
  // Devuelve la misma base ordenada para responder al frontend.
  return sortedDb;
}

// Ordena temas y enlaces de mayor a menor cantidad de votos.
function sortTopics(topics) {
  // Devuelve un nuevo array para no mutar directamente el original.
  return topics
    // Copia cada tema y ordena sus enlaces internos.
    .map((topic) => ({
      // Copia todas las propiedades del tema.
      ...topic,
      // Ordena los enlaces del tema por votos descendentes.
      links: [...(topic.links || [])].sort((a, b) => b.votes - a.votes)
    }))
    // Ordena los temas por votos descendentes.
    .sort((a, b) => b.votes - a.votes);
}

// Crea un identificador unico para temas y enlaces.
function createId() {
  // Usa randomUUID para evitar ids repetidos.
  return crypto.randomUUID();
}

// Devuelve todos los temas.
async function getAll() {
  // Lee la base desde el archivo.
  const db = await readDb();
  // Devuelve solo el array de temas.
  return db.topics;
}

// Crea un tema nuevo.
async function createTopic({ title, description }) {
  // Lee la base actual.
  const db = await readDb();

  // Agrega el nuevo tema al array.
  db.topics.push({
    // Genera un id unico para el tema.
    id: createId(),
    // Guarda el titulo recibido.
    title,
    // Guarda la descripcion recibida.
    description,
    // Inicia los votos en cero.
    votes: 0,
    // Inicia la lista de enlaces vacia.
    links: []
  });

  // Guarda y devuelve la base actualizada.
  return writeDb(db);
}

// Actualiza titulo y descripcion de un tema.
async function updateTopic(id, { title, description }) {
  // Lee la base actual.
  const db = await readDb();
  // Busca el tema por su id.
  const topic = db.topics.find((item) => item.id === id);

  // Si no existe, avisa al controlador con null.
  if (!topic) {
    // Null permite responder 404 desde el controlador.
    return null;
  }

  // Reemplaza el titulo del tema.
  topic.title = title;
  // Reemplaza la descripcion del tema.
  topic.description = description;

  // Guarda y devuelve la base actualizada.
  return writeDb(db);
}

// Elimina un tema por id.
async function deleteTopic(id) {
  // Lee la base actual.
  const db = await readDb();
  // Guarda cuandos temas habia antes de filtrar.
  const originalLength = db.topics.length;
  // Deja solo los temas cuyo id no coincide con el recibido.
  db.topics = db.topics.filter((topic) => topic.id !== id);

  // Si la cantidad no cambio, no se elimino nada.
  if (db.topics.length === originalLength) {
    // Devuelve null para que el controlador responda 404.
    return null;
  }

  // Guarda y devuelve la base sin el tema eliminado.
  return writeDb(db);
}

// Suma un voto a un tema.
async function voteTopic(id) {
  // Lee la base actual.
  const db = await readDb();
  // Busca el tema que coincide con el id.
  const topic = db.topics.find((item) => item.id === id);

  // Si el tema no existe, no hay nada que votar.
  if (!topic) {
    // Devuelve null para responder 404.
    return null;
  }

  // Incrementa los votos del tema en uno.
  topic.votes += 1;
  // Guarda y devuelve la lista reordenada.
  return writeDb(db);
}

// Crea un enlace dentro de un tema.
async function createLink(topicId, { title, url }) {
  // Lee la base actual.
  const db = await readDb();
  // Busca el tema padre donde se agregara el enlace.
  const topic = db.topics.find((item) => item.id === topicId);

  // Si no existe el tema, no puede crearse el enlace.
  if (!topic) {
    // Devuelve null para que el controlador responda 404.
    return null;
  }

  // Agrega el nuevo enlace al array links del tema.
  topic.links.push({
    // Genera un id unico para el enlace.
    id: createId(),
    // Guarda el titulo recibido.
    title,
    // Guarda la URL recibida.
    url,
    // Inicia el contador de votos en cero.
    votes: 0
  });

  // Guarda y devuelve la base actualizada.
  return writeDb(db);
}

// Actualiza un enlace existente.
async function updateLink(topicId, linkId, { title, url }) {
  // Lee la base actual.
  const db = await readDb();
  // Busca el tema padre.
  const topic = db.topics.find((item) => item.id === topicId);

  // Si no existe el tema, no puede existir el enlace dentro.
  if (!topic) {
    // Devuelve null para indicar recurso no encontrado.
    return null;
  }

  // Busca el enlace dentro del tema.
  const link = topic.links.find((item) => item.id === linkId);

  // Si no existe el enlace, avisa con null.
  if (!link) {
    // El controlador usara esto para responder 404.
    return null;
  }

  // Reemplaza el titulo del enlace.
  link.title = title;
  // Reemplaza la URL del enlace.
  link.url = url;

  // Guarda y devuelve la base actualizada.
  return writeDb(db);
}

// Elimina un enlace dentro de un tema.
async function deleteLink(topicId, linkId) {
  // Lee la base actual.
  const db = await readDb();
  // Busca el tema padre.
  const topic = db.topics.find((item) => item.id === topicId);

  // Si el tema no existe, no hay enlace para borrar.
  if (!topic) {
    // Devuelve null para responder 404.
    return null;
  }

  // Guarda cuandos enlaces habia antes de filtrar.
  const originalLength = topic.links.length;
  // Deja solo los enlaces cuyo id no coincide con el recibido.
  topic.links = topic.links.filter((link) => link.id !== linkId);

  // Si la cantidad no cambio, no se encontro ese enlace.
  if (topic.links.length === originalLength) {
    // Devuelve null para indicar que no se borro nada.
    return null;
  }

  // Guarda y devuelve la base actualizada.
  return writeDb(db);
}

// Suma un voto a un enlace.
async function voteLink(topicId, linkId) {
  // Lee la base actual.
  const db = await readDb();
  // Busca el tema padre.
  const topic = db.topics.find((item) => item.id === topicId);

  // Si no existe el tema, no se puede votar el enlace.
  if (!topic) {
    // Devuelve null para que el controlador responda 404.
    return null;
  }

  // Busca el enlace dentro del tema.
  const link = topic.links.find((item) => item.id === linkId);

  // Si no existe el enlace, no hay voto que aplicar.
  if (!link) {
    // Devuelve null para indicar recurso no encontrado.
    return null;
  }

  // Incrementa los votos del enlace en uno.
  link.votes += 1;
  // Guarda y devuelve la base reordenada.
  return writeDb(db);
}

// Exporta las funciones del modelo para que las use el controlador.
module.exports = {
  // Lectura de temas.
  getAll,
  // Creacion de temas.
  createTopic,
  // Actualizacion de temas.
  updateTopic,
  // Eliminacion de temas.
  deleteTopic,
  // Votacion de temas.
  voteTopic,
  // Creacion de enlaces.
  createLink,
  // Actualizacion de enlaces.
  updateLink,
  // Eliminacion de enlaces.
  deleteLink,
  // Votacion de enlaces.
  voteLink
};
