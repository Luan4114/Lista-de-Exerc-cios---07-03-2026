// exercício D
let tempo = parseFloat(prompt("Insira o tempo gasto: "));
let velocidade = parseFloat(prompt("Insira a veloicidade média: "));

let distancia = tempo * velocidade;

let litros_usados = distancia / 12;

alert(
  "A velocidade média foi: " +
    velocidade +
    " \n" +
    "O tempo gasto na viagem foi: " +
    tempo +
    "\n" +
    "A distancia percorrida foi de: " +
    distancia +
    " Km \n" +
    "A quantidade de litros utilizada na viagem foi de: " +
    litros_usados,
);
