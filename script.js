// =============================
// PORTFÓLIO - ALEXANDER R V
// =============================

// Seleciona todos os cards
const cards = document.querySelectorAll(".card");

// Percorre cada card
cards.forEach(card => {

    const botao = card.querySelector(".botao");

    botao.addEventListener("click", () => {

        // Abre ou fecha o card
        card.classList.toggle("ativo");

        // Altera o botão
        if (card.classList.contains("ativo")) {
            botao.textContent = "−";
        } else {
            botao.textContent = "+";
        }

    });

});

// =============================
// ABRIR O PRIMEIRO CARD AO CARREGAR
// =============================

window.addEventListener("load", () => {

    const primeiroCard = document.querySelector(".card");

    primeiroCard.classList.add("ativo");

    primeiroCard.querySelector(".botao").textContent = "−";

});

// =============================
// EFEITO DE APARECER AO ROLAR
// =============================

const observer = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            entrada.target.style.opacity = "1";
            entrada.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s";

    observer.observe(card);

});

// =============================
// ANO AUTOMÁTICO NO RODAPÉ
// =============================

const footer = document.querySelector("footer p");

const ano = new Date().getFullYear();

footer.innerHTML = `© ${ano} - Alexander R V`;