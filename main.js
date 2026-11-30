import { inicializarCarrinho } from "./src/menuCarrinho.js";

const catalogo = [
    {
        id: 1,
        marca: "Zara",
        nome: "Camiseta larga com Bolsos",
        preco: 70,
        imagem: "product-1.jpg",
    },
    {
        id: 2,
        marca: "Zara",
        nome: "Casaco Reto com Lã",
        preco: 85,
        imagem: "product-2.jpg",
    },
    {
        id: 3,
        marca: "Zara",
        nome: "Jaqueta com Efeito Camurça",
        preco: 60,
        imagem: "product-3.jpg",
    },
    {
        id: 4,
        marca: "Zara",
        nome: "Sobretudo com Mescla de Lã",
        preco: 160,
        imagem: "product-4.jpg",
    },
    {
        id: 5,
        marca: "Zara",
        nome: "Camiseta larga acolchoada de veludo Cotelê",
        preco: 110,
        imagem: "product-5.jpg",
    },
    {
        id: 6,
        marca: "Zara",
        nome: "Camiseta Lã com Botões",
        preco: 170,
        imagem: "product-6.jpg",
    },
    {
        id: 7,
        marca: "Zara",
        nome: "Casaco com Botões",
        preco: 75,
        imagem: "product-7.jpg",
    },
    {
        id: 8,
        marca: "Zara",
        nome: "Colete comprido com Cinto",
        preco: 70,
        imagem: "product-8.jpg",
    },
];

const containerProdutos = document.getElementById("container-produtos");

containerProdutos.innerHTML = catalogo
    .map(
        (produto) => `
            <article id="card-produto-${produto.id}" class="w-48 overflow-hidden rounded-lg border border-indigo-500 bg-white p-3 shadow-sm">
                <img
                    class="h-[300px] w-full rounded object-cover"
                    src="./assets/img/${produto.imagem}"
                    alt="${produto.nome}"
                />
                <p class="mt-3 text-sm text-slate-500">${produto.marca}</p>
                <p class="mt-1 min-h-12 font-medium text-slate-900">${produto.nome}</p>
                <p class="mt-2 font-semibold text-indigo-950">R$ ${produto.preco}</p>
                <button class="mt-3 rounded bg-indigo-950 px-3 py-2 text-white hover:bg-indigo-800" type="button">
                    Adicionar
                </button>
            </article>
        `,
    )
    .join("");

inicializarCarrinho();
