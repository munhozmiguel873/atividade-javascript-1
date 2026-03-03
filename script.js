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
console.log(codigoDigitado == codigoOriginal); // true
// usando ===
console.log(codigoDigitado === codigoOriginal); // false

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

// Biblioteca Conecta Saber

// Dados dos livros
const livro1 = {
    titulo: "O Pequeno Príncipe",
    genero: "Ficção",
    categoria: "Infantil",
    estoque: 10,
    isDisponivel: function () {
        return this.estoque > 0;
    }
};

const livro2 = {
    titulo: "Dom Casmurro",
    genero: "Romance",
    categoria: "Adulto",
    estoque: 7,
    isDisponivel: function () {
        return this.estoque > 0;
    }
};

const livro3 = {
    titulo: "Harry Potter e a Pedra Filosofal",
    genero: "Fantasia",
    categoria: "Juvenil",
    estoque: 15,
    isDisponivel: function () {
        return this.estoque > 0;
    }
};

// Dados dos usuários
let usuario1 = {
    nome: "Maria",
    idade: 25,
    quantidadeLivrosPossuidos: 3,
    temMultaPendente: false,
    livrosEmprestados: []
};

let usuario2 = {
    nome: "João",
    idade: 30,
    quantidadeLivrosPossuidos: 5,
    temMultaPendente: true,
    livrosEmprestados: []
};

let usuario3 = {
    nome: "Ana",
    idade: 22,
    quantidadeLivrosPossuidos: 2,
    temMultaPendente: false,
    livrosEmprestados: []
};

// Regras de Negócio

// Verifica disponibilidade do livro
console.log(livro1.isDisponivel()); // true
console.log(livro2.isDisponivel()); // true
console.log(livro3.isDisponivel()); // true

// Verifica multa pendente
console.log(usuario1.temMultaPendente); // false
console.log(usuario2.temMultaPendente); // true
console.log(usuario3.temMultaPendente); // false

// Verifica idade para livros "Adulto"
function podeComprarLivro(livro, usuario) {
    if (livro.categoria === "Adulto" && usuario.idade < 18) {
        return false;
    }
    return true;
}

console.log(podeComprarLivro(livro2, usuario1)); // true
console.log(podeComprarLivro(livro2, { nome: "Pedro", idade: 16 })); // false

// Verifica limite de livros
function podeEmprestar(usuario) {
    return usuario.quantidadeLivrosPossuidos < 3;
}

console.log(podeEmprestar(usuario1)); // false
console.log(podeEmprestar(usuario3)); // true


// Cálculo de Multa e Relatório Final

const diasAtraso = 7;
const valorPorDia = 2.50;
const valorDaMulta = diasAtraso * valorPorDia;

const nomeUsuario = "Carlos";
const tituloLivro = "Mistério na Biblioteca";

console.log(`
Relatório de Empréstimo:

Usuário: ${nomeUsuario}
Livro: ${tituloLivro}
Dias de atraso: ${diasAtraso} dias
Valor da multa: R$ ${valorDaMulta.toFixed(2)}
`);

// Verifica se usuário pode alugar o livro

let podeAlugar = livro1.isDisponivel() && !usuario1.temMultaPendente && usuario1.quantidadeLivrosPossuidos < 3;
console.log("Pode alugar:", podeAlugar);

//Escopo de Bloco
let mensagemSecreta = "Acesso ao Setor Raro"
console.log(mensagemSecreta);

if (true) {
    let mensagemSecreta = "Acesso ao Setor Comum";
    console.log(mensagemSecreta);
}