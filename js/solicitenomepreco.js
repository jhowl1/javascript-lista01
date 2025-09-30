var nome = prompt("Digite o nome do produto:");
var preco = prompt("Digite o preço do produto:");
var precoComDesconto = parseFloat(preco) * 0.10;
precofinal = preco - precoComDesconto;

alert("O preço com desconto de " + nome + " é " + precofinal);