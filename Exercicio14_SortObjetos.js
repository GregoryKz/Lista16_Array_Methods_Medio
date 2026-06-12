const produtos = [
  {
    nome: "Notebook",
    preco: 3500
  },
  {
    nome: "Mouse",
    preco: 100
  },
  {
    nome: "Monitor",
    preco: 900
  }
];

produtos.sort(
  (a, b) => a.preco - b.preco
);

console.log(produtos);