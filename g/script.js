// exercício G
let numeros = [];

for (let i = 0; i < 4; i++) {
  numeros[i] = parseInt(prompt("Digite um número: "));
}

for (let i = 0; i < numeros.length; i++) {
  for (let j = i + 1; j < numeros.length; j++) {
    let soma = numeros[i] + numeros[j];
    let mult = numeros[i] * numeros[j];

    console.log(numeros[i] + " + " + numeros[j] + " = " + soma);
    console.log(numeros[i] + " * " + numeros[j] + " = " + mult);
  }
}
