const multaPorDia = 0.025;

function normalizarDataUTC(d) {
  const dt = typeof d === "string" ? new Date(d) : d;
  return new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate()));
}

function diasDeAtraso(dataVencimento) {
  const hoje = normalizarDataUTC(new Date());
  const venc = normalizarDataUTC(dataVencimento);
  const diffMs = hoje - venc;
  const dias = Math.floor(diffMs / 86400000);
  return Math.max(0, dias);
}

function calcularJuros(valor, dataVencimento) {
  const dias = diasDeAtraso(dataVencimento);
  const juros = dias > 0 ? valor * multaPorDia * dias : 0;
  const total = valor + juros;
  return { dias, juros, total };
}

const fmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function imprimirResultado(valor, data) {
  const { dias, juros, total } = calcularJuros(valor, data);
  console.log(`Valor: ${fmt.format(valor)} | Vencimento: ${typeof data === "string" ? data : data.toISOString().slice(0,10)} | Dias atraso: ${dias} | Juros: ${fmt.format(juros)} | Total: ${fmt.format(total)}`);
}

const args = process.argv.slice(2);
if (args.length >= 2) {
  const valor = parseFloat(args[0]);
  const data = args[1];
  imprimirResultado(valor, data);
} else {
  imprimirResultado(1000, "2025-11-25");
  imprimirResultado(500, "2025-12-10");
}

