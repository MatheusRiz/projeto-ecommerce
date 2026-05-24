// =============================================
// TESTES UNITÁRIOS — Ecommerce Online
// =============================================

// ---- Funções que serão testadas ----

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

function login(email, senha) {
  const usuariosMock = [{ email: "user@email.com", senha: "123456" }];
  const usuario = usuariosMock.find(u => u.email === email && u.senha === senha);
  if (!usuario) throw new Error("Credenciais inválidas.");
  return "Usuário autenticado com sucesso.";
}

// =============================================
// CASO 2 — Compra com carrinho vazio (Unitário)
// =============================================
describe("Funcionalidade: Compra", () => {

  test("Caso 2 — Compra com carrinho vazio deve lançar erro", () => {
    expect(() => finalizarCompra(true, [])).toThrow("Carrinho vazio.");
  });

  test("Caso extra — Compra com usuário não logado deve lançar erro", () => {
    expect(() => finalizarCompra(false, [{ id: 1 }])).toThrow("Usuário não está logado.");
  });

  test("Caso extra — Cálculo do valor total com frete", () => {
    const produtos = [
      { preco: 100, quantidade: 2 },
      { preco: 50, quantidade: 1 }
    ];
    const frete = 20;
    expect(calcularTotal(produtos, frete)).toBe(270);
  });

});

// =============================================
// CASO 3 e 4 — Pagamento (Integração simulada)
// =============================================
describe("Funcionalidade: Pagamento", () => {

  test("Caso 3 — Pagamento aprovado com dados válidos", () => {
    expect(processarPagamento("pix", { valido: true })).toBe("Pagamento aprovado.");
  });

  test("Caso 4 — Pagamento recusado com cartão inválido", () => {
    expect(() => processarPagamento("cartao", { valido: false })).toThrow("Pagamento recusado.");
  });

  test("Caso extra — Método de pagamento inválido", () => {
    expect(() => processarPagamento("criptomoeda", { valido: true })).toThrow("Método de pagamento inválido.");
  });

});

// =============================================
// CASO 5 e 6 — Login (Unitário)
// =============================================
describe("Funcionalidade: Login", () => {

  test("Caso 5 — Login com sucesso", () => {
    expect(login("user@email.com", "123456")).toBe("Usuário autenticado com sucesso.");
  });

  test("Caso 6 — Login com senha incorreta deve lançar erro", () => {
    expect(() => login("user@email.com", "senhaerrada")).toThrow("Credenciais inválidas.");
  });

  test("Caso extra — Login com email inexistente deve lançar erro", () => {
    expect(() => login("inexistente@email.com", "123456")).toThrow("Credenciais inválidas.");
  });

});