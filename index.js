const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function calcularRanking(vitorias, derrotas) {
  let saldoVitorias = vitorias - derrotas;
  let nivel = "";

  if (saldoVitorias < 10) {
    nivel = "Ferro";
  } else if (saldoVitorias >= 11 && saldoVitorias <= 20) {
    nivel = "Bronze";
  } else if (saldoVitorias >= 21 && saldoVitorias <= 50) {
    nivel = "Prata";
  } else if (saldoVitorias >= 51 && saldoVitorias <= 80) {
    nivel = "Ouro";
  } else if (saldoVitorias >= 81 && saldoVitorias <= 90) {
    nivel = "Diamante";
  } else if (saldoVitorias >= 91 && saldoVitorias <= 100) {
    nivel = "Lendário";
  } else if (saldoVitorias >= 101) {
    nivel = "Imortal";
  } else {
    nivel = "Desconhecido";
  }

  return { saldoVitorias, nivel };
}

rl.question("Digite a quantidade de Vitórias: ", (vitoriasDigitadas) => {
  rl.question("Digite a quantidade de Derrotas: ", (derrotasDigitadas) => {
    let vitorias = parseInt(vitoriasDigitadas);
    let derrotas = parseInt(derrotasDigitadas);

    if (!isNaN(vitorias) && !isNaN(derrotas)) {
      let resultado = calcularRanking(vitorias, derrotas);
      console.log(
        `\nO Herói tem saldo de **${resultado.saldoVitorias}** está no nível de **${resultado.nivel}**`
      );
    } else {
      console.log("Por favor, digite apenas números.");
    }

    rl.close();
  });
});
