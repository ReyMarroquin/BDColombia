const mockStats = [
  { label: "Empanadas vendidas", value: "12.480" },
  { label: "Clientes felices", value: "3.920" },
  { label: "Eventos atendidos", value: "185" },
  { label: "Comentarios", value: "+1.240" },
];

const panelCards = [
  { title: "Órdenes activas", value: "24" },
  { title: "Ingresos semanales", value: "$5.120.000" },
  { title: "Pedidos cocina", value: "18" },
  { title: "Repartidores activos", value: "9" },
];

const kitchenOrders = [
  { id: "#QM-1092", items: "12 empanadas mixtas", status: "En preparación", eta: "10 min" },
  { id: "#QM-1088", items: "7 empanadas de carne", status: "Listo para empacar", eta: "2 min" },
  { id: "#QM-1094", items: "10 empanadas de pollo", status: "En horno", eta: "8 min" },
];

const deliveryTasks = [
  { id: "#E-302", address: "Cra 45 # 12-34", status: "En camino", rider: "Luna" },
  { id: "#E-301", address: "Cll 12 # 8-90", status: "Recogiendo", rider: "Santi" },
  { id: "#E-299", address: "Av. 19 # 30-15", status: "Entregado", rider: "Cami" },
];

const inventoryItems = [
  { product: "Harina premezcla", stock: "14 kg", status: "Estable" },
  { product: "Carne mole", stock: "8 kg", status: "Bajo" },
  { product: "Papa criolla", stock: "22 kg", status: "Alto" },
  { product: "Aceite", stock: "4 litros", status: "Urgente" },
];

const campaigns = [
  { title: "Promo empanada 3x2", reach: "9.500", budget: "$420.000", status: "Activa" },
  { title: "Combo empresa", reach: "4.200", budget: "$310.000", status: "Planificada" },
  { title: "Sabor trovador", reach: "6.800", budget: "$260.000", status: "Activa" },
];

function renderStats() {
  const statsGrid = document.querySelector(".stats-grid");
  if (!statsGrid) return;
  statsGrid.innerHTML = mockStats
    .map(stat => `
      <div class="stat-card">
        <div>
          <strong>${stat.value}</strong>
          <span>${stat.label}</span>
        </div>
      </div>
    `)
    .join("");
}

function renderPanelCards() {
  const panelGrid = document.querySelector(".panel-grid");
  if (!panelGrid) return;
  panelGrid.innerHTML = panelCards
    .map(card => `
      <article class="panel-card">
        <h3>${card.title}</h3>
        <p style="font-size: 2rem; margin: 1rem 0 0;">${card.value}</p>
      </article>
    `)
    .join("");
}

function renderKitchenOrders() {
  const list = document.querySelector(".kitchen-list");
  if (!list) return;
  list.innerHTML = kitchenOrders
    .map(order => `
      <tr>
        <td>${order.id}</td>
        <td>${order.items}</td>
        <td><span class="status-chip">${order.status}</span></td>
        <td>${order.eta}</td>
      </tr>
    `)
    .join("");
}

function renderDeliveryTasks() {
  const list = document.querySelector(".delivery-list");
  if (!list) return;
  list.innerHTML = deliveryTasks
    .map(task => `
      <tr>
        <td>${task.id}</td>
        <td>${task.address}</td>
        <td>${task.rider}</td>
        <td>${task.status}</td>
      </tr>
    `)
    .join("");
}

function renderInventory() {
  const list = document.querySelector(".inventory-grid");
  if (!list) return;
  list.innerHTML = inventoryItems
    .map(item => `
      <div class="inventory-row">
        <div>
          <strong>${item.product}</strong>
          <span>${item.stock}</span>
        </div>
        <span class="status-chip">${item.status}</span>
      </div>
    `)
    .join("");
}

function renderCampaigns() {
  const list = document.querySelector(".campaign-list");
  if (!list) return;
  list.innerHTML = campaigns
    .map(item => `
      <tr>
        <td>${item.title}</td>
        <td>${item.reach}</td>
        <td>${item.budget}</td>
        <td>${item.status}</td>
      </tr>
    `)
    .join("");
}

function handleContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const message = document.getElementById("form-message");
    message.textContent = "¡Mensaje enviado! Nuestro equipo te responde por WhatsApp pronto.";
    message.style.color = "#1c6d14";
    form.reset();
  });
}

function init() {
  renderStats();
  renderPanelCards();
  renderKitchenOrders();
  renderDeliveryTasks();
  renderInventory();
  renderCampaigns();
  handleContactForm();
}

document.addEventListener("DOMContentLoaded", init);