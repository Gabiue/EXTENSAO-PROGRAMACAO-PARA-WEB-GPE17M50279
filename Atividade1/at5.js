// Escreva  um  programa para encontrar  a  soma da série  1 + 11 +  111 +  ... n termos.
// Conforme a entrada a seguir

const n = parseInt(prompt("Digite o número de termos da série (1 + 11 + 111 + ...):"));

if (isNaN(n) || n <= 0) {
    console.log("Valor inválido! Digite um número maior que zero.");
    document.body.innerHTML = "<p>Valor inválido! Digite um número maior que zero.</p>";
} else {
    let soma = 0;
    let termo = 0;
    let serie = "";

    for (let i = 1; i <= n; i++) {
        termo = termo * 10 + parseInt("1".repeat(i));
        // cada termo é: 1, 11, 111, 1111...
        const termoAtual = parseInt("1".repeat(i));
        soma += termoAtual;
        serie += (i === 1 ? "" : " + ") + termoAtual;
    }

    console.log(`Série: ${serie}`);
    console.log(`Soma: ${soma}`);

    document.body.innerHTML = `
        <h2>Soma da Série</h2>
        <p><strong>Série:</strong> ${serie}</p>
        <p><strong>Soma:</strong> ${soma}</p>
    `;
}