const btnAdicionar = document.getElementById('adicionar');
const container = document.getElementById('cardsContainer');

btnAdicionar.addEventListener('click', () => {
  const nome = document.getElementById('nome').value;
  const descricao = document.getElementById('descricao').value;
  const imagem = document.getElementById('imagem').value;

  if (nome === '' || descricao === '' || imagem === '') {
    alert('Preencha todos os campos!');
    return;
  }

  const card = document.createElement('div');
  card.classList.add('card');

  card.innerHTML = `
    <img src="${imagem}" alt="Imagem">
    <h3>${nome}</h3>
    <p>${descricao}</p>
    <button class="remover">Remover</button>
  `;

  container.appendChild(card);

  // Limpar os campos
  document.getElementById('nome').value = '';
  document.getElementById('descricao').value = '';
  document.getElementById('imagem').value = '';

  // Evento de remover
  card.querySelector('.remover').addEventListener('click', () => {
    card.remove();
  });
});