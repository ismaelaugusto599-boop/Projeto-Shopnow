(() => {
        const carrossel = document.querySelector(".conteudo .carrossel");
        if (!carrossel) return;

        const faixa = carrossel.querySelector(".faixa");
        const slides = carrossel.querySelectorAll(".slide");
        const radios = carrossel.querySelectorAll('input[name="botao"]');
        const botaoAnterior = document.getElementById("anterior");
        const botaoProximo = document.getElementById("proximo");

        let indiceAtual = 0;

        function mostrarSlide(indice) {
          indiceAtual = (indice + slides.length) % slides.length;
          faixa.style.transform = `translateX(-${indiceAtual * (100 / slides.length)}%)`;
          radios[indiceAtual].checked = true;
        }

        function avancar() {
          mostrarSlide(indiceAtual + 1);
        }

        function voltar() {
          mostrarSlide(indiceAtual - 1);
        }

        botaoProximo.addEventListener("click", avancar);
        botaoAnterior.addEventListener("click", voltar);

        radios.forEach((radio, indice) => {
          radio.addEventListener("change", () => {
            if (radio.checked) mostrarSlide(indice);
          });
        });

        mostrarSlide(0);
        setInterval(avancar, 5000);

        
      })();

function mostrarDiv(indice) {
  const slides = document.querySelectorAll(".carrossel2 .slide2");
  if (!slides.length) return;

  slides.forEach((slide, i) => {
    slide.style.display = i === indice ? "grid" : "none";
  });
}

document.addEventListener("DOMContentLoaded", () => mostrarDiv(0));

window.onload = function() {

    const perfil = document.getElementById("simbolo3");

    if (localStorage.getItem("logado") === "true") {

        perfil.src = "imagens/eu.jpg";

    }

};