# The Huddle - Challenge 8

Aplicacion web simple hecha con Node.js, Express, EJS y JavaScript puro.

Permite administrar temas de aprendizaje y enlaces utiles dentro de cada tema. Los usuarios pueden crear, ver, editar, eliminar y votar temas y enlaces. El contenido se guarda en un archivo JSON y se muestra ordenado por cantidad de votos.

## Requisitos cubiertos

- Servidor Express con Node.js.
- Rutas para operaciones CRUD.
- Rutas para votar temas y enlaces.
- Motor de plantillas EJS.
- Arquitectura MVC.
- Persistencia simple en `data/db.json`.
- Frontend con JavaScript puro.
- Actualizacion de la interfaz despues de cada accion sin recargar la pagina.
- Reordenamiento automatico por votos.

Los requisitos opcionales del challenge no fueron implementados.

## Tecnologias

- Node.js
- Express
- EJS
- JavaScript puro
- CSS simple
- JSON como almacenamiento local

## Instalacion

Instalar dependencias:

```bash
npm install
```

## Ejecucion

Iniciar el servidor:

```bash
npm start
```

Tambien se puede usar:

```bash
npm run dev
```

La aplicacion queda disponible en:

```text
http://localhost:3000
```

Si se define la variable de entorno `PORT`, Express usara ese puerto.

## Estructura del proyecto

```text
.
|-- app.js
|-- package.json
|-- data/
|   `-- db.json
|-- public/
|   |-- css/
|   |   `-- styles.css
|   `-- js/
|       `-- app.js
|-- src/
|   |-- controllers/
|   |   `-- topicController.js
|   |-- models/
|   |   `-- topicModel.js
|   `-- routes/
|       `-- topicRoutes.js
`-- views/
    |-- index.ejs
    `-- not-found.ejs
```

## Arquitectura MVC

### Modelo

Archivo: `src/models/topicModel.js`

Responsabilidades:

- Leer y escribir `data/db.json`.
- Crear, actualizar y eliminar temas.
- Crear, actualizar y eliminar enlaces.
- Incrementar votos de temas y enlaces.
- Ordenar temas y enlaces por votos.

### Vista

Archivos:

- `views/index.ejs`
- `views/not-found.ejs`

Responsabilidades:

- Renderizar la pagina principal con EJS.
- Entregar los temas iniciales al frontend.
- Mostrar una pagina simple para rutas no encontradas.

### Controlador

Archivo: `src/controllers/topicController.js`

Responsabilidades:

- Recibir las solicitudes HTTP.
- Validar datos basicos.
- Llamar al modelo.
- Responder con HTML o JSON.
- Manejar errores.

### Rutas

Archivo: `src/routes/topicRoutes.js`

Responsabilidades:

- Definir los endpoints de la aplicacion.
- Conectar cada ruta con su controlador.

## Funcionalidades del frontend

Archivo: `public/js/app.js`

El frontend usa JavaScript puro para:

- Crear temas.
- Editar temas.
- Eliminar temas.
- Votar temas.
- Crear enlaces dentro de un tema.
- Editar enlaces.
- Eliminar enlaces.
- Votar enlaces.
- Actualizar la lista en pantalla con la respuesta del servidor.

Despues de cada accion, el servidor devuelve la lista actualizada de temas. El frontend reemplaza el contenido visible con esos datos, por eso la interfaz refleja los cambios sin recargar la pagina.

## Endpoints

### Paginas

| Metodo | Ruta | Descripcion |
| --- | --- | --- |
| GET | `/` | Renderiza la pagina principal |

### API de temas

| Metodo | Ruta | Descripcion |
| --- | --- | --- |
| GET | `/api/topics` | Devuelve todos los temas |
| POST | `/topics` | Crea un tema |
| PUT | `/topics/:topicId` | Actualiza un tema |
| DELETE | `/topics/:topicId` | Elimina un tema |
| POST | `/topics/:topicId/vote` | Suma un voto a un tema |

### API de enlaces

| Metodo | Ruta | Descripcion |
| --- | --- | --- |
| POST | `/topics/:topicId/links` | Crea un enlace dentro de un tema |
| PUT | `/topics/:topicId/links/:linkId` | Actualiza un enlace |
| DELETE | `/topics/:topicId/links/:linkId` | Elimina un enlace |
| POST | `/topics/:topicId/links/:linkId/vote` | Suma un voto a un enlace |

## Formato de datos

Los datos se guardan en `data/db.json` con esta estructura:

```json
{
  "topics": [
    {
      "id": "topic-node",
      "title": "Node.js y Express",
      "description": "Configurar un servidor, crear rutas y manejar solicitudes HTTP.",
      "votes": 3,
      "links": [
        {
          "id": "link-express",
          "title": "Documentacion de Express",
          "url": "https://expressjs.com/",
          "votes": 2
        }
      ]
    }
  ]
}
```

## Cuerpos de solicitud

Crear o actualizar un tema:

```json
{
  "title": "Node.js y Express",
  "description": "Aprender a crear servidores y rutas."
}
```

Crear o actualizar un enlace:

```json
{
  "title": "Documentacion de Express",
  "url": "https://expressjs.com/"
}
```

## Respuestas

La mayoria de las acciones devuelven la lista completa y actualizada:

```json
{
  "topics": []
}
```

Si falta informacion obligatoria o no se encuentra un recurso, el servidor responde con un error en JSON:

```json
{
  "error": "Tema no encontrado."
}
```

## Ordenamiento por votos

El modelo ordena los temas de mayor a menor cantidad de votos. Tambien ordena los enlaces dentro de cada tema usando la misma regla.

Esto ocurre cada vez que se leen o escriben los datos, para que la vista siempre reciba la informacion ya ordenada.

## Uso basico

1. Abrir `http://localhost:3000`.
2. Crear un tema con titulo y descripcion.
3. Usar el boton de voto del tema para aumentar sus votos.
4. Agregar enlaces dentro del tema.
5. Votar, editar o eliminar enlaces.
6. Editar o eliminar temas si es necesario.

## Notas

- No usa frameworks de frontend.
- No usa base de datos externa.
- No implementa autenticacion.
- No implementa Tailwind CSS.
- No incluye validaciones avanzadas porque pertenecen a los requisitos opcionales.
