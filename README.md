# 🐶 Doguito PetShop - Testes com Jest

## 📌 Descrição

Este projeto foi desenvolvido com o objetivo de aplicar **testes unitários e de integração** utilizando o framework **Jest**, a partir de um sistema de gerenciamento de PetShop fornecido pelo professor.

O sistema permite o cadastro e gerenciamento de:

* Clientes
* Pets
* Produtos
* Carrinho de compras

---

## 🎯 Objetivo da Atividade

* Identificar problemas no código original
* Corrigir erros de validação e regras de negócio
* Separar a lógica da interface (DOM)
* Implementar testes automatizados com Jest

---

## 🛠️ Tecnologias Utilizadas

* JavaScript
* HTML5
* CSS3
* Jest
* Node.js

---

## 📁 Estrutura do Projeto

```
petshop-testes/
│
├── index.html        # Interface do sistema
├── style.css         # Estilo da aplicação
├── app.js            # Integração com o DOM
├── petshop.js        # Regras de negócio (testáveis)
├── petshop.test.js   # Testes automatizados com Jest
├── package.json      # Configuração do projeto
```

---

## 🚀 Como Executar o Projeto

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar os testes

```bash
npm test
```

---

## ✅ Testes Implementados

### 👤 Clientes

* Criar cliente com dados válidos
* Validação de nome obrigatório
* Validação de email
* Cliente VIP

### 🐾 Pets

* Cadastro de pet
* Nome obrigatório
* Tipo obrigatório
* Idade válida

### 🛍️ Produtos

* Criação de produto
* Validação de preço
* Impedir valores negativos ou zero

### 🛒 Carrinho

* Adicionar produto
* Remover produto
* Listar itens
* Calcular total

### 📊 Regras de Negócio

* Desconto de 10% para compras acima de R$100
* Desconto de 15% para clientes VIP
* Bloqueio de produtos com preço inválido

### 🔎 Outros

* Carrinho vazio retorna total 0
* Finalização limpa o carrinho

---

## 🐞 Problemas Encontrados no Código Original

* Falta de separação entre lógica e interface
* Uso de `alert()` ao invés de tratamento de erro
* Validações incompletas
* Aceitação de dados inválidos
* Ausência de regra de desconto para cliente VIP
* Funções sem retorno (não testáveis)
* Dependência direta do DOM

---

## 🔧 Melhorias Realizadas

* Refatoração do código (separação de responsabilidades)
* Implementação de tratamento de erros com `throw`
* Criação de funções puras (testáveis)
* Implementação completa das regras de negócio
* Criação de testes automatizados com Jest

---

## 📈 Resultado dos Testes

✔ 21 testes executados
✔ 21 testes aprovados

---

## 👨‍💻 Autor

Projeto desenvolvido para fins acadêmicos.

---

## 📎 Observação

Este projeto foi desenvolvido como prática de testes de software, com foco em boas práticas de desenvolvimento e qualidade de código.
