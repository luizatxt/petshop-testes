let clientes = []
let pets = []
let produtos = []
let carrinho = []

// CLIENTE
function criarCliente(nome, email, vip=false){
    if(nome === "") throw new Error("Nome inválido")
    if(!email.includes("@")) throw new Error("Email inválido")

    const cliente = { nome, email, vip }
    clientes.push(cliente)
    return cliente
}

// PET
function cadastrarPet(nome, tipo, idade){
    if(nome === "") throw new Error("Pet precisa de nome")
    if(!tipo) throw new Error("Tipo obrigatório")
    if(isNaN(idade)) throw new Error("Idade inválida")

    const pet = { nome, tipo, idade }
    pets.push(pet)
    return pet
}

// PRODUTO
function criarProduto(nome, preco){
    if(!nome) throw new Error("Nome obrigatório")
    if(preco <= 0) throw new Error("Preço inválido")

    const produto = { nome, preco }
    produtos.push(produto)
    return produto
}

// CARRINHO
function adicionarCarrinho(produto){
    if(!produto || produto.preco <= 0) throw new Error("Produto inválido")
    carrinho.push(produto)
}

function removerCarrinho(){
    carrinho.shift()
}

function calcularTotal(cliente = null){
    let total = carrinho.reduce((s,p)=>s+p.preco,0)

    if(total > 100) total *= 0.9
    if(cliente && cliente.vip) total *= 0.85

    return Number(total.toFixed(2))
}

function finalizarCompra(){
    const total = calcularTotal()
    carrinho = []
    return total
}

function getCarrinho(){
    return carrinho
}

function reset(){
    clientes=[]
    pets=[]
    produtos=[]
    carrinho=[]
}

// EXPORT PARA JEST
if(typeof module !== "undefined"){
    module.exports = {
        criarCliente,
        cadastrarPet,
        criarProduto,
        adicionarCarrinho,
        removerCarrinho,
        calcularTotal,
        finalizarCompra,
        getCarrinho,
        reset
    }
}

// EXPORT PARA HTML
if(typeof window !== "undefined"){
    window.petshop = {
        criarCliente,
        cadastrarPet,
        criarProduto,
        adicionarCarrinho,
        removerCarrinho,
        calcularTotal,
        finalizarCompra,
        getCarrinho,
        produtos
    }
}