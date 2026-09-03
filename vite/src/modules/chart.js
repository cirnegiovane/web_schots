export function renderAnalytics(targetElement, rates) {
  targetElement.classList.remove("hidden");
  targetElement.innerHTML = `
    <h3>Resumo Analítico (Módulo Carregado sob Demanda)</h3>
    <p>Comparativo em relação ao Dólar (USD base 1.00):</p>
    <ul>
      <li><strong>Real (BRL):</strong> R$ ${rates.BRL}</li>
      <li><strong>Euro (EUR):</strong> € ${rates.EUR}</li>
      <li><strong>Libra (GBP):</strong> £ ${rates.GBP}</li>
    </ul>
    <small>Módulo isolado empacotado sob demanda via Rollup no build final.</small>
  `;
}
