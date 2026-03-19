let { 
    criarCliente,
    cadastrarPet,
    criarProduto,
    adicionarCarrinho,
    removerCarrinho,
    calcularTotal,
    finalizarCompra,
    getCarrinho
} = window.petshop

// CLIENTE

function criarClienteUI(){
    try{
        criarCliente(clienteNome.value, clienteEmail.value, clienteVip.checked)
        renderClientes()
    }catch(e){
        alert(e.message)
    }
}

function renderClientes(){
    listaClientes.innerHTML=""
}

// PET

function cadastrarPetUI(){
    try{
        cadastrarPet(petNome.value, petTipo.value, parseInt(petIdade.value))
        renderPets()
    }catch(e){
        alert(e.message)
    }
}

function renderPets(){
    listaPets.innerHTML=""
}

// PRODUTOS

function criarProdutoUI(){
    try{
        criarProduto(produtoNome.value, parseFloat(produtoPreco.value))
        renderProdutos()
    }catch(e){
        alert(e.message)
    }
}

function renderProdutos(){
    listaProdutos.innerHTML=""
    produtoSelect.innerHTML=""
}

// CARRINHO

function adicionarCarrinhoUI(){
    try{
        let p = window.petshop.produtos[produtoSelect.value]
        adicionarCarrinho(p)
        renderCarrinho()
    }catch(e){
        alert(e.message)
    }
}

function removerCarrinhoUI(){
    removerCarrinho()
    renderCarrinho()
}

function renderCarrinho(){
    listaCarrinho.innerHTML=""

    getCarrinho().forEach(p=>{
        let li=document.createElement("li")
        li.innerText=p.nome+" - "+p.preco
        listaCarrinho.appendChild(li)
    })

    total.innerText = calcularTotal()
}

// FINALIZAR

function finalizarCompraUI(){
    alert("Compra finalizada: "+finalizarCompra())
    renderCarrinho()
}

// CARROSSEL (mantém igual)

let slideIndex = 0

function nextSlide(){
    slideIndex++
    updateSlide()
}

function prevSlide(){
    slideIndex--
    updateSlide()
}

function updateSlide(){
    const slides = document.querySelector(".slides")
    const total = document.querySelectorAll(".slide").length

    if(slideIndex >= total) slideIndex = 0
    if(slideIndex < 0) slideIndex = total - 1

    slides.style.transform = "translateX(-" + slideIndex * 100 + "%)"
}

setInterval(nextSlide,4000)