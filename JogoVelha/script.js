// Espera o carregamento completo da página antes de executar o código
document.addEventListener("DOMContentLoaded", () => {
  // Seleciona o tabuleiro e as células do jogo
  const tabuleiro = document.getElementById("tabuleiro");
  const celulas = document.querySelectorAll(".celula");

  // Seleciona o elemento onde será exibido o status do jogo
  const textoStatus = document.getElementById("status");

  // Define o jogador que começa o jogo
  let jogadorAtual = "X";

  // Cria um array que representa o estado atual do jogo (vazio no início)
  let estadoJogo = ["", "", "", "", "", "", "", "", ""];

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

    // Se a célula já foi preenchida ou se já houve vencedor, não faz nada
    if (estadoJogo[indice] !== "" || verificarVencedor()) return;

    // Marca a jogada no array e na interface
    estadoJogo[indice] = jogadorAtual;
    celula.textContent = jogadorAtual;

    // Verifica se houve vitória após a jogada
    if (verificarVencedor()) {
      textoStatus.textContent = `Jogador ${jogadorAtual} venceu!`;
      return;
    }

    // Alterna para o outro jogador
    jogadorAtual = jogadorAtual === "X" ? "O" : "X";
    textoStatus.textContent = `Vez do jogador ${jogadorAtual}`;
  }

  // Função que verifica se alguma condição de vitória foi atendida
  function verificarVencedor() {
    // Verifica se existe alguma combinação vencedora no jogo
    return condicoesVitoria.some((condicao) => {
      // Pega os três índices da combinação (ex: [0, 1, 2])
      const [a, b, c] = condicao;

      // Retorna true se:
      // - A posição 'a' não está vazia
      // - E as posições 'a', 'b' e 'c' têm o mesmo valor (ou seja, o mesmo jogador)
        return (
            estadoJogo[a] &&
            estadoJogo[a] === estadoJogo[b] &&
            estadoJogo[a] === estadoJogo[c]
        );
    });
  }

  // Função que reinicia o jogo para jogar novamente
  function reiniciarJogo() {
    estadoJogo = ["", "", "", "", "", "", "", "", ""]; // Limpa o estado
    jogadorAtual = "X"; // Reseta para o jogador X
    textoStatus.textContent = "Vez do jogador X"; // Atualiza mensagem
    celulas.forEach((celula) => (celula.textContent = "")); // Limpa o tabuleiro
  }

  // Adiciona o evento de clique a cada célula
  celulas.forEach((celula) => celula.addEventListener("click", lidarComClique));

  // Adiciona o evento de clique ao botão de reiniciar
  document.getElementById("reiniciar").addEventListener("click", reiniciarJogo);
});
