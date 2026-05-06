function alterarTexto() {
    document.getElementById("meuTexto").textContent = "Texto modificado!";
}

function mudarCor() {
    document.body.style.backgroundColor = "lightblue";
}

function exibirAlerta() {
    alert("Você clicou no botão!");
}

function reiniciar() {
    document.getElementById("meuTexto").textContent = "Texto original.";
    document.body.style.backgroundColor = "white";
}