// Menú semanal con ingredientes y alérgenos
const menuPlatos = [
  {
    id: 0,
    dia: "Lunes",
    nombre: "Tallarines Verdes con Bistec",
    ingredientes: "Pasta, albahaca, espinaca, queso fresco, nueces pecanas y bistec",
    alergenoTexto: "⚠️ Frutos secos y lácteos",
    tipoAlerta: "pill-danger",
    tieneFrutosSecos: true,
    imagen: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 1,
    dia: "Martes",
    nombre: "Arroz con Pollo y Ensalada",
    ingredientes: "Arroz, pechuga de pollo, culantro, arvejas, zanahoria y ensalada",
    alergenoTexto: "✅ Libre de alérgenos",
    tipoAlerta: "pill-safe",
    tieneFrutosSecos: false,
    imagen: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 2,
    dia: "Miércoles",
    nombre: "Lomo Saltado Clásico",
    ingredientes: "Lomo fino, cebolla roja, tomate, sillao (soya), papas y arroz",
    alergenoTexto: "⚠️ Contiene gluten y soya",
    tipoAlerta: "pill-warning",
    tieneFrutosSecos: false,
    imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 3,
    dia: "Jueves",
    nombre: "Pescado a la Plancha con Puré",
    ingredientes: "Filete de pescado blanco, papa amarilla, leche sin lactosa y brócoli",
    alergenoTexto: "⚠️ Contiene pescado",
    tipoAlerta: "pill-danger",
    tieneFrutosSecos: false,
    imagen: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=300&q=80"
  }
];

// Estado simulado de la hora límite (false = antes de 8:00 a. m., true = después de 8:00 a. m.)
let pasoHoraLimite = false;

// Pedidos iniciales con los 3 estados (Pendiente, Preparando, Entregado)
let pedidos = [
  {
    id: 101,
    plato: "Arroz con Pollo y Ensalada",
    hijo: "Mateo",
    detalle: "Entrega: Hoy 12:30 p. m.",
    estado: "Pendiente",
    esDelDia: true,
    imagen: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 102,
    plato: "Tallarines Verdes con Bistec",
    hijo: "Sofía",
    detalle: "Entrega: Hoy 12:30 p. m.",
    estado: "Preparando",
    esDelDia: false,
    imagen: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=300&q=80"
  },
  {
    id: 103,
    plato: "Lomo Saltado Clásico",
    hijo: "Mateo",
    detalle: "Entregado: Ayer 12:35 p. m.",
    estado: "Entregado",
    esDelDia: false,
    imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80"
  }
];

// Referencias del DOM
const menuListEl = document.getElementById("menu-list");
const menuCounterEl = document.getElementById("menu-counter");
const filtroDiaEl = document.getElementById("filtro-dia");

const checkboxesHijos = document.querySelectorAll('input[name="hijos"]');
const selectPlatoEl = document.getElementById("select-plato");
const allergyBannerEl = document.getElementById("allergy-banner");
const allergyTitleEl = document.getElementById("allergy-title");
const allergyDescEl = document.getElementById("allergy-desc");
const btnSubmitOrderEl = document.getElementById("btn-submit-order");
const formReservaEl = document.getElementById("form-reserva");

const ordersListEl = document.getElementById("orders-list");
const ordersCounterEl = document.getElementById("orders-counter");
const navPedidoLabelEl = document.getElementById("nav-pedido-label");
const clockStatusEl = document.getElementById("clock-status");
const btnToggleTimeEl = document.getElementById("btn-toggle-time");

const navButtons = document.querySelectorAll(".bottom-item");
const sections = document.querySelectorAll(".app-section");
const toastEl = document.getElementById("toast");

// Notificación flotante
function mostrarToast(mensaje) {
  toastEl.textContent = mensaje;
  toastEl.classList.add("show");
  setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2700);
}

