// =============================================
// TESTES UNITÁRIOS — Ecommerce Online
// Padrão AAA: Arrange · Act · Assert
// =============================================

// ---- Funções de regra de negócio puras ----

function finalizarCompra(usuarioLogado, carrinho) {
  if (!usuarioLogado) throw new Error("Usuário não está logado.");
  if (!carrinho || carrinho.length === 0) throw new Error("Carrinho vazio.");
  return "Compra finalizada com sucesso.";
}

function calcularTotal(produtos, frete) {
  const subtotal = produtos.reduce((acc, p) => acc + p.preco * p.quantidade, 0);
  return subtotal + frete;
}

function processarPagamento(metodo, dados) {
  const metodosValidos = ["cartao", "pix", "boleto"];
  if (!metodosValidos.includes(metodo)) throw new Error("Método de pagamento inválido.");
  if (!dados || !dados.valido) throw new Error("Pagamento recusado.");
  return "Pagamento aprovado.";
}

function login(email, senha, repositorio) {
  const usuario = repositorio.findByEmail(email);
  if (!usuario || usuario.senha !== senha) throw new Error("Credenciais inválidas.");
  return "Usuário autenticado com sucesso.";
}

// =============================================
// CASO 2 — Compra com carrinho vazio (Unitário)
// =============================================
describe("Funcionalidade: Compra", () => {

  test("Caso 2 — Compra com carrinho vazio deve lançar erro", () => {
    // ARRANGE
    const usuarioLogado = true;
    const carrinho = [];

    // ACT & ASSERT
    expect(() => finalizarCompra(usuarioLogado, carrinho)).toThrow("Carrinho vazio.");
  });

  test("Caso extra — Usuário não logado não pode comprar", () => {
    // ARRANGE
    const usuarioLogado = false;
    const carrinho = [{ id: 1, preco: 100, quantidade: 1 }];

    // ACT & ASSERT
    expect(() => finalizarCompra(usuarioLogado, carrinho)).toThrow("Usuário não está logado.");
  });

  test("Caso extra — Cálculo do valor total com frete", () => {
    // ARRANGE
    const produtos = [
      { preco: 100, quantidade: 2 },
      { preco: 50, quantidade: 1 }
    ];
    const frete = 20;

    // ACT
    const result = calcularTotal(produtos, frete);

    // ASSERT
    expect(result).toBe(270);
  });

});

// =============================================
// CASO 3 e 4 — Pagamento (Integração simulada)
// =============================================
describe("Funcionalidade: Pagamento", () => {

  test("Caso 3 — Pagamento aprovado com dados válidos", () => {
    // ARRANGE
    const metodo = "pix";
    const dados = { valido: true };

    // ACT
    const result = processarPagamento(metodo, dados);

    // ASSERT
    expect(result).toBe("Pagamento aprovado.");
  });

  test("Caso 4 — Pagamento recusado com cartão inválido", () => {
    // ARRANGE
    const metodo = "cartao";
    const dados = { valido: false };

    // ACT & ASSERT
    expect(() => processarPagamento(metodo, dados)).toThrow("Pagamento recusado.");
  });

  test("Caso extra — Método de pagamento inválido", () => {
    // ARRANGE
    const metodo = "criptomoeda";
    const dados = { valido: true };

    // ACT & ASSERT
    expect(() => processarPagamento(metodo, dados)).toThrow("Método de pagamento inválido.");
  });

});

// =============================================
// CASO 5 e 6 — Login (Unitário com Stub)
// =============================================
describe("Funcionalidade: Login", () => {

  test("Caso 5 — Login com sucesso", () => {
    // ARRANGE
    const repositorioStub = {
      findByEmail: () => ({ email: "user@email.com", senha: "123456" })
    };

    // ACT
    const result = login("user@email.com", "123456", repositorioStub);

    // ASSERT
    expect(result).toBe("Usuário autenticado com sucesso.");
  });

  test("Caso 6 — Login com senha incorreta deve lançar erro", () => {
    // ARRANGE
    const repositorioStub = {
      findByEmail: () => ({ email: "user@email.com", senha: "123456" })
    };

    // ACT & ASSERT
    expect(() => login("user@email.com", "senhaerrada", repositorioStub)).toThrow("Credenciais inválidas.");
  });

  test("Caso extra — Login com email inexistente deve lançar erro", () => {
    // ARRANGE
    const repositorioStub = {
      findByEmail: () => null
    };

    // ACT & ASSERT
    expect(() => login("inexistente@email.com", "123456", repositorioStub)).toThrow("Credenciais inválidas.");
  });

});