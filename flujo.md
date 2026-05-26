# Flujo de la app web

## 1. Inicio de la aplicacion

1. El usuario ejecuta el servidor con:

```bash
npm start
```

o:

```bash
npm run dev
```

2. `app.js` crea el servidor con Express.
3. Express configura:
   - EJS como motor de vistas.
   - La carpeta `views` para las plantillas.
   - La carpeta `public` para archivos estaticos.
   - Lectura de formularios y JSON.
4. El servidor queda disponible en:

```text
http://localhost:3000
```

## 2. Carga de la pagina principal

1. El usuario entra a `http://localhost:3000`.
2. La ruta `GET /` se ejecuta desde `src/routes/topicRoutes.js`.
3. Esa ruta llama a `renderHome` en `src/controllers/topicController.js`.
4. El controlador pide los temas al modelo con `topicModel.getAll()`.
5. El modelo lee `data/db.json`.
6. Los temas y enlaces se ordenan por votos, de mayor a menor.
7. El controlador renderiza `views/index.ejs`.
8. La vista muestra:
   - El titulo de la aplicacion.
   - El formulario para crear temas.
   - La lista inicial de temas.
9. EJS tambien deja los temas iniciales en:

```js
window.initialTopics
```

10. El navegador carga `public/js/app.js`.
11. El JavaScript toma esos temas iniciales y vuelve a renderizar la lista con controles completos.

## 3. Flujo para crear un tema

1. El usuario completa el formulario "Nuevo tema".
2. El navegador evita la recarga normal del formulario.
3. `public/js/app.js` convierte los datos a JSON.
4. El frontend envia:

```http
POST /topics
```

5. El controlador valida que existan:
   - `title`
   - `description`
6. Si falta algun dato, responde error `400`.
7. Si los datos son validos, el modelo crea un tema con:
   - `id` unico.
   - `title`.
   - `description`.
   - `votes` en `0`.
   - `links` como array vacio.
8. El modelo guarda los cambios en `data/db.json`.
9. El backend responde la lista completa actualizada.
10. El frontend reemplaza su estado local y redibuja la pantalla.

## 4. Flujo para votar un tema

1. El usuario presiona el boton de voto de un tema.
2. El frontend obtiene el `topicId` desde el atributo `data-topic-id`.
3. El frontend envia:

```http
POST /topics/:topicId/vote
```

4. El controlador pide al modelo sumar un voto.
5. El modelo busca el tema en `data/db.json`.
6. Si no existe, el backend responde `404`.
7. Si existe:
   - Incrementa `votes` en `1`.
   - Guarda el archivo JSON.
   - Reordena los temas por votos.
8. El backend devuelve la lista actualizada.
9. El frontend renderiza otra vez la lista.

## 5. Flujo para editar un tema

1. El usuario presiona "Editar tema".
2. El frontend muestra el formulario oculto de edicion.
3. El usuario cambia titulo o descripcion y presiona "Guardar tema".
4. El frontend envia:

```http
PUT /topics/:topicId
```

5. El controlador valida `title` y `description`.
6. Si faltan datos, responde `400`.
7. El modelo busca el tema.
8. Si no existe, responde `404`.
9. Si existe:
   - Actualiza titulo y descripcion.
   - Guarda `data/db.json`.
   - Devuelve la lista actualizada.
10. El frontend redibuja la interfaz.

## 6. Flujo para eliminar un tema

1. El usuario presiona "Eliminar tema".
2. El frontend envia:

```http
DELETE /topics/:topicId
```

3. El modelo elimina el tema completo.
4. Al eliminar el tema, tambien desaparecen sus enlaces.
5. Si el tema no existe, responde `404`.
6. Si se elimina correctamente, el backend devuelve la lista actualizada.
7. El frontend redibuja la lista sin ese tema.

## 7. Flujo para crear un enlace

1. Dentro de un tema, el usuario completa el formulario de enlace.
2. El formulario pide:
   - Titulo del enlace.
   - URL.
3. El frontend envia:

```http
POST /topics/:topicId/links
```

4. El controlador valida `title` y `url`.
5. Si falta algun dato, responde `400`.
6. El modelo busca el tema padre.
7. Si el tema no existe, responde `404`.
8. Si existe:
   - Crea un enlace con `id` unico.
   - Guarda `title`, `url` y `votes: 0`.
   - Lo agrega al array `links` del tema.
   - Guarda `data/db.json`.
9. El backend devuelve la lista actualizada.
10. El frontend redibuja el tema con el nuevo enlace.

## 8. Flujo para votar un enlace

1. El usuario presiona el boton de voto de un enlace.
2. El frontend obtiene:
   - `topicId`
   - `linkId`
3. El frontend envia:

```http
POST /topics/:topicId/links/:linkId/vote
```

4. El modelo busca el tema y luego el enlace.
5. Si falta alguno, responde `404`.
6. Si existen:
   - Incrementa los votos del enlace.
   - Guarda el JSON.
   - Ordena los enlaces de ese tema por votos.
7. El backend devuelve la lista actualizada.
8. El frontend redibuja la interfaz.

## 9. Flujo para editar un enlace

1. El usuario presiona "Editar" en un enlace.
2. El frontend muestra el formulario oculto del enlace.
3. El usuario modifica titulo o URL.
4. El frontend envia:

```http
PUT /topics/:topicId/links/:linkId
```

5. El controlador valida `title` y `url`.
6. El modelo busca el tema y el enlace.
7. Si alguno no existe, responde `404`.
8. Si existen:
   - Actualiza titulo y URL.
   - Guarda `data/db.json`.
   - Devuelve la lista actualizada.
9. El frontend vuelve a renderizar.

## 10. Flujo para eliminar un enlace

1. El usuario presiona "Eliminar" en un enlace.
2. El frontend envia:

```http
DELETE /topics/:topicId/links/:linkId
```

3. El modelo busca el tema.
4. Luego filtra el enlace indicado.
5. Si el tema o enlace no existe, responde `404`.
6. Si se elimina correctamente:
   - Guarda `data/db.json`.
   - Devuelve la lista actualizada.
7. El frontend redibuja la lista sin ese enlace.

## 11. Flujo de datos general

```text
Usuario
  |
  v
Navegador / Vista EJS
  |
  v
public/js/app.js
  |
  v
Rutas Express
  |
  v
Controlador
  |
  v
Modelo
  |
  v
data/db.json
```

Despues de cada accion que modifica datos, el flujo vuelve asi:

```text
data/db.json
  |
  v
Modelo ordena los datos
  |
  v
Controlador responde JSON
  |
  v
Frontend actualiza estado local
  |
  v
Frontend redibuja la pantalla
```

## 12. Manejo de errores

La app maneja estos casos principales:

- Si falta titulo o descripcion en un tema, responde `400`.
- Si falta titulo o URL en un enlace, responde `400`.
- Si no existe un tema, responde `404`.
- Si no existe un enlace dentro de un tema, responde `404`.
- Si ocurre un error inesperado, responde `500`.
- Si el usuario entra a una ruta que no existe, se renderiza `views/not-found.ejs`.

## 13. Resumen del flujo principal

La aplicacion permite administrar temas de aprendizaje y enlaces utiles. El usuario crea, edita, elimina y vota desde una sola pagina. Cada accion se envia al servidor usando `fetch`, el servidor modifica `data/db.json` y responde con la lista completa actualizada. Luego el frontend reemplaza la informacion en pantalla sin recargar la pagina.
