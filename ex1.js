function clique(){
    alert("voce clicou no botão")
    document.body.style.backgroundColor = "blue"
}

function entrar(){
    alert(" voce esta dentro da area do quadrado")
}

function move(event){
  var x = event.clientX;
  var y = event.clientX;
  document.getElementById("move").textContent =
  " A posição x " + x + "a posição y " + y ;
}
