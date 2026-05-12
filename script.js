const botoes = document.querySelectorAll(".botao");

// Loop para adicionar evento de clique em cada botão
for (let i = 0; i < botoes.length; i++) {
  botoes[i].onclick = function () {
    // Remove a classe "ativo" de todos os botões
    for (let j = 0; j < botoes.length; j++) {
      botoes[j].classList.remove("ativo");
    }
    // Adiciona "ativo" apenas ao botão clicado
    botoes[i].classList.add("ativo");
  };
}

// Exemplos de loops
for (var i = 1; i <= 5; i++) {
  console.log(i);
}

for (var i = 0; i <= 10; i += 2) {
  console.log(i);
}

var frutas = ["Maçã", "Banana", "Laranja", "Pera"];
for (var i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
}

// Função para calcular tempo até um objetivo
function calculaTempo(tempoObjetivo) {
  let tempoAtual = new Date();
  let tempoFinal = tempoObjetivo - tempoAtual;
  let segundos = Math.floor(tempoFinal / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);
  return (
    dias +
    " dias " +
    horas +
    " horas " +
    minutos +
    " minutos " +
    segundos +
    " segundos"
  );
}

// Concatenar nome e sobrenome
let nome = "João";
let sobrenome = "Silva";
let nomeCompleto = nome + " " + sobrenome;

console.log(nomeCompleto); // Saída: "João Silva"
