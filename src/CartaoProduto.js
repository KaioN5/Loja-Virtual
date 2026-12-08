import { catalogo } from "./utilidades.js";

export function inicializarCatalogo(adicionarAoCarrinho) {
    const containerProdutos = document.getElementById("container-produtos");

    if (!containerProdutos) {
        throw new Error("Não foi possível inicializar o catálogo de produtos.");
    }

    containerProdutos.innerHTML = catalogo
        .map(
            (produto) => `
                <article id="card-produto-${produto.id}" class="w-48 overflow-hidden rounded-lg flex flex-col p-2 justify-between group bg-white shadow-slate-400 rounded-lg">
                    <img
                        class="h-[300px] w-full rounded object-cover group-hover:scale-110 duration-300 rounded-lg"
                        src="./assets/img/${produto.imagem}"
                        alt="${produto.nome}"
                    />
                    <p class="mt-3 text-sm text-slate-500">${produto.marca}</p>
                    <p class="mt-1 min-h-12 font-medium text-slate-900">${produto.nome}</p>
                    <p class="mt-2 font-semibold text-green-700">R$ ${produto.preco}</p>
                    <button class="mt-3 rounded bg-indigo-950 px-3 py-2 text-white hover:bg-indigo-800" type="button" data-produto-id="${produto.id}" aria-label="Adicionar ${produto.nome} ao carrinho">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </article>
            `,
        )
        .join("");

    containerProdutos.querySelectorAll("[data-produto-id]").forEach((botao) => {
        botao.addEventListener("click", () => {
            const produto = catalogo.find(
                (item) => item.id === Number(botao.dataset.produtoId),
            );

            if (!produto) {
                throw new Error("Não foi possível encontrar o produto selecionado.");
            }

            adicionarAoCarrinho(produto);
        });
    });
}