// exercício F
let A = parseFloat(prompt("Insira um valor para a variável A: "));
let B = parseFloat(prompt("Insira um valor para a variável B: "));

let reserva = A;
A = B;
B = reserva;

alert("Valor da variável A: " + A + "\nValor da variável B: " + B);
