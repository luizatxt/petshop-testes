const {
    criarCliente,
    cadastrarPet,
    criarProduto,
    adicionarCarrinho,
    removerCarrinho,
    calcularTotal,
    finalizarCompra,
    getCarrinho,
    reset
} = require("./petshop")

beforeEach(() => reset())

// ================= CLIENTES =================

describe("Testes de Cliente", () => {

    test("Deve permitir criar cliente com nome válido", () => {
        const cliente = criarCliente("Ana", "ana@email.com")
        expect(cliente.nome).toBe("Ana")
    })

    test("Não deve permitir cliente com nome vazio", () => {
        expect(() => criarCliente("", "email@email.com")).toThrow()
    })

    test("Deve permitir cadastrar cliente com email válido", () => {
        const cliente = criarCliente("Ana", "ana@email.com")
        expect(cliente.email).toContain("@")
    })

    test("Não deve permitir email inválido", () => {
        expect(() => criarCliente("Ana", "email")).toThrow()
    })

    test("Deve permitir marcar cliente como VIP", () => {
        const cliente = criarCliente("Ana", "ana@email.com", true)
        expect(cliente.vip).toBe(true)
    })

})

// ================= PET =================

describe("Testes de Pet", () => {

    test("Deve permitir cadastrar um pet", () => {
        const pet = cadastrarPet("Rex", "cachorro", 2)
        expect(pet.nome).toBe("Rex")
    })

    test("Pet deve possuir nome obrigatório", () => {
        expect(() => cadastrarPet("", "cachorro", 2)).toThrow()
    })

    test("Pet deve possuir tipo", () => {
        const pet = cadastrarPet("Rex", "cachorro", 2)
        expect(pet.tipo).toBe("cachorro")
    })

    test("Pet deve possuir idade válida", () => {
        expect(() => cadastrarPet("Rex", "cachorro", "abc")).toThrow()
    })

})

// ================= PRODUTOS =================

describe("Testes de Produto", () => {

    test("Deve permitir criar produto com nome", () => {
        const produto = criarProduto("Ração", 50)
        expect(produto.nome).toBe("Ração")
    })

    test("Produto deve possuir preço maior que zero", () => {
        const produto = criarProduto("Ração", 10)
        expect(produto.preco).toBeGreaterThan(0)
    })

    test("Produto não pode possuir preço negativo", () => {
        expect(() => criarProduto("Ração", -10)).toThrow()
    })

})

// ================= CARRINHO =================

describe("Testes de Carrinho", () => {

    test("Deve permitir adicionar produto ao carrinho", () => {
        const p = criarProduto("Ração", 50)
        adicionarCarrinho(p)
        expect(getCarrinho().length).toBe(1)
    })

    test("Deve permitir remover produto do carrinho", () => {
        const p = criarProduto("Ração", 50)
        adicionarCarrinho(p)
        removerCarrinho()
        expect(getCarrinho().length).toBe(0)
    })

    test("Carrinho deve listar todos os produtos adicionados", () => {
        const p1 = criarProduto("Ração", 50)
        const p2 = criarProduto("Osso", 30)

        adicionarCarrinho(p1)
        adicionarCarrinho(p2)

        expect(getCarrinho().length).toBe(2)
    })

    test("Carrinho deve calcular o valor total da compra", () => {
        const p = criarProduto("Ração", 50)
        adicionarCarrinho(p)
        expect(calcularTotal()).toBe(50)
    })

})

// ================= REGRAS DE NEGÓCIO =================

describe("Testes de Regras de Negócio", () => {

    test("Compra acima de R$100 deve aplicar desconto de 10%", () => {
        const p = criarProduto("Ração", 120)
        adicionarCarrinho(p)
        expect(calcularTotal()).toBe(108)
    })

    test("Cliente VIP deve receber desconto de 15%", () => {
        const cliente = criarCliente("Ana", "ana@email.com", true)
        const p = criarProduto("Ração", 100)

        adicionarCarrinho(p)

        expect(calcularTotal(cliente)).toBe(85)
    })

    test("Carrinho não deve aceitar produto com preço igual a zero", () => {
        expect(() => criarProduto("Ração", 0)).toThrow()
    })

})

// ================= OUTROS =================

describe("Outros Testes", () => {

    test("Carrinho vazio deve retornar total igual a 0", () => {
        expect(calcularTotal()).toBe(0)
    })

    test("Ao finalizar compra o carrinho deve ser limpo", () => {
        const p = criarProduto("Ração", 50)
        adicionarCarrinho(p)

        finalizarCompra()

        expect(getCarrinho().length).toBe(0)
    })

})