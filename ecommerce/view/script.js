const produtos = [
    {
        id: 1,
        nome: "Pato Willy Wonka",
        preco: 490.90,
        imagem: "../imagens/patowillywonka.jpg"
    },
    {
        id: 2,
        nome: "Pato Dracula",
        preco: 150.90,
        imagem: "../imagens/patodracula.jpeg"
    },
    {
        id: 3,
        nome: "Pato Hatsune Miku",
        preco: 299.90,
        imagem: "../imagens/patohatsunemiku.jpg"
    },
    {
        id: 4,
        nome: "Pato Grinch",
        preco: 39.90,
        imagem: "../imagens/patogrinch.jpg"
    },
    {
        id: 5,
        nome: "Pato Batman",
        preco: 249.90,
        imagem: "../imagens/patobatman.jpg"
    },
    {
        id: 6,
        nome: "Pato Levi",
        preco: 190.90,
        imagem: "../imagens/patolevi.jpg"
    },
    {
        id: 7,
        nome: "Pato Papai Noel",
        preco: 89.90,
        imagem: "../imagens/patopapainoel.jpg"
    },
    {
        id: 8,
        nome: "Pato Gandalf",
        preco: 179.90,
        imagem: "../imagens/patogandalf.jpg"
    },
    {
        id: 9,
        nome: "Pato Valak",
        preco: 399.90,
        imagem: "../imagens/patovalak.jpg"
    },
    {
        id: 10,
        nome: "Pato Ghost",
        preco: 129.90,
        imagem: "../imagens/patoghost.jpg"
    }
];

let carrinho = [];

function carregarProdutos() {
    const listaProdutos = document.getElementById("lista-produtos");

    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto) {
        listaProdutos.innerHTML += `
        <div class="produto">
            <img src="${produto.imagem}" alt="${produto.nome}">
            
            <h3>${produto.nome}</h3>

            <p>R$ ${produto.preco.toFixed(2)}</p>

            <button onclick="adicionarAoCarrinho(${produto.id})">
                Adicionar ao carrinho
            </button>
        </div>`;
    });
}

function adicionarAoCarrinho(idProduto) {

    const produtoEncontrado = produtos.find(function(produto) {
        return produto.id === idProduto;
    });

    const itemNoCarrinho = carrinho.find(function(item) {
        return item.id === idProduto;
    });

    if (itemNoCarrinho) {

        itemNoCarrinho.quantidade++;

    } else {

        carrinho.push({
            id: produtoEncontrado.id,
            nome: produtoEncontrado.nome,
            preco: produtoEncontrado.preco,
            quantidade: 1
        });
    }

    mostrarCarrinho();
}

function mostrarCarrinho() {

    document.getElementById("area-produtos")
        .classList.add("oculto");

    document.getElementById("area-carrinho")
        .classList.remove("oculto");

    renderizarCarrinho();
}

function mostrarProdutos() {

    document.getElementById("area-carrinho")
        .classList.add("oculto");

    document.getElementById("area-produtos")
        .classList.remove("oculto");
}

function renderizarCarrinho() {

    const listaCarrinho = document.getElementById("lista-carrinho");

    listaCarrinho.innerHTML = "";

    if (carrinho.length === 0) {

        listaCarrinho.innerHTML =
            "<p>O carrinho está vazio.</p>";
    }

    carrinho.forEach(function(item) {

        listaCarrinho.innerHTML += `
        <div class="item-carrinho">

            <div>
                <h3>${item.nome}</h3>

                <p>Preço: R$ ${item.preco.toFixed(2)}</p>

                <p>Quantidade: ${item.quantidade}</p>

                <p>
                    Subtotal: R$ 
                    ${(item.preco * item.quantidade).toFixed(2)}
                </p>
            </div>

            <div class="controles">

                <button onclick="diminuirQuantidade(${item.id})">
                    -
                </button>

                <button onclick="aumentarQuantidade(${item.id})">
                    +
                </button>

                <button 
                    class="btn-remover"
                    onclick="removeProduto(${item.id})"
                >
                    Remover
                </button>

            </div>

        </div>`;
    });

    atualizarTotal();
}

function aumentarQuantidade(idProduto) {

    const item = carrinho.find(function(produto) {
        return produto.id === idProduto;
    });

    if (item) {
        item.quantidade++;
    }

    renderizarCarrinho();
}

function diminuirQuantidade(idProduto) {

    const item = carrinho.find(function(produto) {
        return produto.id === idProduto;
    });

    if (!item) return;

    if (item.quantidade > 1) {

        item.quantidade--;

    } else {

        removeProduto(idProduto);
        return;
    }

    renderizarCarrinho();
}

function removeProduto(idProduto) {

    carrinho = carrinho.filter(function(item) {
        return item.id !== idProduto;
    });

    renderizarCarrinho();
}

function atualizarTotal() {

    const total = carrinho.reduce(function(soma, item) {

        return soma + (item.preco * item.quantidade);

    }, 0);

    document.getElementById("total").innerText =
        "Total: R$ " + total.toFixed(2);
}

function finalizarCompra() {

    if (carrinho.length === 0) {

        alert("O carrinho está vazio!");
        return;
    }

    alert("Compra finalizada com sucesso!");

    carrinho = [];

    renderizarCarrinho();
}

carregarProdutos();

