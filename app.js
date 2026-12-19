const API_URL = "http://127.0.0.1:8000/predict";
const form = document.querySelector("#prediction-form");
const result = document.querySelector("#result");
const submitButton = form.querySelector('button[type="submit"]');
const heroTitle = document.querySelector(".result-empty");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = Object.fromEntries(new FormData(form).entries());
  ["age", "fnlwgt", "education_num", "capital_gain", "capital_loss", "hours_per_week"].forEach((field) => {
    payload[field] = Number(payload[field]);
  });

  submitButton.disabled = true;
  submitButton.firstChild.textContent = "Consultando ";
  heroTitle.textContent = "Consultando modelo...";
  result.innerHTML = '<div class="result-placeholder">A requisição está sendo enviada ao backend...</div>';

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
    const highIncome = data.result.includes(">50");
    heroTitle.textContent = "Predição concluída";
    result.innerHTML = `
      <div class="result-output visible ${highIncome ? "warning" : "success"}">
        <strong>${data.result}</strong>
        <span>Classe prevista pelo modelo: ${data.prediction}</span>
      </div>`;
  } catch (error) {
    heroTitle.textContent = "Consulta indisponível";
    result.innerHTML = `<div class="result-placeholder">Não foi possível obter a predição. ${error.message}</div>`;
  } finally {
    submitButton.disabled = false;
    submitButton.firstChild.textContent = "Executar predição ";
  }
});
