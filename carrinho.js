
let contador = 1;
let contador1 = 1;

const elementoValor1 = document.getElementById("painel1");
const elementoValor2 = document.getElementById("painel2");
const MAX_PRODUTOS = 99;

const produto1 = document.getElementById("produto1");
const produto2 = document.getElementById("produto2");
const aviso = document.getElementById("aviso");
const botão = document.getElementById("botao");

const texto1 = document.getElementById("preço1").textContent;
const num1 = Number(texto1.replace("R$", "").replace(",", ".").trim());

const texto2 = document.getElementById("preço2").textContent;
const num2 = Number(texto2.replace("R$", "").replace(",", ".").trim());

function calcularPreco() {
  const result = ((num1 * contador) + (num2 * contador1))
    .toFixed(2)
    .replace(".", ",");

  document.getElementById("resultado").textContent = "R$ " + result;
  document.getElementById("resultado1").textContent = "R$ " + result;
}

function aumentar(i) {
  if (i === 0) {
    if (produto1.getAttribute("apagar") === "true") {
      return;
    }

    contador++;

    if (contador > MAX_PRODUTOS) {
      contador = 1;
    }

    elementoValor1.textContent = contador;

  } else if (i === 1) {
    if (produto2.getAttribute("apagar") === "true") {
      return;
    }

    contador1++;

    if (contador1 > MAX_PRODUTOS) {
      contador1 = 1;
    }

    elementoValor2.textContent = contador1;
  }

  calcularPreco();
  calcularProdutos();
}

function diminuir(i) {
  if (i === 0) {
    if (produto1.getAttribute("apagar") === "true") {
      return;
    }

    contador--;

    if (contador < 1) {
      contador = MAX_PRODUTOS;
    }

    elementoValor1.textContent = contador;

  } else if (i === 1) {
    if (produto2.getAttribute("apagar") === "true") {
      return;
    }

    contador1--;

    if (contador1 < 1) {
      contador1 = MAX_PRODUTOS;
    }

    elementoValor2.textContent = contador1;
  }

  calcularPreco();
  calcularProdutos();
}


function excluir(i) {
  if (i === 0) {
    produto1.setAttribute("apagar", "true");

    contador = 0;
    elementoValor1.textContent = 0;

  } else if (i === 1) {
    produto2.setAttribute("apagar", "true");

    contador1 = 0;
    elementoValor2.textContent = 0;
  }

  if (
    produto1.getAttribute("apagar") === "true" &&
    produto2.getAttribute("apagar") === "true"
  ) {
    aviso.setAttribute("apagar", "false");
    botão.setAttribute("apagar", "true");
  } else {
    aviso.setAttribute("apagar", "true");
    botão.setAttribute("apagar", "false");
  }
  calcularPreco();
  calcularProdutos()
}
function calcularProdutos(){
  let contadordeitems = contador + contador1;
  const Numero = document.getElementById("cprodutos");
  Numero.textContent = contadordeitems;
}

calcularProdutos();
calcularPreco();
