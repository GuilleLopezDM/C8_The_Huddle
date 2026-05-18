// Busca el contenedor donde se van a dibujar los temas.
const topicsList = document.querySelector('#topics-list');
// Busca el formulario principal para crear temas.
const topicForm = document.querySelector('#topic-form');
// Busca el contador visual de temas.
const topicCount = document.querySelector('#topic-count');
// Busca el elemento donde se muestran mensajes al usuario.
const message = document.querySelector('#message');

// Guarda en memoria los temas que EJS dejo disponibles al cargar la pagina.
let topics = window.initialTopics || [];

// Escapa texto para evitar que contenido del usuario se interprete como HTML.
function escapeHtml(value) {
  // Convierte el valor recibido a string antes de reemplazar caracteres.
  return String(value)
    // Reemplaza ampersand para no romper entidades HTML.
    .replaceAll('&', '&amp;')
    // Reemplaza menor que para evitar etiquetas HTML inyectadas.
    .replaceAll('<', '&lt;')
    // Reemplaza mayor que para completar el escape de etiquetas.
    .replaceAll('>', '&gt;')
    // Reemplaza comillas dobles para valores dentro de atributos.
    .replaceAll('"', '&quot;')
    // Reemplaza comillas simples para valores dentro de atributos.
    .replaceAll("'", '&#039;');
}

// Redibuja toda la lista de temas segun el estado actual.
function render() {
  // Actualiza el contador y usa singular si hay un solo tema.
  topicCount.textContent = `${topics.length} tema${topics.length === 1 ? '' : 's'}`;

  // Maneja el caso en que todavia no existen temas.
  if (topics.length === 0) {
    // Muestra un mensaje vacio dentro del listado.
    topicsList.innerHTML = '<p class="empty-state">Todavia no hay temas. Agrega el primero.</p>';
    // Corta la funcion para no intentar renderizar tarjetas.
    return;
  }

  // Convierte cada tema en HTML y une todos los fragmentos en un solo string.
  topicsList.innerHTML = topics.map(renderTopic).join('');
}

// Convierte un objeto topic en una tarjeta HTML.
function renderTopic(topic) {
  // Devuelve el HTML completo de un tema con sus acciones y formularios.
  return `
    <!-- Tarjeta principal del tema; data-topic-id permite encontrar su id desde JS. -->
    <article class="topic-card" data-topic-id="${topic.id}">
      <!-- Encabezado del tema con texto y boton de voto. -->
      <div class="item-header">
        <!-- Agrupa titulo y descripcion del tema. -->
        <div>
          <!-- Muestra el titulo escapado para que sea seguro. -->
          <h3>${escapeHtml(topic.title)}</h3>
          <!-- Muestra la descripcion escapada para que sea segura. -->
          <p>${escapeHtml(topic.description)}</p>
        </div>
        <!-- Boton que suma un voto al tema. -->
        <button class="vote-button" data-action="vote-topic">▲ ${topic.votes}</button>
      </div>

      <!-- Botones principales para editar o eliminar el tema. -->
      <div class="actions">
        <!-- Muestra el formulario oculto de edicion del tema. -->
        <button data-action="edit-topic">Editar tema</button>
        <!-- Elimina el tema completo desde el backend. -->
        <button data-action="delete-topic" class="danger">Eliminar tema</button>
      </div>

      <!-- Formulario oculto que se usa para actualizar el tema. -->
      <form class="form inline-form" data-action="update-topic" hidden>
        <!-- Campo con el titulo actual del tema. -->
        <input name="title" value="${escapeHtml(topic.title)}" required>
        <!-- Campo con la descripcion actual del tema. -->
        <textarea name="description" rows="3" required>${escapeHtml(topic.description)}</textarea>
        <!-- Acciones del formulario de edicion. -->
        <div class="actions">
          <!-- Envia los cambios del tema. -->
          <button type="submit">Guardar tema</button>
          <!-- Oculta el formulario sin guardar. -->
          <button type="button" data-action="cancel-edit">Cancelar</button>
        </div>
      </form>

      <!-- Bloque donde se renderizan los enlaces del tema. -->
      <div class="links">
        <!-- Titulo visual del bloque de enlaces. -->
        <h4>Enlaces</h4>
        <!-- Si hay enlaces los renderiza; si no, muestra un mensaje. -->
        ${topic.links.length ? topic.links.map((link) => renderLink(topic, link)).join('') : '<p class="muted">Este tema aun no tiene enlaces.</p>'}
      </div>

      <!-- Formulario para crear un enlace dentro de este tema. -->
      <form class="form link-form" data-action="create-link">
        <!-- Campo de titulo del nuevo enlace. -->
        <input name="title" type="text" placeholder="Titulo del enlace" required>
        <!-- Campo de URL del nuevo enlace. -->
        <input name="url" type="url" placeholder="https://ejemplo.com" required>
        <!-- Envia el nuevo enlace al backend. -->
        <button type="submit">Agregar enlace</button>
      </form>
    </article>
  `;
}

