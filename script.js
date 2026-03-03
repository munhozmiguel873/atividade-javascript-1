document.addEventListener("DOMContentLoaded", function () {
    console.log("Sistema Conecta Saber Iniciado!");
});

const sistema = "Conecta Saber";
function exibirMensagem() {
    alert("Bem-vindo ao " + sistema + "!");
}

// Exercício 1: O Guarda de Dados
let totalDeLivros = 5;
function adicionarLivro() {
    totalDeLivros++;
    console.log("Livro adicionado! Total de livros: " + totalDeLivros);
}

// Exercício 2: Comparador Seguro
let codigoDigitado = "10";
let codigoOriginal = 10;

// usando ==
console.log(codigoDigitado == codigoOriginal);
// Resultado: true

// usando ===
console.log(codigoDigitado === codigoOriginal);
// Resultado: false

/*
usando == retorna true porque compara apenas o valor,
fazendo conversão automática de tipo.

usando === retorna false porque compara valor E tipo.
*/

// Exercício 3: Termostato da Sala de Estudos
let ligarArCondicionado = true;

if (ligarArCondicionado) {
    console.log("Ar condicionado ligado!");
} else {
    console.log("Ar condicionado desligado!");
}

let temperatura = 25;
let mensagemAr;

if (temperatura > 25) {
    mensagemAr = "Está muito quente! Ligue o ar condicionado.";
} else if (temperatura >= 15 && temperatura <= 25) {
    mensagemAr = "Temperatura ideal!";
} else {
    mensagemAr = "Está muito frio! Desligue o ar condicionado.";
}

console.log("Temperatura atual: " + temperatura + "°C");
console.log(mensagemAr);

temperatura = 30;

if (temperatura > 25) {
    mensagemAr = "Está muito quente! Ligue o ar condicionado.";
} else if (temperatura >= 15 && temperatura <= 25) {
    mensagemAr = "Temperatura ideal!";
} else {
    mensagemAr = "Está muito frio! Desligue o ar condicionado.";
}

console.log("Temperatura atual: " + temperatura + "°C");
console.log(mensagemAr);