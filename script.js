let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let numeroMaximo = 10;
let tentativas = 0;

document.getElementById("chutar").addEventListener("click", function () {
  let palpite = parseInt(document.getElementById("numero").value);

  console.log("numero Secreto", numeroSecreto);
  console.log("Palpite digitado", palpite);

  let mensagem = "";
  tentativas++;

  if (palpite === numeroSecreto) {
    mensagem = "Voce acertou!!!";
    return;
  } else if (palpite < numeroSecreto) {
    mensagem = "O numero secreto é MAIOR!";
  } else {
    mensagem = "O número secreto é MENOR!";
  }

  document.getElementById("mensagem").textContent = mensagem;

  document.getElementById(
    "tentativas"
  ).textContent = `Tentativas: ${tentativas} de ${numeroMaximo}`;

  if (tentativas === numeroMaximo) {
    document.getElementById("mensagem").textContent =
      "Voce perdeu 😢. O numero secreto era: " + numeroSecreto + ".";
    return;
  }
});
