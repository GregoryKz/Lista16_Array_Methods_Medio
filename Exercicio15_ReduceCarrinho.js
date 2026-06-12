const carrinho = [
  {
    produto: "Mouse",
    preco: 100
  },
  {
    produto: "Teclado",
    preco: 200
  },
  {
    produto: "Monitor",
    preco: 900
  }
];

const total = carrinho.reduce(
  (soma, item) =>
    soma + item.preco,
  0
);

console.log(total);