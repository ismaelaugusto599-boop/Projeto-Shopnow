const totalProdutos = 9;
const compraSelecionada = Number(localStorage.getItem("compra"));
const indiceAtivo =
  Number.isInteger(compraSelecionada) &&
  compraSelecionada >= 0 &&
  compraSelecionada < totalProdutos
    ? compraSelecionada
    : 0;

for (let i = 0; i < totalProdutos; i++) {
  const produtoEl = document.getElementById(`produto${i + 1}`);
  if (produtoEl) {
    const estaVisivel = i === indiceAtivo ? "true" : "false";
    produtoEl.setAttribute("visivel", estaVisivel);
  }
}

const botao = document.getElementById("botao-copiar");
const textoElemento = document.getElementById("texto-para-copiar");

if (botao && textoElemento) {
  botao.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(textoElemento.innerText);
      botao.innerText = "Copiado!";
    } catch (erro) {
      console.error("Erro ao copiar:", erro);
    }
  });
}