// Convierte un enlace en un bloque HTML dentro de su tema.
function renderLink(topic, link) {
  // Devuelve el HTML completo de un enlace con sus acciones.
  return `
    <!-- Item de enlace; data-link-id permite encontrar su id desde JS. -->
    <article class="link-item" data-link-id="${link.id}">
      <!-- Agrupa el link visible y la URL en texto pequeno. -->
      <div>
        <!-- Abre el enlace en otra pestana y muestra el titulo escapado. -->
        <a href="${escapeHtml(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.title)}</a>
        <!-- Muestra la URL escapada para que el usuario pueda leerla. -->
        <small>${escapeHtml(link.url)}</small>
      </div>
      <!-- Acciones disponibles para el enlace. -->
      <div class="actions">
        <!-- Boton para sumar un voto al enlace. -->
        <button class="vote-button" data-action="vote-link">▲ ${link.votes}</button>
        <!-- Boton para mostrar el formulario de edicion del enlace. -->
        <button data-action="edit-link">Editar</button>
        <!-- Boton para eliminar el enlace. -->
        <button data-action="delete-link" class="danger">Eliminar</button>
      </div>

      <!-- Formulario oculto para actualizar el enlace. -->
      <form class="form inline-form" data-action="update-link" hidden>
        <!-- Campo con el titulo actual del enlace. -->
        <input name="title" value="${escapeHtml(link.title)}" required>
        <!-- Campo con la URL actual del enlace. -->
        <input name="url" type="url" value="${escapeHtml(link.url)}" required>
        <!-- Acciones del formulario de enlace. -->
        <div class="actions">
          <!-- Envia los cambios del enlace. -->
          <button type="submit">Guardar enlace</button>
          <!-- Cierra el formulario sin guardar. -->
          <button type="button" data-action="cancel-edit">Cancelar</button>
        </div>
      </form>
    </article>
  `;
}

// Hace una request fetch y actualiza la interfaz con la respuesta.
async function request(path, options = {}) {
  // Ejecuta fetch hacia la ruta recibida.
  const response = await fetch(path, {
    // Indica al backend que el cuerpo viaja como JSON.
    headers: {
      // Header necesario para que express.json pueda interpretar el body.
      'Content-Type': 'application/json'
    },
    // Mezcla metodo, body u otras opciones que reciba la funcion.
    ...options
  });

  // Convierte la respuesta JSON del backend en objeto JavaScript.
  const data = await response.json();

  // Detecta respuestas HTTP con error, como 400 o 404.
  if (!response.ok) {
    // Lanza un error con el mensaje del backend o uno generico.
    throw new Error(data.error || 'No se pudo completar la accion.');
  }

  // Reemplaza el estado local por la lista actualizada del servidor.
  topics = data.topics;
  // Redibuja la interfaz con los datos nuevos.
  render();
  // Devuelve los datos por si alguna accion necesita usarlos.
  return data;
}

// Convierte un formulario HTML en un objeto comun.
function formDataToJson(form) {
  // FormData lee los campos y Object.fromEntries los transforma en clave/valor.
  return Object.fromEntries(new FormData(form).entries());
}

// Muestra un mensaje temporal al usuario.
function showMessage(text) {
  // Escribe el texto recibido en el area de mensajes.
  message.textContent = text;
  // Programa la limpieza del mensaje despues de 2.5 segundos.
  window.setTimeout(() => {
    // Borra el mensaje visible.
    message.textContent = '';
  }, 2500);
}

// Busca la tarjeta de tema mas cercana a un elemento.
function getTopicCard(element) {
  // closest sube por el DOM hasta encontrar data-topic-id.
  return element.closest('[data-topic-id]');
}

// Busca el item de enlace mas cercano a un elemento.
function getLinkItem(element) {
  // closest sube por el DOM hasta encontrar data-link-id.
  return element.closest('[data-link-id]');
}

// Escucha el envio del formulario principal de temas.
topicForm.addEventListener('submit', async (event) => {
  // Evita que el navegador recargue la pagina.
  event.preventDefault();

  // Intenta crear el tema en el backend.
  try {
    // Envia el formulario como JSON con metodo POST.
    await request('/topics', {
      // POST indica creacion de un recurso.
      method: 'POST',
      // Convierte los campos del formulario a JSON.
      body: JSON.stringify(formDataToJson(topicForm))
    });
    // Limpia el formulario despues de crear el tema.
    topicForm.reset();
    // Avisa al usuario que la creacion salio bien.
    showMessage('Tema agregado.');
  } catch (error) {
    // Muestra el mensaje si el backend o fetch fallan.
    showMessage(error.message);
  }
});

