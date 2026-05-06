document.addEventListener("DOMContentLoaded", function () {
  const inputItem = document.getElementById("input-item");
  const addButton = document.getElementById("adicionar-item");
  const listaDeCompras = document.getElementById("lista-de-compras");

  addButton.addEventListener("click", function () {
    const itemText = inputItem.value.trim();

    if (itemText === "") {
      alert("Por favor, digite um item para adicionar.");
      return;
    }

    // Criando elementos para o novo item
    const li = document.createElement("li");
    const divContainer = document.createElement("div");
    divContainer.classList.add("lista-item-container");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const itemParagraph = document.createElement("p");
    itemParagraph.textContent = itemText;

    // Data e hora
    const dataHora = new Date();
    const dataFormatada = dataHora.toLocaleDateString("pt-BR");
    const horaFormatada = dataHora.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const dataParagraph = document.createElement("p");
    dataParagraph.classList.add("texto-data");
    dataParagraph.textContent = `${dataFormatada} às ${horaFormatada}`;

    // Botão de editar
    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "✏️";
    botaoEditar.title = "Editar item";
    botaoEditar.addEventListener("click", () => {
      const novoTexto = prompt("Editar item:", itemParagraph.textContent);
      if (novoTexto && novoTexto.trim() !== "") {
        itemParagraph.textContent = novoTexto.trim();
      }
    });

    // Botão de remover
    const botaoRemover = document.createElement("button");
    botaoRemover.textContent = "❌";
    botaoRemover.title = "Remover item";
    botaoRemover.addEventListener("click", () => {
      listaDeCompras.removeChild(li);
    });

    // Montagem final
    divContainer.appendChild(checkbox);
    divContainer.appendChild(itemParagraph);
    divContainer.appendChild(botaoEditar);
    divContainer.appendChild(botaoRemover);

    li.appendChild(divContainer);
    li.appendChild(dataParagraph);
    listaDeCompras.appendChild(li);

    inputItem.value = "";
  });
});