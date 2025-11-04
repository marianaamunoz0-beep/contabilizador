// 🧱 Estructura principal
const container = document.createElement("div");
container.className = "container";
document.body.appendChild(container);

const title = document.createElement("h1");
title.textContent = "💰 Contador de Monedas y Billetes";
container.appendChild(title);

const grid = document.createElement("div");
grid.className = "grid";
container.appendChild(grid);

// 🪙 Valores
const monedas = { "$1": 1, "$2": 2, "$5": 5, "$10": 10, "$20": 20 };
const billetes = { "$20": 20, "$50": 50, "$100": 100, "$200": 200, "$500": 500, "$1000": 1000 };

// Función para crear secciones
function crearSeccion(titulo, valores, idTotal, tipo) {
  const section = document.createElement("div");
  section.className = "section";

  const h2 = document.createElement("h2");
  h2.textContent = titulo;
  section.appendChild(h2);

  for (let key in valores) {
    const label = document.createElement("label");
    const span = document.createElement("span");
    span.textContent = key;
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.value = "0";
    input.dataset.valor = valores[key];
    input.dataset.tipo = tipo;
    label.appendChild(span);
    label.appendChild(input);
    section.appendChild(label);
  }

  // Texto correcto con template literal
  const total = document.createElement("p");
  total.className = "total";
  const texto = document.createTextNode(`Total ${titulo.replace("Contador de ", "")}: $`);
  const spanTotal = document.createElement("span");
  spanTotal.id = idTotal;
  spanTotal.textContent = "0";

  total.appendChild(texto);
  total.appendChild(spanTotal);
  section.appendChild(total);

  return section;
}

// Añadir secciones
grid.appendChild(crearSeccion("Contador de Monedas", monedas, "totalMonedas", "moneda"));
grid.appendChild(crearSeccion("Contador de Billetes", billetes, "totalBilletes", "billete"));

// Botón y total general
const btn = document.createElement("button");
btn.textContent = "Calcular Total";
container.appendChild(btn);

const totalGeneral = document.createElement("p");
totalGeneral.className = "total";
totalGeneral.style.textAlign = "center";
totalGeneral.style.fontSize = "1.3em";

const textoGeneral = document.createTextNode("💵 Total General: $");
const spanGeneral = document.createElement("span");
spanGeneral.id = "totalGeneral";
spanGeneral.textContent = "0";

totalGeneral.appendChild(textoGeneral);
totalGeneral.appendChild(spanGeneral);
container.appendChild(totalGeneral);

// Función para calcular totales
function calcular() {
  let totalMonedas = 0, totalBilletes = 0;
  document.querySelectorAll("input[type='number']").forEach(input => {
    const cantidad = parseInt(input.value, 10) || 0;
    const valor = parseInt(input.dataset.valor, 10) || 0;
    if (input.dataset.tipo === "moneda") totalMonedas += cantidad * valor;
    else totalBilletes += cantidad * valor;
  });
  document.getElementById("totalMonedas").textContent = totalMonedas;
  document.getElementById("totalBilletes").textContent = totalBilletes;
  document.getElementById("totalGeneral").textContent = totalMonedas + totalBilletes;
}

// Eventos
btn.addEventListener("click", calcular);
document.addEventListener("input", e => {
  if (e.target.matches("input[type='number']")) calcular();
});
