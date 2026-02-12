function numeroAleatorio() {
  return Math.floor(Math.random() * 10) + 1;
}

const num1 = numeroAleatorio();
const num2 = numeroAleatorio();

console.log("¿Adivina que número es mayor?");
console.log("Número 1:", num1);
console.log("Número 2:", num2);

// Para jugar hay que poner "node game.js" junto a la opción que se escoja ejemplo: "node game.js 2"
const respuesta = process.argv[2]; 

if (!respuesta) {
  console.log("Debes escribir tu intento (1 o 2). Ejemplo: node juego.js 1");
  process.exit();
}

if (num1 > num2 && respuesta === "1") {
  console.log("Muy bien");
} else if (num2 > num1 && respuesta === "2") {
  console.log("Muy bien");
} else if (num1 === num2) {
  console.log("Son iguales");
} else {
  console.log("Muy mal");
}
