const alunos = [
  {
    id: 1,
    nome: "Ana"
  },
  {
    id: 2,
    nome: "Carlos"
  },
  {
    id: 3,
    nome: "Gregory"
  }
];

const aluno = alunos.find(
  aluno => aluno.nome === "Gregory"
);

console.log(aluno);