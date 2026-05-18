// Importa Express para usar su sistema de rutas.
const express = require('express');
// Importa el controlador que contiene la logica de cada endpoint.
const topicController = require('../controllers/topicController');

// Crea un router separado para mantener app.js mas limpio.
const router = express.Router();

// Renderiza la pagina principal con los temas iniciales.
router.get('/', topicController.renderHome);
// Devuelve todos los temas en formato JSON.
router.get('/api/topics', topicController.listTopics);

// Crea un tema nuevo.
router.post('/topics', topicController.createTopic);
// Actualiza titulo y descripcion de un tema existente.
router.put('/topics/:topicId', topicController.updateTopic);
// Elimina un tema completo.
router.delete('/topics/:topicId', topicController.deleteTopic);
// Suma un voto a un tema.
router.post('/topics/:topicId/vote', topicController.voteTopic);

// Crea un enlace dentro de un tema.
router.post('/topics/:topicId/links', topicController.createLink);
// Actualiza titulo y URL de un enlace.
router.put('/topics/:topicId/links/:linkId', topicController.updateLink);
// Elimina un enlace especifico dentro de un tema.
router.delete('/topics/:topicId/links/:linkId', topicController.deleteLink);
// Suma un voto a un enlace especifico.
router.post('/topics/:topicId/links/:linkId/vote', topicController.voteLink);

// Usa el middleware de errores del controlador para fallos no controlados.
router.use(topicController.handleError);

// Exporta el router para conectarlo desde app.js.
module.exports = router;
