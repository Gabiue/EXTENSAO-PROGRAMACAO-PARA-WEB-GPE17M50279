//alert("Olá mundo");
console.log("Testando a impressão");

// Variavel

//var(Escopo global e local) - permite reatribuićao

var animal = "Gato";
console.log(animal);
animal = "Peixe";
console.log(animal);

//let(Escopo local ) - reatribuicao

let nomeCompleto = "Fulano da Silva";
console.log(nomeCompleto);
nomeCompleto = "Beltrano";

//const(Escolo local) - constante, não permite atribuicao

const valor0 = 10;

console.log(valor0);

// Algoritimo = entrada + processamento + saida

var nome = window.prompt("Digite o nome: ");
console.log("Nome digitado: " + nome + " Aproveite");

//template literal : html + string + Variaveis
console.log(`Nome: ${nome}. Aproveite`);

//operadores aritimeticos: +, -, /, *, **, %3

//operados de comparacao: <, >, <=, >=, !=, ==,
console.log(5 == "5");
// === três sinais de igualdadde, utilizado para comparar o conteudo das variaveis, 5 === '5', isto é false
console.log(5 === "5");



