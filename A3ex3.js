function item () {
    let novo = document.createElement("li"); 
    novo.textContent = "Novo item"; 
    
    document.getElementById("lista").appendChild(novo);
}