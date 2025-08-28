function sortearNumero() {
  const min = parseInt(document.getElementById("min").value);
  const max = parseInt(document.getElementById("max").value);

  if (isNaN(min) || isNaN(max) || min >= max) {
    alert("Digite valores válidos! (mínimo menor que máximo)");
    return;
  }

  const sorteado = Math.floor(Math.random() * (max - min + 1)) + min;
  document.getElementById("resultado").textContent = "Número sorteado: " + sorteado;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("sortear").addEventListener("click", sortearNumero);
});