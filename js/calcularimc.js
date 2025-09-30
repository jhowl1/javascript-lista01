var peso = prompt("Digite seu peso em kg:");
var altura = prompt("Digite sua altura em metros:");

var imc = parseFloat(peso) / (parseFloat(altura) * parseFloat(altura));
alert("Seu IMC é " + imc.toFixed(2));