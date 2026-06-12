const vendas = [
  {
    produto: "Mouse",
    quantidade: 2,
    preco: 100
  },
  {
    produto: "Teclado",
    quantidade: 1,
    preco: 200
  },
  {
    produto: "Monitor",
    quantidade: 3,
    preco: 900
  }
];

const total = vendas
  .map(
    venda =>
      venda.quantidade *
      venda.preco
  )
  .reduce(
    (soma, valor) =>
      soma + valor,
    0
  );

console.log(total);