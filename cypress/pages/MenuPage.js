class MenuPage {

  localizadores = {
    listaMenu: () => cy.get('[data-test]').first(),
    produtoCafe: (nome) => cy.get(`[data-test="${nome}"]`),
    iconeCarrinho: () => cy.get('[aria-label="Cart page"]'),
    modalPromocao: () => cy.get('.promo'),
    botaoAceitarOferta: () => cy.contains('button', 'Yes, of course!')
  };

  acessarPaginaInicial() {
    cy.visit('/');
    cy.url().should('include', 'coffee-cart.app'); 
  }

  adicionarVariasBebidas(listaDeCafes) {
    listaDeCafes.forEach((cafe) => {
      this.localizadores.produtoCafe(cafe)
        .should('be.visible')
        .click();
    });
  }

  obterModalDePromocao() {
    return this.localizadores.modalPromocao();
  }

  aceitarOfertaPromocional() {
    this.localizadores.botaoAceitarOferta()
      .should('be.visible')
      .click();

    this.localizadores.modalPromocao()
      .should('not.exist');
  }

  navegarParaCarrinho() {
    this.localizadores.iconeCarrinho()
      .should('be.visible')
      .click();
  }
}

export default MenuPage;