class CartPage {

  locators = {
    productsList: () => cy.get('.list-item'),
    finalizeButton: () => cy.contains('button', 'Total'),
    deleteButtons: () => cy.get('.list-item:visible button[aria-label*="Remove"]') 
  };

  obterProdutosDoCarrinho() {
    return this.locators.productsList().filter(':visible');
  }

  buscarProdutoPorNome(nomeProduto) {
    return cy.get('.list-item:visible').contains(nomeProduto);
  }

  excluirPrimeiroItem() {
    this.locators.productsList()
      .filter(':visible')
      .should('have.length.at.least', 1);
    
    this.locators.deleteButtons()
      .first()
      .click({ force: false }); 
  }

  avancarParaCheckout() {
    this.locators.finalizeButton()
      .should('be.visible')
      .click();
  }
}

export default CartPage;