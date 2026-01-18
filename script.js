// Produtos da loja de tintas
const produtos = [
    {id:1, nome:"Azul Serenity", categoria:"pastel", preco:45.00, cor:"#a3cef1"},
    {id:2, nome:"Rosa Coral", categoria:"pastel", preco:48.00, cor:"#f4b6c2"},
    {id:3, nome:"Amarelo Sol", categoria:"vibrante", preco:50.00, cor:"#ffd166"},
    {id:4, nome:"Verde Floresta", categoria:"vibrante", preco:55.00, cor:"#06d6a0"},
    {id:5, nome:"Cinza Urbano", categoria:"neutra", preco:40.00, cor:"#a9a9a9"},
    {id:6, nome:"Bege Areia", categoria:"neutra", preco:42.00, cor:"#f5deb3"},
];

// Containers
const catalog = document.getElementById("catalog");
const cartContainer = document.getElementById("cartContainer");
const totalPriceEl = document.getElementById("totalPrice");

// Carrinho atual
let carrinho = [];

// Renderiza produtos
function renderizarProdutos(lista) {
    catalog.innerHTML = "";
    lista.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="color-block" style="background-color: ${prod.cor};"></div>
            <div class="product-details">
                <h3>${prod.nome}</h3>
                <p class="price">R$ ${prod.preco.toFixed(2)}</p>
                <button class="buy-btn" onclick="adicionarCarrinho(${prod.id})">Adicionar ao Carrinho</button>
            </div>
        `;
        catalog.appendChild(card);
    });
}

// Filtrar por categoria
function filtrar(categoria) {
    if(categoria === "todos") renderizarProdutos(produtos);
    else {
        const filtrados = produtos.filter(p => p.categoria === categoria);
        renderizarProdutos(filtrados);
    }
}

// Adicionar ao carrinho
function adicionarCarrinho(id) {
    const prod = produtos.find(p => p.id === id);
    carrinho.push(prod);
    atualizarCarrinho();
}

// Atualizar carrinho
function atualizarCarrinho() {
    cartContainer.innerHTML = "";
    let total = 0;
    carrinho.forEach(prod => {
        const div = document.createElement("div");
        div.className = "product-card";
        div.style.width = "150px";
        div.innerHTML = `
            <div class="color-block" style="background-color: ${prod.cor}; height: 80px;"></div>
            <p>${prod.nome}</p>
            <p>R$ ${prod.preco.toFixed(2)}</p>
        `;
        cartContainer.appendChild(div);
        total += prod.preco;
    });
    totalPriceEl.textContent = total.toFixed(2);
}

// Inicializa a loja
renderizarProdutos(produtos);