// Cambiar vista entre Inicio, Reserva y Pedido
function cambiarVista(sectionId) {
  sections.forEach((sec) => {
    sec.classList.toggle("active-section", sec.id === sectionId);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === sectionId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Obtener lista de hijos marcados
function obtenerHijosSeleccionados() {
  return Array.from(checkboxesHijos)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);
}

// Renderizar Menú Semanal
function renderizarMenu(diaFiltro = "Todos") {
  const filtrados = diaFiltro === "Todos"
    ? menuPlatos
    : menuPlatos.filter((p) => p.dia === diaFiltro);

  menuCounterEl.textContent = `${filtrados.length} ${filtrados.length === 1 ? "plato" : "platos"}`;
  menuListEl.innerHTML = "";

  filtrados.forEach((plato) => {
    const card = document.createElement("article");
    card.className = "list-card";
    card.innerHTML = `
      <img src="${plato.imagen}" alt="${plato.nombre}" class="thumb-img">
      <div class="card-info">
        <h3>${plato.nombre}</h3>
        <p class="sub-text">Día: ${plato.dia} • Ing: ${plato.ingredientes}</p>
        <div class="badge-row">
          <span>Alérgenos:</span>
          <span class="pill ${plato.tipoAlerta}">${plato.alergenoTexto}</span>
        </div>
      </div>
      <button type="button" class="btn-action" data-plato-id="${plato.id}">Pedir</button>
    `;
    menuListEl.appendChild(card);
  });

  document.querySelectorAll(".btn-action").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectPlatoEl.value = btn.dataset.platoId;
      actualizarFormularioReserva();
      cambiarVista("sec-reserva");
    });
  });
}

// Validar alergias y actualizar botón según cantidad de hijos marcados
function actualizarFormularioReserva() {
  const hijos = obtenerHijosSeleccionados();
  const platoObj = menuPlatos[Number(selectPlatoEl.value)];
  const iconEl = allergyBannerEl.querySelector(".banner-icon");
  const incluyeMateo = hijos.includes("Mateo");

  // Actualizar texto del botón de confirmación
  if (hijos.length === 0) {
    btnSubmitOrderEl.textContent = "Selecciona al menos un hijo";
  } else if (hijos.length === 1) {
    btnSubmitOrderEl.textContent = `Confirmar pedido para ${hijos[0]}`;
  } else {
    btnSubmitOrderEl.textContent = `Confirmar pedido (${hijos.length} hijos)`;
  }

  // Evaluar alerta de alergias
  if (incluyeMateo && platoObj.tieneFrutosSecos) {
    allergyBannerEl.classList.remove("safe-mode");
    iconEl.textContent = "🚨";
    allergyTitleEl.textContent = "¡PELIGRO DE ALERGIA PARA MATEO!";
    allergyDescEl.innerHTML = `Mateo es alérgico a los <strong>frutos secos</strong> y este plato contiene nueces pecanas.`;
  } else if (incluyeMateo) {
    allergyBannerEl.classList.add("safe-mode");
    iconEl.textContent = "✅";
    allergyTitleEl.textContent = "Verificación segura para Mateo:";
    allergyDescEl.innerHTML = `Este plato no contiene frutos secos (${platoObj.alergenoTexto}).`;
  } else if (hijos.length > 0) {
    allergyBannerEl.classList.add("safe-mode");
    iconEl.textContent = "ℹ️";
    allergyTitleEl.textContent = "Perfil de Sofía (Sin alergias):";
    allergyDescEl.innerHTML = `Información nutricional del plato: ${platoObj.alergenoTexto}.`;
  } else {
    allergyBannerEl.classList.remove("safe-mode");
    iconEl.textContent = "⚠️";
    allergyTitleEl.textContent = "Ningún hijo seleccionado:";
    allergyDescEl.innerHTML = `Marca al menos uno de tus hijos arriba para continuar con el pedido.`;
  }
}

