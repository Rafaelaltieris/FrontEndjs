//OnMouseOver e OnMouseOut
const btn = document.getElementById("btnHover");
btn.onmouseover = () => {
  btn.style.backgroundColor = "black";
  btn.style.color = "white";
};

btn.onmouseout = () => {
  btn.style.backgroundColor = "";
  btn.style.color = "";
};

//Esse eu posso fazer antes, mas lembrar que se usar 2 eu preciso de uma função ou um handdle

//   btn.onmouseover = () => btn.style.backgroundColor = 'black';
//   btn.onmouseover = () => btn.style.color = 'white';
//   btn.onmouseout = () => btn.style.backgroundColor = '';
//   btn.onmouseout = () => btn.style.color = '';

//On Change
const select = document.getElementById("selectOption");
select.onchange = () => alert(`Você escolheu: ${select.value}`);

//OnKeyDown and OnKeyUp
const input = document.getElementById("inputKey");
input.onkeydown = (e) => alert(`Tecla pressionada: ${e.key}`);
input.onkeyup = (e) => alert(`Tecla liberada: ${e.key}`);

//OnSubmit
const form = document.getElementById("formTest");
form.onsubmit = (e) => {
  e.preventDefault();
  alert("Formulário enviado com sucesso!");
};

//On Scroll
window.onscroll = () => {
  console.log("Rolando a página...");
};



//Criando PopUp ao Scrollar uma determinada quantidade
// Função que será chamada toda vez que o usuário rolar a página
const verificarScroll = () => {
  // Verifica se o scroll vertical passou de 300 pixels
  if (window.scrollY > 300) {
    // Mostra o popup (ex: uma caixa de inscrição ou aviso)
    document.getElementById("popup").style.display = "block";

    // Mostra um overlay (fundo escurecido por trás do popup)
    document.getElementById("overlay").style.display = "block";

    // Remove o evento de scroll para não mostrar o popup mais de uma vez
    window.removeEventListener("scroll", verificarScroll);
  }
};

// Adiciona o evento de scroll à janela, para chamar a função quando o usuário rolar a página
window.addEventListener("scroll", verificarScroll);

// Função para fechar o popup e o overlay (pode ser chamada por um botão "Fechar")
function fechar() {
  document.getElementById("popup").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}

// Função chamada ao clicar no botão de envio (ex: botão "Inscrever")
function enviar() {
  // Pega o valor digitado no campo de e-mail
  const email = document.getElementById("email").value;

  // Verifica se o campo está vazio ou só tem espaços
  if (email.trim() === "") {
    alert("Por favor, insira um e-mail válido.");
  } else {
    // Se o e-mail for válido, agradece e fecha o popup
    alert(`Obrigado por se inscrever, ${email}!`);
    fechar();
  }
}