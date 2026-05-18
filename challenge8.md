# Challenge 8: The Huddle

## Contexto

Imagínate esto: acabas de ser contratado por **Learn It, Love It Inc.**, una plataforma educativa en ascenso.

La empresa quiere una aplicación donde los usuarios puedan agregar, actualizar y eliminar temas de aprendizaje, como:

- "Cómo programar como un ninja"
- "Dominar el arte de preparar café"

Pero hay un giro: los usuarios también deben poder votar a favor de los temas y enlaces que encuentren más útiles. La aplicación debe reordenar dinámicamente el contenido según los votos recibidos.

Harás todo con:

- Node.js
- Express
- Un motor de plantillas
- JavaScript puro

Sin presión.

## Antes de comenzar: conceptos para repasar

Antes de sumergirse de lleno en este desafío, asegúrense de tener claros los conceptos base.

### Node.js y Express

Estos son tus ejes de batalla. Aprende cómo configurar un servidor, definir rutas y manejar solicitudes y respuestas HTTP.

Aquí estarás construyendo la columna vertebral de tu aplicación.

### HTTP

Entiende cómo funcionan las solicitudes y respuestas HTTP. Cada vez que un usuario interactúa con tu aplicación, se envían solicitudes HTTP al servidor.

Tu trabajo será manejar correctamente métodos como:

- `GET`
- `POST`
- `PUT`
- `DELETE`

### Motores de plantillas

Piensa en los motores de plantillas como tu arma secreta. Ya sea con **EJS** o **Handlebars**, aprenderás a transformar datos en páginas web que los usuarios puedan ver e interactuar.

Este es el primer paso para conectar el servidor con el cliente.

### JavaScript puro

Sin frameworks. Sin bibliotecas. Solo tú y JavaScript.

Como un verdadero guerrero del código, lo harás a la antigua.

### Arquitectura MVC con Express

Si tu aplicación fuera una pizza, MVC sería la masa, la salsa y el queso.

Aprende a organizar tu aplicación para que cada parte esté en su lugar correcto y lista para ser usada.

## Empecemos

## 1. Configuración del servidor Express

Imagina que tu servidor es como una tienda en línea. **Node.js** es el motor que pone todo en marcha, mientras que **Express** es la estructura que le da forma a tu tienda.

Necesitas configurar tu servidor para que esté listo para recibir "clientes", es decir, usuarios. Esto implica crear un entorno donde el servidor pueda escuchar y responder solicitudes, como si abrieras las puertas de tu tienda para que la gente pueda entrar y explorar.

Luego entra en juego el protocolo HTTP. Cada vez que alguien visita tu "tienda", en realidad está enviando una solicitud HTTP al servidor. Tu servidor necesita estar preparado para recibir estas solicitudes, procesarlas y enviar una respuesta adecuada.

Define rutas para:

- Operaciones CRUD
- Votaciones

Estas rutas serán las autopistas de tu aplicación y manejarán solicitudes HTTP que conectan a los usuarios con los datos.

## 2. Magia del motor de plantillas

Imagina que tu servidor está organizando una exhibición de arte. Los datos JSON que tienes, como los temas de aprendizaje y enlaces, son obras de arte en bruto.

No son muy atractivos por sí solos, pero aquí entra el motor de plantillas: toma los datos JSON y los "pinta" en una página web que los usuarios pueden ver e interactuar.

Elige tu motor de plantillas favorito:

- EJS
- Handlebars

Luego úsalo para convertir esos datos JSON en páginas web interactivas.

## 3. Funcionalidad CRUD

Añade funcionalidades CRUD a tu ejercicio. Da a los usuarios el poder de:

- Crear temas de aprendizaje
- Leer temas existentes
- Actualizar temas
- Eliminar temas

Dentro de cada tema, permite que los usuarios puedan:

- Agregar enlaces
- Actualizar enlaces
- Eliminar enlaces

## 4. Manejo de solicitudes y respuestas HTTP

Las solicitudes HTTP son la base de la comunicación entre un cliente, como un navegador, y un servidor.

Aprende a manejar solicitudes HTTP en tu servidor Express. Cada vez que un usuario realiza una acción, como votar por un tema o agregar un enlace, tu servidor recibirá una solicitud HTTP y deberá responder adecuadamente.

Asegúrate de que tu servidor maneje correctamente las diferentes solicitudes HTTP para las operaciones CRUD:

- Crear
- Leer
- Actualizar
- Eliminar

## 5. Sistema de votaciones

Implementa botones de votación que permitan a los usuarios votar por:

