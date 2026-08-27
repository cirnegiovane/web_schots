import "./style.css";
import { fetchExchangeRates } from "./api.js";

const ratesContainer = document.querySelector("#rates-container");
const loadChartBtn = document.querySelector("#btn-load-chart");
const chartContainer = document.querySelector("#chart-container");

let cachedRates = null;

async function init() {
  try {
    cachedRates = await fetchExchangeRates();
    ratesContainer.innerHTML = `
      <div class="rate-item"><span>USD / BRL</span><strong>R$ ${cachedRates.BRL}</strong></div>
      <div class="rate-item"><span>USD / EUR</span><strong>€ ${cachedRates.EUR}</strong></div>
      <div class="rate-item"><span>USD / GBP</span><strong>£ ${cachedRates.GBP}</strong></div>
    `;
  } catch (error) {
    ratesContainer.innerHTML = `<p style="color: red;">Erro ao carregar dados.</p>`;
  }
}

loadChartBtn.addEventListener("click", async () => {
  if (!cachedRates) return;
  loadChartBtn.disabled = true;
  loadChartBtn.innerText = "Carregando módulo...";

  const { renderAnalytics } = await import("./modules/chart.js");

  renderAnalytics(chartContainer, cachedRates);
  loadChartBtn.innerText = "Módulo Carregado";
});

init();

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    console.log("[Vite HMR] Módulo raiz atualizado em tempo real.");
  });
}
