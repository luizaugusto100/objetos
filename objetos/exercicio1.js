let produto = {
    id: 101,
    nome: "Teclado",
    preco: 150,
    estoque: 8,
    categoria: "Periféricos"
}

console.log(produto.preco * produto.estoque.toFixed(2));

console.log(produto.nome + "- R$ " + produto.preco.toFixed(2) + " - Estoque: " + produto.estoque)

const produtoAtualizado = {
    ...produto,
    estoque: 6,
}

console.log(produtoAtualizado);

if (produto.estoque > 0) {
    console.log("Produto disponível");
}else {
    console.log("Produto esgotado");
}