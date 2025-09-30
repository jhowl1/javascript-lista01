var base = prompt("Digite a base do triângulo:");
var altura = prompt("Digite a altura do triângulo:");
var hipotenusa = Math.sqrt((parseFloat(base) * parseFloat(base)) + (parseFloat(altura) * parseFloat(altura)));
alert("A hipotenusa do triângulo é " + hipotenusa.toFixed(2));