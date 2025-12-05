# Desafios – Vendas, Estoque e Juros

## Visão geral
Este repositório contém três programas em JavaScript que resolvem atividades de cálculo de comissão de vendas, movimentações de estoque e cálculo de juros por atraso.

## Arquivos
- `desafio1.js`: Calcula a comissão por vendedor a partir de um JSON de vendas.
- `desafio2.js`: Registra movimentações de estoque (entrada/saída) com ID único e descrição.
- `desafio3.js`: Calcula juros por atraso com multa diária de 2,5%.

## Como executar
Pré-requisito: Node.js instalado.

- Executar o Desafio 1:
  - `node desafio1.js`
  - Saída: total de comissão por vendedor (em R$).

- Executar o Desafio 2:
  - `node desafio2.js`
  - Saída: cada movimentação com ID, descrição e estoque final do produto.

- Executar o Desafio 3:
  - Com exemplos internos: `node desafio3.js`
  - Passando parâmetros: `node desafio3.js <valor> <data-ISO>`
    - Exemplo: `node desafio3.js 1000 2025-11-25`
  - Saída: dias de atraso, juros calculados e total.

## Detalhes das atividades

### Desafio 1 – Comissão de Vendas
- Regras por venda:
  - `valor < 100` → `0%` de comissão
  - `100 <= valor < 500` → `1%` de comissão
  - `valor >= 500` → `5%` de comissão
- O programa lê o JSON fornecido, soma as comissões por vendedor e imprime os totais.
- Exemplo de saída:
  - `Ana Lima: R$ 404.98`
  - `Carlos Oliveira: R$ 379.37`
  - `João Silva: R$ 495.68`
  - `Maria Souza: R$ 465.95`

### Desafio 2 – Movimentações de Estoque
- Cada movimentação possui:
  - `id` único sequencial
  - `descricao` informada pelo usuário
  - `tipo` (`entrada` ou `saida`) e `quantidade`
- Validações: produto existente, tipo válido, quantidade positiva, sem permitir estoque negativo.
- Exemplo incluso:
  - `registrarMovimentacao(101, "entrada", 25, "Compra de canetas")` → estoque final `175`
  - `registrarMovimentacao(102, "saida", 30, "Venda de cadernos")` → estoque final `45`

### Desafio 3 – Juros por Atraso
- Multa de `2,5% ao dia` aplicada sobre o valor em caso de atraso.
- Considera dias completos entre a data de vencimento e a data de hoje.
- Retorna: `dias de atraso`, `juros` e `total`.
- Suporte a execução com argumentos CLI para valor e data: `node desafio3.js 1000 2025-11-25`.

## Observações
- Datas devem estar em formato ISO (`YYYY-MM-DD`) para execução por linha de comando.
- Os programas imprimem os resultados diretamente no console.
