// Crie um jogo de Pedra, Papel ou Tesoura onde:
// • O usuário escolhe uma das três opções digitando no prompt().
// • O computador escolhe uma opção aleatória.
// • O programa deve determinar o vencedor  e exibir o resultado no console.log().

const opcoes = ["pedra", "papel", "tesoura"];

const escolhaUsuario = prompt("Escolha: pedra, papel ou tesoura").toLowerCase().trim();

if (!opcoes.includes(escolhaUsuario)) {
    console.log("Opção inválida! Escolha entre: pedra, papel ou tesoura.");
} else {
    const escolhaComputador = opcoes[Math.floor(Math.random() * 3)];

    let resultado;

    if (escolhaUsuario === escolhaComputador) {
        resultado = "Empate!";
    } else if (
        (escolhaUsuario === "pedra" && escolhaComputador === "tesoura") ||
        (escolhaUsuario === "papel" && escolhaComputador === "pedra") ||
        (escolhaUsuario === "tesoura" && escolhaComputador === "papel")
    ) {
        resultado = "Você venceu!";
    } else {
        resultado = "Computador venceu!";
    }

    console.log(`Você escolheu: ${escolhaUsuario}`);
    console.log(`Computador escolheu: ${escolhaComputador}`);
    console.log(`Resultado: ${resultado}`);
    alert(`Você: ${escolhaUsuario}\nComputador: ${escolhaComputador}\n\nResultado: ${resultado}`);
}