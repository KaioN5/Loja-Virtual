export function inicializarCarrinho() {
    const carrinho = document.getElementById("carrinho");
    const botaoFecharCarrinho = document.getElementById("fechar-carrinho");
    const botaoAbrirCarrinho = document.getElementById("abrir-carrinho");
    const containerProdutosCarrinho = document.getElementById("produtos-carrinho");
    const precoTotal = document.getElementById("preco-total");

    if (
        !carrinho ||
        !botaoFecharCarrinho ||
        !botaoAbrirCarrinho ||
        !containerProdutosCarrinho ||
        !precoTotal
    ) {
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

    let total = 0;
    const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    return (produto) => {
        containerProdutosCarrinho.insertAdjacentHTML(
            "beforeend",
            `
                <article class="flex items-center gap-4 rounded-lg bg-slate-100 p-2">
                    <img src="./assets/img/${produto.imagem}" alt="${produto.nome}" class="h-24 rounded-lg">
                    <div class="py-2">
                        <p class="text-sm text-slate-900">${produto.nome}</p>
                        <p class="text-lg text-green-700">${formatadorMoeda.format(produto.preco)}</p>
                    </div>
                </article>
            `,
        );

        total += produto.preco;
        precoTotal.textContent = `Total: ${formatadorMoeda.format(total)}`;
    };
}