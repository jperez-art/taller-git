const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function numeroAleatorio() {
  return Math.floor(Math.random() * 10) + 1;
}

console.log("Juego: ¿Cuál número es mayor?");
console.log("Escribe 1 o 2 | salir para terminar\n");

function jugar() {
  const num1 = numeroAleatorio();
  const num2 = numeroAleatorio();

  console.log("Número 1:", num1);
  console.log("Número 2:", num2);

  rl.question("¿Cuál es mayor? (1/2): ", (respuesta) => {

    if (respuesta === "salir") {
      console.log("Juego terminado");
      rl.close();
      return;
    }

    if (num1 > num2 && respuesta === "1") {
      console.log("Correcto\n");
    } 
    else if (num2 > num1 && respuesta === "2") {
      console.log("Correcto\n");
    } 
    else if (num1 === num2) {
      console.log("Son iguales\n");
    } 
    else {
      console.log("Incorrecto\n");
    }

    jugar(); 
  });
}

jugar();

