class CheckoutPage {

  seletores = {
    campoNome: () => cy.get('#name'),
    campoEmail: () => cy.get('#email'),
    botaoConfirmar: () => cy.get('#submit-payment'), 
    mensagemConfirmacao: () => cy.contains('Thanks for your purchase') 
  };

  preencherDadosPagamento(nome, email) {
    this.seletores.campoNome()
      .should('be.visible')
      .type(nome);

    this.seletores.campoEmail()
      .should('be.visible')
      .type(email);
  }

  confirmarPagamento() {
    this.seletores.botaoConfirmar()
      .should('be.visible')
      .click();
  }

  obterMensagemSucesso() {
    return this.seletores.mensagemConfirmacao();
  }
}

export default CheckoutPage;