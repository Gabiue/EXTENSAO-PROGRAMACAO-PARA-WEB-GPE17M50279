// Crie um programa que pede ao usuário para digitar um número e, em seguida, exibe
// a tabuada desse número de 1 a 10 no formato de uma tabela

const numero = parseInt(prompt("Digite um número para ver a tabuada:"));

if (isNaN(numero)) {
    console.log("Valor inválido! Digite um número.");
    document.body.innerHTML = "<p>Valor inválido! Digite um número.</p>";
} else {
    const tabela = [];

    for (let i = 1; i <= 10; i++) {
        tabela.push({ Multiplicador: i, "x": numero, "=": numero * i });
    }

    console.log(`Tabuada do ${numero}:`);
    console.table(tabela);

    let html = `<h2>Tabuada do ${numero}</h2>
    <table border="1" cellpadding="8" cellspacing="0">
        <thead>
            <tr><th>Multiplicador</th><th>x</th><th>=</th></tr>
        </thead>
        <tbody>`;

    for (let i = 1; i <= 10; i++) {
        html += `<tr><td>${i}</td><td>${numero}</td><td>${numero * i}</td></tr>`;
    }

    html += `</tbody></table>`;
    document.body.innerHTML = html;
}