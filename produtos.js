const perfil = document.getElementById("simbolo3");

    if (localStorage.getItem("logado") === "true") {

        perfil.src = "imagens/eu.jpg";
        link.href= "comprar.html";

    }
let contador = 0;

    const elementoValor = document.getElementById("painel");
    const MAX_PRODUTOS = 99;
    function aumentar() {
      contador++;
      if (contador > MAX_PRODUTOS) {
        contador = 0;
      }
      elementoValor.textContent = contador;
    }

    function diminuir() {
      contador--;
      if (contador < 0) {
        contador = MAX_PRODUTOS;
      }
      elementoValor.textContent = contador;
    }
    function adicionarCarrinho(){
      document.getElementById("carrinho").disabled = true;
      document.getElementById("retirar").disabled = false;
    }
    function retirarCarrinho(){
      document.getElementById("retirar").disabled = true;
      document.getElementById("carrinho").disabled = false;
    }function compra(i){
      localStorage.setItem("compra",i);

      windows.location.href = "comprar.html";
    }