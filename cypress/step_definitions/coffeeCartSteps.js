import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import MenuPage from "../pages/MenuPage";
import CartPage from "../pages/CartPage";
import CheckoutPage from "../pages/CheckoutPage";

const paginaMenu = new MenuPage();
const paginaCarrinho = new CartPage();
const paginaCheckout = new CheckoutPage();

Given('que estou na tela principal do Coffee Cart', () => {
  paginaMenu.acessarPaginaInicial();
});

When('adiciono três bebidas distintas ao meu pedido', () => {
  const bebidas = [
    'Espresso',
    'Espresso_Macchiato',
    'Cappuccino'
  ];

  paginaMenu.adicionarVariasBebidas(bebidas);
});

When('aceito o cupom de desconto para o Mocha', () => {
  paginaMenu.obterModalDePromocao()
    .should('be.visible', { timeout: 10000 })
    .and('contain.text', 'Mocha for $4');

  paginaMenu.aceitarOfertaPromocional();
});

When('navego até a visualização do carrinho', () => {
  paginaMenu.navegarParaCarrinho();
});

Then('devo observar quatro produtos listados com seus respectivos valores', () => {
  // Confirma total de produtos
  paginaCarrinho.obterProdutosDoCarrinho().should('have.length', 4);
  
  // Verifica existência dos produtos
  paginaCarrinho.buscarProdutoPorNome('Espresso').should('exist');
  paginaCarrinho.buscarProdutoPorNome('Espresso Macchiato').should('exist');
  paginaCarrinho.buscarProdutoPorNome('Cappuccino').should('exist');
  paginaCarrinho.buscarProdutoPorNome('Mocha').should('exist');
  
  // Confirma valores exibidos na tela
  cy.contains('$10.00').should('be.visible'); // Espresso
  cy.contains('$12.00').should('be.visible'); // Espresso Macchiato
  cy.contains('$19.00').should('be.visible'); // Cappuccino
  cy.contains('$4.00').should('be.visible');  // Mocha em promoção
  
  // Verifica presença do total
  cy.contains('Total').should('be.visible');
});

When('excluo um dos produtos do carrinho', () => {
  paginaCarrinho.excluirPrimeiroItem();

  paginaCarrinho.obterProdutosDoCarrinho()
    .should('have.length', 3);
});

When('finalizo a compra inserindo minhas informações de pagamento', () => {
  paginaCarrinho.avancarParaCheckout();

  paginaCheckout.preencherDadosPagamento(
    'Maria Santos',
    'maria.santos@email.com'
  );

  paginaCheckout.confirmarPagamento();
});

Then('devo confirmar o recebimento da mensagem de pedido confirmado', () => {
  cy.contains('Thanks for your purchase', { timeout: 10000 })
    .should('be.visible');
});