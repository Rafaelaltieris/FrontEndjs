document.getElementById("adicionar").addEventListener("click", function() {
    let tarefaTexto = document.getElementById("tarefa").value;
    if (tarefaTexto.trim() === "") return;
    
    let li = document.createElement("li");
    li.textContent = tarefaTexto;
    
    li.addEventListener("click", function() {
        this.classList.toggle("completo");
    });
    
    document.getElementById("lista").appendChild(li);
    document.getElementById("tarefa").value = "";
});