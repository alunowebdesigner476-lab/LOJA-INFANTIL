// ===============================
// CARRINHO
// ===============================

let carrinho = [];


// Adicionar produto
function adicionarCarrinho(nome, preco) {

    const produtoExistente = carrinho.find(
        produto => produto.nome === nome
    );

    if (produtoExistente) {

        produtoExistente.quantidade++;

    } else {

        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: 1
        });

    }

    atualizarCarrinho();

    abrirCarrinho();
}


// Atualizar carrinho
function atualizarCarrinho() {

    const cartItems = document.getElementById("cartItems");
    const contador = document.getElementById("contadorCarrinho");
    const totalElemento = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let quantidadeTotal = 0;
    let valorTotal = 0;


    if (carrinho.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Seu carrinho está vazio.
            </p>
        `;

    }


    carrinho.forEach((produto, index) => {

        quantidadeTotal += produto.quantidade;

        valorTotal += produto.preco * produto.quantidade;


        const item = document.createElement("div");

        item.classList.add("cart-item");

        item.innerHTML = `

            <div>

                <h4>${produto.nome}</h4>

                <p>
                    ${produto.quantidade}x
                    R$ ${produto.preco.toFixed(2).replace(".", ",")}
                </p>

            </div>

            <button
                class="remove-item"
                onclick="removerProduto(${index})">
                ×
            </button>

        `;

        cartItems.appendChild(item);

    });


    contador.textContent = quantidadeTotal;

    totalElemento.textContent =
        "R$ " +
        valorTotal.toFixed(2).replace(".", ",");

}


// Remover produto
function removerProduto(index) {

    if (carrinho[index].quantidade > 1) {

        carrinho[index].quantidade--;

    } else {

        carrinho.splice(index, 1);

    }

    atualizarCarrinho();
}


// Abrir carrinho
function abrirCarrinho() {

    document
        .getElementById("cart")
        .classList.add("show");

    document
        .getElementById("cartOverlay")
        .classList.add("show");

}


// Fechar carrinho
function fecharCarrinho() {

    document
        .getElementById("cart")
        .classList.remove("show");

    document
        .getElementById("cartOverlay")
        .classList.remove("show");

}


// ===============================
// FINALIZAR PEDIDO
// ===============================

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }


    let mensagem = "Olá! Gostaria de fazer um pedido:%0A%0A";

    let total = 0;


    carrinho.forEach(produto => {

        const subtotal =
            produto.preco * produto.quantidade;

        total += subtotal;

        mensagem +=
            `• ${produto.nome} - ${produto.quantidade}x - R$ ${subtotal.toFixed(2).replace(".", ",")}%0A`;

    });


    mensagem +=
        `%0A*Total: R$ ${total.toFixed(2).replace(".", ",")}*`;


    // TROQUE PELO NÚMERO DA LOJA
    const telefone = "5592999999999";


    const url =
        `https://wa.me/${telefone}?text=${mensagem}`;


    window.open(url, "_blank");

}


// ===============================
// FILTRO DE PRODUTOS
// ===============================

function filtrarProdutos(categoria, botao) {

    const produtos =
        document.querySelectorAll(".product-card");


    const botoes =
        document.querySelectorAll(".filter");


    // Remove active dos botões
    botoes.forEach(btn => {

        btn.classList.remove("active");

    });


    // Ativa botão escolhido
    botao.classList.add("active");


    // Filtra produtos
    produtos.forEach(produto => {

        if (
            categoria === "todos" ||
            produto.dataset.category === categoria
        ) {

            produto.style.display = "block";

        } else {

            produto.style.display = "none";

        }

    });

}


// ===============================
// ANIMAÇÃO AO ROLAR
// ===============================

const elementos =
    document.querySelectorAll(".product-card");


const observador =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


elementos.forEach(elemento => {

    elemento.style.opacity = "0";

    elemento.style.transform =
        "translateY(25px)";

    elemento.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observador.observe(elemento);

});