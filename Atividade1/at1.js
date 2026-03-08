// 1 -  Crie  um jogo onde  o computador gera  um número  aleatório de  1 a 20, e  o  usuário
// precisa adivinhar qual é. O jogo deve  dar dicas se o número digitado for maior ou menor
// que o número secreto. O jogo só termina quando o usuário acertar.

let numeroSecreto = Math.floor(Math.random() * 20) + 1;
let numeroUsuario = 0;

while (numeroUsuario !== numeroSecreto) {
  numeroUsuario = parseInt(prompt("Digite um número entre 1 e 20: "));
  if (isNaN(numeroUsuario) || numeroUsuario < 1 || numeroUsuario > 20) {
    alert("Número inválido! Por favor, digite um número entre 1 e 20.");
  } else if (numeroUsuario < numeroSecreto) {
    alert("O número secreto é maior!");
  } else if (numeroUsuario > numeroSecreto) {
    alert("O número secreto é menor!");
  } else {
    alert("Parabéns! Você acertou!");
  }
}
