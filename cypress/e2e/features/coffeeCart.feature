# language: pt
Funcionalidade: Finalizar pedido na cafeteria online

  Como cliente da plataforma Coffee Cart
  Desejo adicionar produtos ao meu carrinho e concluir a compra
  Para garantir que o processo de checkout funcione corretamente

  Cenário: Conclusão de compra aplicando desconto promocional
    Dado que estou na tela principal do Coffee Cart
    Quando adiciono três bebidas distintas ao meu pedido
    E aceito o cupom de desconto para o Mocha
    E navego até a visualização do carrinho
    Então devo observar quatro produtos listados com seus respectivos valores
    Quando excluo um dos produtos do carrinho
    E finalizo a compra inserindo minhas informações de pagamento
    Então devo confirmar o recebimento da mensagem de pedido confirmado