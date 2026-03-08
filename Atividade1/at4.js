// Crie  um  programa que  desenha um  triângulo de  asteriscos  (*) no  console, onde  o
// número de linhas é especificado pelo usuário.

const linhas = parseInt(prompt("Digite o número de linhas do triângulo:"));

if (isNaN(linhas) || linhas <= 0) {
    console.log("Valor inválido! Digite um número maior que zero.");
    document.body.innerHTML = "<p>Valor inválido! Digite um número maior que zero.</p>";
} else {
    let triangulo = "";

    for (let i = 1; i <= linhas; i++) {
        const linha = "*".repeat(i);
        console.log(linha);
        triangulo += linha + "\n";
    }

    document.body.innerHTML = `<h2>Triângulo de ${linhas} linhas</h2><pre>${triangulo}</pre>`;
}