// Renderizar Pedidos y verificar plazo de 8:00 a. m.
function renderizarPedidos() {
  ordersCounterEl.textContent = `${pedidos.length} registrados`;
  navPedidoLabelEl.textContent = `Pedido (${pedidos.length})`;
  ordersListEl.innerHTML = "";

  pedidos.forEach((pedido) => {
    let claseEstado = "status-pending";
    if (pedido.estado === "Preparando") claseEstado = "status-preparing";
    if (pedido.estado === "Entregado") claseEstado = "status-delivered";

    // Solo se puede cancelar si está Pendiente y no ha pasado las 8:00 a. m.
    const puedeCancelar = pedido.estado === "Pendiente" && !pasoHoraLimite;

    let textoBloqueado = "Fuera de plazo";
    if (pedido.estado === "Entregado") textoBloqueado = "Entregado";
    if (pedido.estado === "Pendiente" && pasoHoraLimite) textoBloqueado = "Pasó 8:00 a. m.";

    const botonHtml = puedeCancelar
      ? `<button type="button" class="btn-cancel" data-cancel-id="${pedido.id}">Cancelar</button>`
      : `<button type="button" class="btn-disabled" disabled title="Cancelación permitida solo hasta las 8:00 a. m.">${textoBloqueado}</button>`;

    const card = document.createElement("article");
    card.className = "list-card";
    card.innerHTML = `
      <img src="${pedido.imagen}" alt="${pedido.plato}" class="thumb-img">
      <div class="card-info">
        <h3>${pedido.plato} • ${pedido.hijo}</h3>
        <p class="sub-text">${pedido.detalle}</p>
        <div class="badge-row">
          <span>Estado:</span>
          <span class="pill ${claseEstado}">${pedido.estado}</span>
        </div>
      </div>
      ${botonHtml}
    `;
    ordersListEl.appendChild(card);
  });

  // Eventos para cancelar pedidos dentro de plazo
  document.querySelectorAll(".btn-cancel").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idCancelar = Number(btn.dataset.cancelId);
      pedidos = pedidos.filter((p) => p.id !== idCancelar);
      renderizarPedidos();
      mostrarToast("Pedido cancelado dentro del plazo");
    });
  });
}

// Simulador de hora límite (8:00 a. m.)
btnToggleTimeEl.addEventListener("click", () => {
  pasoHoraLimite = !pasoHoraLimite;

  if (pasoHoraLimite) {
    clockStatusEl.textContent = "Hora actual simulada: 08:15 a. m. (Plazo vencido)";
    clockStatusEl.classList.add("expired");
    btnToggleTimeEl.textContent = "Volver antes de 8:00 a. m.";
    mostrarToast("Son las 8:15 a. m.: cancelaciones bloqueadas");
  } else {
    clockStatusEl.textContent = "Hora actual simulada: 07:15 a. m. (En plazo)";
    clockStatusEl.classList.remove("expired");
    btnToggleTimeEl.textContent = "Simular pasar 8:00 a. m.";
    mostrarToast("Son las 7:15 a. m.: cancelaciones activas");
  }

  renderizarPedidos();
});

// Navegación
navButtons.forEach((btn) => {
  btn.addEventListener("click", () => cambiarVista(btn.dataset.target));
});

document.getElementById("btn-quick-reserve").addEventListener("click", () => {
  cambiarVista("sec-reserva");
});

// Filtro del menú
filtroDiaEl.addEventListener("change", (e) => {
  renderizarMenu(e.target.value);
});

// Eventos del formulario de reserva
checkboxesHijos.forEach((cb) => {
  cb.addEventListener("change", actualizarFormularioReserva);
});

selectPlatoEl.addEventListener("change", actualizarFormularioReserva);

formReservaEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const hijosSeleccionados = obtenerHijosSeleccionados();

  if (hijosSeleccionados.length === 0) {
    mostrarToast("⚠️ Selecciona al menos un hijo para pedir");
    return;
  }

  const platoObj = menuPlatos[Number(selectPlatoEl.value)];

  // Crear un pedido por cada hijo seleccionado
  hijosSeleccionados.forEach((hijo, idx) => {
    pedidos.unshift({
      id: Date.now() + idx,
      plato: platoObj.nombre,
      hijo: hijo,
      detalle: `Entrega: ${platoObj.dia} 12:30 p. m.`,
      estado: "Pendiente",
      esDelDia: true,
      imagen: platoObj.imagen
    });
  });

  renderizarPedidos();
  cambiarVista("sec-pedido");
  mostrarToast(
    hijosSeleccionados.length > 1
      ? `Pedidos confirmados para ${hijosSeleccionados.join(" y ")}`
      : `Pedido confirmado para ${hijosSeleccionados[0]}`
  );
});

// Inicializar aplicación
renderizarMenu();
actualizarFormularioReserva();
renderizarPedidos();