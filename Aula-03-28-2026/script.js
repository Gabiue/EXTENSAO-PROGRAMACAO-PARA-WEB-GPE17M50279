// Valores de cada combustível
const precoGasolina = 6.69;
const precoEtanol = 5.80;
const precoDiesel = 6.20;

// Objeto literal para substituir o switch (estrutura moderna)
const precosCombustiveis = {
    gasolina: precoGasolina,
    etanol: precoEtanol,
    diesel: precoDiesel
};

// Função para formatar valor como moeda brasileira
const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
};

// Função para validar entrada de litros
const validarLitros = (litros) => {
    if (litros === '' || litros === null || litros === undefined) {
        return { valido: false, mensagem: 'Por favor, informe a quantidade de litros.' };
    }

    const litrosNum = parseFloat(litros);

    if (isNaN(litrosNum)) {
        return { valido: false, mensagem: 'Por favor, informe um valor numérico válido.' };
    }

    if (litrosNum < 0) {
        return { valido: false, mensagem: 'A quantidade de litros não pode ser negativa.' };
    }

    if (litrosNum === 0) {
        return { valido: false, mensagem: 'Por favor, informe uma quantidade maior que zero.' };
    }

    return { valido: true, valor: litrosNum };
};

// Arrow function para atualizar valor (requisito 1)
const atualizarValor = () => {
    const tipo = document.getElementById("combustivel").value;
    const litrosInput = document.getElementById("litros").value;

    // Validação de campos vazios
    if (!tipo) {
        alert('Por favor, selecione o tipo de combustível.');
        document.getElementById("resultado").textContent = 'R$ 0,00';
        return;
    }

    // Validação de litros
    const validacao = validarLitros(litrosInput);

    if (!validacao.valido) {
        alert(validacao.mensagem);
        document.getElementById("resultado").textContent = 'R$ 0,00';
        return;
    }

    // Usar objeto literal ao invés de switch (requisito 2)
    const precoPorLitro = precosCombustiveis[tipo];

    if (!precoPorLitro) {
        alert('Tipo de combustível inválido.');
        return;
    }

    console.log(`Tipo: ${tipo}`);
    console.log(`Preço por litro: ${formatarMoeda(precoPorLitro)}`);

    // Chamar a função "calcularAbastecimento"
    calcularAbastecimento(precoPorLitro, validacao.valor);
};

// Arrow function para calcular abastecimento (requisito 1)
const calcularAbastecimento = (precoCombustivel, litros) => {
    const valorTotal = precoCombustivel * litros;

    // Formatar como moeda (requisito 3)
    const valorFormatado = formatarMoeda(valorTotal);

    document.getElementById("resultado").textContent = valorFormatado;

    console.log(`Valor total: ${valorFormatado}`);
};

// Event listeners
const tipoCombustivel = document.getElementById("combustivel");
tipoCombustivel.addEventListener("change", atualizarValor);

const litrosInput = document.getElementById("litros");
litrosInput.addEventListener("input", atualizarValor);

// Suporte para tecla Enter (requisito 3)
litrosInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        event.preventDefault(); // Previne o comportamento padrão do formulário
        atualizarValor(); // Mantém os dados em tela
    }
});

tipoCombustivel.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        atualizarValor();
    }
});
