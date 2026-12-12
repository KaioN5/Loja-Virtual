export function inicializarCarrinho() {
    const carrinho = document.getElementById("carrinho");
    const botaoFecharCarrinho = document.getElementById("fechar-carrinho");
    const botaoAbrirCarrinho = document.getElementById("abrir-carrinho");
    const containerProdutosCarrinho = document.getElementById("produtos-carrinho");
    const precoTotal = document.getElementById("preco-total");
    const itensCarrinho = new Map();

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
    const atualizarTotal = () => {
        precoTotal.textContent = `Total: ${formatadorMoeda.format(total)}`;
    };

    return (produto) => {
        const itemExistente = itensCarrinho.get(produto.id);

        if (itemExistente) {
            itemExistente.quantidade += 1;
            itemExistente.elemento
                .querySelector("[data-quantidade]")
                .textContent = itemExistente.quantidade;
            total += produto.preco;
            atualizarTotal();
            return;
        }

        containerProdutosCarrinho.insertAdjacentHTML(
            "beforeend",
            `
                <article class="relative flex items-center gap-4 rounded-lg bg-slate-100 p-2 pr-16" data-produto-id="${produto.id}">
                    <img src="./assets/img/${produto.imagem}" alt="${produto.nome}" class="h-24 rounded-lg">
                    <div class="min-w-0 flex-1 py-2">
                        <p class="text-sm text-slate-900">${produto.nome}</p>
                        <p class="text-lg text-green-700">${formatadorMoeda.format(produto.preco)}</p>
                    </div>
                    <button class="self-start text-slate-500 hover:text-red-600" type="button" data-remover-produto aria-label="Remover ${produto.nome} do carrinho">
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                    <div class="absolute bottom-2 right-2 flex items-center text-slate-950 text-lg">
                        <button class="h-8 w-8 rounded border border-slate-300 hover:bg-slate-200" type="button" data-diminuir aria-label="Diminuir quantidade de ${produto.nome}">-</button>
                        <p class="mx-2 min-w-5 text-center" data-quantidade>1</p>
                        <button class="h-8 w-8 rounded border border-slate-300 hover:bg-slate-200" type="button" data-aumentar aria-label="Aumentar quantidade de ${produto.nome}">+</button>
                    </div>
                </article>
            `,
        );

        const itemCarrinho = containerProdutosCarrinho.lastElementChild;

        if (!itemCarrinho) {
            throw new Error("Não foi possível adicionar o produto ao carrinho.");
        }

        const item = {
            elemento: itemCarrinho,
            quantidade: 1,
        };

        itensCarrinho.set(produto.id, item);

        const botaoRemover = itemCarrinho.querySelector("[data-remover-produto]");
        const botaoDiminuir = itemCarrinho.querySelector("[data-diminuir]");
        const botaoAumentar = itemCarrinho.querySelector("[data-aumentar]");
        const textoQuantidade = itemCarrinho.querySelector("[data-quantidade]");

        if (!botaoRemover || !botaoDiminuir || !botaoAumentar || !textoQuantidade) {
            throw new Error("Não foi possível inicializar a remoção do produto.");
        }

        botaoRemover.addEventListener("click", () => {
            total -= produto.preco * item.quantidade;
            itemCarrinho.remove();
            itensCarrinho.delete(produto.id);
            atualizarTotal();
        });

        botaoDiminuir.addEventListener("click", () => {
            if (item.quantidade > 1) {
                item.quantidade -= 1;
                textoQuantidade.textContent = item.quantidade;
                total -= produto.preco;
                atualizarTotal();
                return;
            }

            itemCarrinho.remove();
            itensCarrinho.delete(produto.id);
            total -= produto.preco;
            atualizarTotal();
        });

        botaoAumentar.addEventListener("click", () => {
            item.quantidade += 1;
            textoQuantidade.textContent = item.quantidade;
            total += produto.preco;
            atualizarTotal();
        });

        total += produto.preco;
        atualizarTotal();
    };
}