const notas = [
  8,
  9,
  7,
  10,
  6
];

const media =
  notas.reduce(
    (soma, nota) =>
      soma + nota,
    0
  ) / notas.length;

console.log(media);