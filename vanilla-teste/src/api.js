export async function fetchExchangeRates() {
  const res = await fetch("https://open.er-api.com/v6/latest/USD");
  if (!res.ok) throw new Error("Falha ao carregar cotações.");
  const data = await res.json();

  return {
    BRL: data.rates.BRL.toFixed(2),
    EUR: data.rates.EUR.toFixed(2),
    GBP: data.rates.GBP.toFixed(2),
  };
}
