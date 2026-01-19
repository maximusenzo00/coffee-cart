# ☕ Automação E2E - Coffee Cart

Projeto de automação de testes end-to-end desenvolvido para o desafio técnico da **Academia de Testes 2026 - Accenture**.

## 📋 Sobre o Projeto

Este projeto automatiza o fluxo completo de compra na aplicação [Coffee Cart](https://coffee-cart.app/), validando desde a seleção de produtos até a finalização do pedido com aplicação de oferta promocional.

## 🛠️ Tecnologias Utilizadas

- **Cypress** - Framework de testes E2E
- **Cucumber (BDD)** - Especificação de cenários em linguagem natural
- **Page Object Model (POM)** - Padrão de design para organização do código
- **JavaScript** - Linguagem de programação

## 📂 Estrutura do Projeto

```
projeto-cypress/
├── cypress/
│   ├── e2e/
│   │   └── features/
│   │       └── coffeeCart.feature          # Cenários BDD
│   ├── pages/
│   │   ├── MenuPage.js                     # Page Object - Menu
│   │   ├── CartPage.js                     # Page Object - Carrinho
│   │   └── CheckoutPage.js                 # Page Object - Checkout
│   └── step_definitions/
│       └── coffeeCartSteps.js              # Implementação dos steps
├── cypress.config.js                        # Configuração do Cypress
├── package.json                             # Dependências do projeto
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
cd NOME_DO_REPOSITORIO
```

2. Instale as dependências:
```bash
npm install
```

### Executando os Testes

**Modo Interativo (Interface Gráfica):**
```bash
npm run cy:open
```

**Modo Headless (Terminal):**
```bash
npm run cy:run
```

## 🧪 Cenário de Teste

O projeto automatiza o seguinte fluxo:

1. ✅ Acessar a página inicial do Coffee Cart
2. ✅ Selecionar 3 tipos diferentes de café
3. ✅ Validar e aceitar oferta promocional de Mocha
4. ✅ Verificar que 4 itens estão no carrinho com valores corretos
5. ✅ Remover 1 item do carrinho
6. ✅ Realizar checkout preenchendo dados de pagamento
7. ✅ Validar mensagem de sucesso da compra

