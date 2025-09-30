var valorEmMetros = prompt("digite um valor em metros:");
var valorEmCentimetros = parseFloat(valorEmMetros) * 100;
var valorEmMilimetros = parseFloat(valorEmMetros) * 1000;
alert(valorEmMetros + " metros é igual a " + valorEmCentimetros + " centímetros e " + valorEmMilimetros + " milímetros.");