- Temas
- Enlaces

El servidor debe actualizar el conteo de votos en la base de datos y reordenar el contenido según los votos recibidos.

También debes asegurarte de que la interfaz de usuario se actualice en tiempo real para reflejar estos cambios.

## 6. Arquitectura MVC

La arquitectura **MVC** significa **Modelo, Vista, Controlador**. Es un patrón de diseño que organiza el código de una aplicación en tres componentes principales, facilitando su desarrollo, mantenimiento y escalabilidad.

### Modelo

Aquí es donde viven los datos.

Debe manejar:

- Temas
- Enlaces
- Conteos de votos

También es donde se almacenan y procesan los datos que se mostrarán en la aplicación.

### Vista

Es la parte que los usuarios realmente ven.

Usa tu motor de plantillas para crear páginas limpias, claras e interactivas.

### Controlador

Es el cerebro detrás de la operación.

Se encarga de:

- Recibir las solicitudes del usuario
- Actualizar el modelo
- Elegir la vista adecuada para mostrar los resultados
- Asegurar que toda la aplicación funcione correctamente

## 7. Frontend con JavaScript puro

Usa JavaScript puro para todas las interacciones del lado del cliente, como manejar los clics en los botones de votación.

Piensa en JavaScript como el superhéroe sin capa que hace que los botones de tu aplicación hagan cosas cuando los clickeas.

No necesitas frameworks ni bibliotecas: solo tú y tu valiente código JS.

## Resumen de requerimientos

## Requerimientos obligatorios

Los requerimientos obligatorios deben completarse en su totalidad. De lo contrario, el ejercicio no se considera válido.

- Configurar un servidor Express usando Node.js.
- Definir rutas para operaciones CRUD y para el sistema de votaciones.
- Manejar las solicitudes y respuestas HTTP correspondientes a las operaciones CRUD y votaciones.
- Usar un motor de plantillas, como EJS o Handlebars, para transformar datos JSON en páginas web interactivas.
- Implementar funcionalidades CRUD.
- Implementar botones de votación que permitan a los usuarios votar por temas y enlaces.
- Asegurar que el servidor actualice el conteo de votos en la base de datos.
- Reordenar el contenido según los votos.
- Actualizar la interfaz de usuario en tiempo real para reflejar los cambios en los votos.
- Implementar la arquitectura MVC en la aplicación.
- Utilizar JavaScript puro para manejar interacciones del lado del cliente, como los clics en los botones de votación.

## Requerimientos opcionales

Los requerimientos opcionales quedan a criterio del participante. Su correcta implementación puede influir en una evaluación excepcional.

- Usar Tailwind CSS para estilizar la aplicación y hacer que el diseño sea más atractivo.
- Agregar autenticación para que solo usuarios registrados puedan agregar, actualizar o eliminar temas y enlaces.
- Implementar validaciones para formularios del lado del cliente y del servidor para asegurar datos consistentes y evitar errores.

## Consideraciones para el ejercicio

El objetivo de este ejercicio es que aprendas a desplegar y gestionar un servidor web desde cero, enfocándote en seguridad, configuración manual y buenas prácticas de administración para un entorno de producción.

Antes de comenzar a codificar:

- Asegúrate de tener una comprensión clara de los requisitos funcionales y no funcionales del proyecto.
- Define cómo debe comportarse la aplicación.
- Identifica qué características debe tener.

Durante el desarrollo:

- Divide el trabajo en fases pequeñas y manejables.
- Primero configura el servidor y las rutas.
- Luego implementa CRUD.
- Finalmente añade las funcionalidades de votación y el frontend.
- Utiliza Git para gestionar tu código.
- Realiza commits frecuentes con mensajes claros.
- Define claramente los roles de cada componente del MVC para evitar mezclar responsabilidades.

## Sugerencia de implementación

Implementa la solución y luego optimízala:

1. Configura el servidor Express.
2. Define las rutas básicas.
3. Implementa rutas y controladores para crear, leer, actualizar y eliminar temas.
4. Implementa funcionalidades CRUD para enlaces dentro de los temas.
5. Añade funcionalidad para que los usuarios puedan votar por temas y enlaces.
6. Actualiza el conteo de votos y reordena el contenido.
7. Configura y utiliza el motor de plantillas, EJS o Handlebars, para renderizar datos.
8. Implementa interacciones del lado del cliente usando JavaScript puro.
9. Añade lógica para manejar clics en botones de votación.
10. Actualiza la interfaz y asegúrate de que todo funcione correctamente.
11. Optimiza el programa.
