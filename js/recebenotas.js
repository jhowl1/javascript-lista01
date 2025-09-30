var nota1 = prompt("Digite a primeira nota:");
var nota2 = prompt("Digite a segunda nota:");
var nota3 = prompt("Digite a terceira nota:");
nota1+nota2+nota3
var media = (parseFloat(nota1) + parseFloat(nota2) + parseFloat(nota3)) / 3;
if (media >= 7) {
    alert("A média das notas é " + media.toFixed(2) + ". Aluno aprovado.");
} else {
    alert("A média das notas é " + media.toFixed(2) + ". Aluno reprovado.");
}