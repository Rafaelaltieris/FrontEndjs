// Funções são blocos de código que podem ser chamados 
function nomeDaFuncao() {
    console.log("Olá, mundo!");
}

nomeDaFuncao(); // Chamada da função


// Funções com Parâmetros
function soma(a, b) {
    console.log(a + b);
}

soma(2, 3); // 5


// Funções com Retorno
 
 

// Funções Anônimas (Armazenadas em Variáveis)
const multiplicar = function(a, b) {
    return a * b;
};

console.log(multiplicar(4, 2)); // Saída: 8


// Arrow Functions (Funções de Seta)
const dividir = (a, b) => a / b;

console.log(dividir(10, 2)); // Saída: 5