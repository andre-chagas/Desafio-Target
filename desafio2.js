const dados = {
  estoque: [
    { codigoProduto: 101, descricaoProduto: "Caneta Azul", estoque: 150 },
    { codigoProduto: 102, descricaoProduto: "Caderno Universitário", estoque: 75 },
    { codigoProduto: 103, descricaoProduto: "Borracha Branca", estoque: 200 },
    { codigoProduto: 104, descricaoProduto: "Lápis Preto HB", estoque: 320 },
    { codigoProduto: 105, descricaoProduto: "Marcador de Texto Amarelo", estoque: 90 }
  ]
};

const produtosPorCodigo = new Map(dados.estoque.map(p => [p.codigoProduto, p]));
let ultimoId = 0;
const movimentos = [];

function registrarMovimentacao(codigoProduto, tipo, quantidade, descricao) {
  if (!produtosPorCodigo.has(codigoProduto)) throw new Error("Produto não encontrado");
  if (tipo !== "entrada" && tipo !== "saida") throw new Error("Tipo de movimentação inválido");
  if (typeof quantidade !== "number" || !isFinite(quantidade) || quantidade <= 0) throw new Error("Quantidade inválida");
  const produto = produtosPorCodigo.get(codigoProduto);
  const ajuste = tipo === "entrada" ? quantidade : -quantidade;
  const estoqueFinal = produto.estoque + ajuste;
  if (estoqueFinal < 0) throw new Error("Estoque insuficiente para saída");
  produto.estoque = estoqueFinal;
  const id = ++ultimoId;
  const movimento = { id, codigoProduto, tipo, quantidade, descricao, estoqueFinal, data: new Date().toISOString() };
  movimentos.push(movimento);
  console.log(`Movimento ${id}: ${descricao} | Produto ${codigoProduto} - ${produto.descricaoProduto} | Estoque final: ${estoqueFinal}`);
  return estoqueFinal;
}

registrarMovimentacao(101, "entrada", 25, "Compra de canetas");
registrarMovimentacao(102, "saida", 30, "Venda de cadernos");
registrarMovimentacao(103, "saida", 50, "Venda de borrachas");
registrarMovimentacao(104, "entrada", 10, "Reposição de lápis");
registrarMovimentacao(105, "saida", 20, "Venda de marcadores");

