let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

function calcularMediaDosAtletas(listaDosAtletas) {
  for (let i = 0; i < listaDosAtletas.length; i++) {

    let atleta = listaDosAtletas[i];
    let notasOrdenadas = atleta.notas.sort((a, b) => a - b);

    // Elimina a menor e a maior nota
    let notasComputadas = notasOrdenadas.slice(1, 4);

    let soma = 0;
    notasComputadas.forEach(nota => {
      soma += nota;
    });

    let media = soma / notasComputadas.length;

    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${notasOrdenadas.join(",")}`);
    console.log(`Média Válida: ${media}`);
    console.log("");
  }
}

calcularMediaDosAtletas(atletas);