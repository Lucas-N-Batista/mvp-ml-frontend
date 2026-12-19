const API_URL = "http://127.0.0.1:8000/predict";
const form = document.querySelector("#prediction-form");
const result = document.querySelector("#result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  result.textContent = "Consultando...";

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());
  ["age", "fnlwgt", "education_num", "capital_gain", "capital_loss", "hours_per_week"].forEach((field) => {
    payload[field] = Number(payload[field]);
  });

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error(`Erro ${response.status}: ${await response.text()}`);
    }
    const data = await response.json();
    result.textContent = `Resultado: ${data.result}`;
  } catch (error) {
    result.textContent = `Não foi possível obter a predição. ${error.message}`;
  }
});
