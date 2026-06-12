const pessoas = [
  { nome: "Ana", sexo: "F" },
  { nome: "Maria", sexo: "F" },
  { nome: "Carlos", sexo: "M" }
];

const grupos = pessoas.reduce(
  (acc, pessoa) => {

    acc[pessoa.sexo] =
      acc[pessoa.sexo] || [];

    acc[pessoa.sexo].push(
      pessoa.nome
    );

    return acc;

  },
  {}
);

console.log(grupos);