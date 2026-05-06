// Espera o carregamento completo da página antes de executar o código
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona o tabuleiro e as células do jogo
  const tabuleiro = document.getElementById("tabuleiro");
  const celulas = document.querySelectorAll(".celula");

  // Seleciona o elemento onde será exibido o status do jogo
  const textoStatus = document.getElementById("status");

  // ADICIONADO PARA O DESAFIO 2: PLACAR
  const placarXElemento = document.getElementById("placarX");
  const placarOElemento = document.getElementById("placarO");
  let placarX = 0;
  let placarO = 0;
  // FIM DA ADIÇÃO

  // Define o jogador que começa o jogo
  let jogadorAtual = "X";

  // Cria um array que representa o estado atual do jogo (vazio no início)
  let estadoJogo = ["", "", "", "", "", "", "", "", ""];

  // ADICIONADO PARA A TAREFA BÔNUS E DESAFIO 1
  let jogoAtivo = true; // Variável para controlar se o jogo está ativo ou finalizado
  // FIM DA ADIÇÃO

  // Define todas as combinações possíveis para vencer
  const condicoesVitoria = [
    [0, 1, 2], // Linha superior
    [3, 4, 5], // Linha do meio
    [6, 7, 8], // Linha inferior
    [0, 3, 6], // Coluna esquerda
    [1, 4, 7], // Coluna central
    [2, 5, 8], // Coluna direita
    [0, 4, 8], // Diagonal principal
    [2, 4, 6], // Diagonal secundária
  ];

  // Função que trata o clique em uma célula
  function lidarComClique(evento) {
    const celula = evento.target; // Qual célula foi clicada
    const indice = celula.getAttribute("data-indice"); // Qual posição no array

    // Se a célula já foi preenchida ou se o jogo acabou, não faz nada
    if (estadoJogo[indice] !== "" || !jogoAtivo) return;

    // Marca a jogada no array e na interface
    estadoJogo[indice] = jogadorAtual;
    celula.textContent = jogadorAtual;

    verificarFimDeJogo();
  }

  function verificarFimDeJogo() {
    const combinacaoVencedora = verificarVencedor(); // MODIFICADO PARA A TAREFA BÔNUS

    if (combinacaoVencedora) {
      textoStatus.textContent = `Jogador ${jogadorAtual} venceu!`;

      // ADICIONADO PARA O DESAFIO 2: PLACAR
      if (jogadorAtual === "X") {
        placarX++;
        placarXElemento.textContent = placarX;
      } else {
        placarO++;
        placarOElemento.textContent = placarO;
      }
      // FIM DA ADIÇÃO

      // ADICIONADO PARA A TAREFA BÔNUS: DESTAQUE VISUAL
      combinacaoVencedora.forEach((indice) => {
        document
          .querySelector(`.celula[data-indice='${indice}']`)
          .classList.add("vencedora");
      });
      // FIM DA ADIÇÃO

      jogoAtivo = false;
      return;
    }

    // ADICIONADO PARA O DESAFIO 1: EMPATE
    const empate = !estadoJogo.includes("");
    if (empate) {
      textoStatus.textContent = "Deu velha!";
      jogoAtivo = false;
      return;
    }
    // FIM DA ADIÇÃO

    // Alterna para o outro jogador
    jogadorAtual = jogadorAtual === "X" ? "O" : "X";
    textoStatus.textContent = `Vez do jogador ${jogadorAtual}`;
  }

  // Função que verifica se alguma condição de vitória foi atendida
  // MODIFICADA PARA A TAREFA BÔNUS
  function verificarVencedor() {
    for (let i = 0; i < condicoesVitoria.length; i++) {
      const condicao = condicoesVitoria[i];
      const [a, b, c] = condicao;

      if (
        estadoJogo[a] &&
        estadoJogo[a] === estadoJogo[b] &&
        estadoJogo[a] === estadoJogo[c]
      ) {
        return condicao; // Retorna a combinação vencedora
      }
    }
    return null; // Retorna nulo se não houver vencedor
  }

  // Função que reinicia o jogo para jogar novamente
  function reiniciarJogo() {
    estadoJogo = ["", "", "", "", "", "", "", "", ""]; // Limpa o estado
    jogadorAtual = "X"; // Reseta para o jogador X
    textoStatus.textContent = "Vez do jogador X"; // Atualiza mensagem
    jogoAtivo = true; // Reativa o jogo

    celulas.forEach((celula) => {
      celula.textContent = "";

      // ADICIONADO PARA A TAREFA BÔNUS: DESTAQUE VISUAL
      celula.classList.remove("vencedora"); // Remove a classe de destaque
      // FIM DA ADIÇÃO
    });
  }

  // Adiciona o evento de clique a cada célula
  celulas.forEach((celula) => celula.addEventListener("click", lidarComClique));

  // Adiciona o evento de clique ao botão de reiniciar
  document.getElementById("reiniciar").addEventListener("click", reiniciarJogo);
});
