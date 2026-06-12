const numeros = [
  10,15,20,25,30
];

const soma = numeros
  .filter(
    numero => numero > 15
  )
  .reduce(
    (total, numero) =>
      total + numero,
    0
  );

console.log(soma);