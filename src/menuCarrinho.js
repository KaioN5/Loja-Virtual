export function inicializarCarrinho() {
    const carrinho = document.getElementById("carrinho");
    const botaoFecharCarrinho = document.getElementById("fechar-carrinho");
    const botaoAbrirCarrinho = document.getElementById("abrir-carrinho");

    if (!carrinho || !botaoFecharCarrinho || !botaoAbrirCarrinho) {
        throw new Error("Não foi possível inicializar os controles do carrinho.");
    }

    botaoAbrirCarrinho.addEventListener("click", () => {
        carrinho.classList.remove("translate-x-full");
        carrinho.classList.add("translate-x-0");
        carrinho.setAttribute("aria-hidden", "false");
        botaoAbrirCarrinho.setAttribute("aria-expanded", "true");
    });

    botaoFecharCarrinho.addEventListener("click", () => {
        carrinho.classList.remove("translate-x-0");
        carrinho.classList.add("translate-x-full");
        carrinho.setAttribute("aria-hidden", "true");
        botaoAbrirCarrinho.setAttribute("aria-expanded", "false");
    });
}