// Escucha clicks dentro de la lista usando delegacion de eventos.
topicsList.addEventListener('click', async (event) => {
  // Busca si el click ocurrio sobre un boton o dentro de uno.
  const button = event.target.closest('button');

  // Si no hubo boton, no hay accion que manejar.
  if (!button) {
    // Corta para ignorar clicks en texto u otros elementos.
    return;
  }

  // Encuentra la tarjeta de tema relacionada con el boton.
  const topicCard = getTopicCard(button);
  // Encuentra el enlace relacionado si el boton esta dentro de uno.
  const linkItem = getLinkItem(button);
  // Lee el id del tema desde data-topic-id.
  const topicId = topicCard?.dataset.topicId;
  // Lee el id del enlace desde data-link-id si existe.
  const linkId = linkItem?.dataset.linkId;
  // Lee que accion representa el boton.
  const action = button.dataset.action;

  // Maneja cada accion posible y captura errores.
  try {
    // Muestra el formulario de edicion para tema o enlace.
    if (action === 'edit-topic' || action === 'edit-link') {
      // Busca el formulario update dentro del article actual y lo muestra.
      button.closest('article').querySelector('[data-action^="update"]').hidden = false;
      // Corta porque esta accion no necesita backend.
      return;
    }

    // Oculta un formulario de edicion sin guardar cambios.
    if (action === 'cancel-edit') {
      // Busca el formulario padre y vuelve a ocultarlo.
      button.closest('form').hidden = true;
      // Corta porque cancelar no necesita request.
      return;
    }

    // Maneja el voto de un tema.
    if (action === 'vote-topic') {
      // Llama al endpoint que suma un voto al tema.
      await request(`/topics/${topicId}/vote`, { method: 'POST' });
      // Corta despues de completar la accion.
      return;
    }

    // Maneja la eliminacion de un tema.
    if (action === 'delete-topic') {
      // Llama al endpoint DELETE del tema.
      await request(`/topics/${topicId}`, { method: 'DELETE' });
      // Corta despues de eliminar.
      return;
    }

    // Maneja el voto de un enlace.
    if (action === 'vote-link') {
      // Llama al endpoint que suma un voto al enlace.
      await request(`/topics/${topicId}/links/${linkId}/vote`, { method: 'POST' });
      // Corta despues de votar.
      return;
    }

    // Maneja la eliminacion de un enlace.
    if (action === 'delete-link') {
      // Llama al endpoint DELETE del enlace especifico.
      await request(`/topics/${topicId}/links/${linkId}`, { method: 'DELETE' });
    }
  } catch (error) {
    // Muestra cualquier error devuelto por el backend.
    showMessage(error.message);
  }
});

// Escucha formularios enviados dentro de la lista de temas.
topicsList.addEventListener('submit', async (event) => {
  // Evita que el navegador recargue la pagina al enviar.
  event.preventDefault();

  // Guarda el formulario que disparo el submit.
  const form = event.target;
  // Busca la tarjeta de tema relacionada con el formulario.
  const topicCard = getTopicCard(form);
  // Busca el enlace relacionado si el formulario edita un enlace.
  const linkItem = getLinkItem(form);
  // Lee el id del tema desde la tarjeta.
  const topicId = topicCard.dataset.topicId;
  // Lee el id del enlace si existe.
  const linkId = linkItem?.dataset.linkId;
  // Lee la accion declarada en el formulario.
  const action = form.dataset.action;
  // Convierte los campos del formulario en JSON.
  const body = JSON.stringify(formDataToJson(form));

  // Ejecuta la request adecuada segun el tipo de formulario.
  try {
    // Maneja la creacion de un enlace.
    if (action === 'create-link') {
      // Envia el nuevo enlace al tema correspondiente.
      await request(`/topics/${topicId}/links`, { method: 'POST', body });
      // Corta luego de crear.
      return;
    }

    // Maneja la actualizacion de un tema.
    if (action === 'update-topic') {
      // Envia el titulo y descripcion nuevos del tema.
      await request(`/topics/${topicId}`, { method: 'PUT', body });
      // Corta luego de actualizar.
      return;
    }

    // Maneja la actualizacion de un enlace.
    if (action === 'update-link') {
      // Envia el titulo y URL nuevos del enlace.
      await request(`/topics/${topicId}/links/${linkId}`, { method: 'PUT', body });
    }
  } catch (error) {
    // Muestra el mensaje de error al usuario.
    showMessage(error.message);
  }
});

// Renderiza la primera vista apenas carga el archivo.
render();
