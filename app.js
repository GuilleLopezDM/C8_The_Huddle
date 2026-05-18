// Importa Express para crear el servidor web.
const express = require('express');
// Importa path para construir rutas compatibles con Windows, macOS y Linux.
const path = require('path');
// Importa las rutas principales de temas y enlaces.
const topicRoutes = require('./src/routes/topicRoutes');

// Crea la aplicacion de Express.
const app = express();
// Define el puerto usando una variable de entorno o 3000 como valor por defecto.
const PORT = process.env.PORT || 3000;

// Configura EJS como motor de plantillas.
app.set('view engine', 'ejs');
// Le dice a Express donde estan guardadas las vistas.
app.set('views', path.join(__dirname, 'views'));

// Permite leer datos enviados desde formularios HTML tradicionales.
app.use(express.urlencoded({ extended: true }));
// Permite leer cuerpos de request enviados como JSON.
app.use(express.json());
// Sirve archivos estaticos desde la carpeta public.
app.use(express.static(path.join(__dirname, 'public')));

// Conecta todas las rutas del proyecto desde la raiz.
app.use('/', topicRoutes);

// Maneja cualquier ruta que no haya coincidido con las rutas anteriores.
app.use((req, res) => {
  // Responde con estado 404 y renderiza la pagina de no encontrado.
  res.status(404).render('not-found', { title: 'Pagina no encontrada' });
});

// Inicia el servidor y lo deja escuchando en el puerto configurado.
app.listen(PORT, () => {
  // Muestra en consola la URL local donde queda disponible la aplicacion.
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
