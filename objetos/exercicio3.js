const produtos = [
  { id: 1, nome: "Mouse sem fio", categoria: "Periféricos", preco: 89.90, estoque: 15, ativo: true },
  { id: 2, nome: "Teclado mecânico", categoria: "Periféricos", preco: 249.90, estoque: 8, ativo: true },
  { id: 3, nome: "Monitor 24 polegadas", categoria: "Monitores", preco: 799.90, estoque: 5, ativo: true },
  { id: 4, nome: "Cabo HDMI", categoria: "Acessórios", preco: 29.90, estoque: 0, ativo: true },
  { id: 5, nome: "Headset USB", categoria: "Áudio", preco: 159.90, estoque: 12, ativo: true },
  { id: 6, nome: "Webcam HD", categoria: "Periféricos", preco: 189.90, estoque: 0, ativo: false },
  { id: 7, nome: "Monitor 27 polegadas", categoria: "Monitores", preco: 1199.90, estoque: 3, ativo: true },
  { id: 8, nome: "Caixa de som", categoria: "Áudio", preco: 119.90, estoque: 7, ativo: false },
  { id: 9, nome: "Hub USB", categoria: "Acessórios", preco: 69.90, estoque: 20, ativo: true },
  { id: 10, nome: "Mousepad", categoria: "Acessórios", preco: 24.90, estoque: 25, ativo: true }
];
// exercicio 3
console.log(produtos[0].nome);
console.log(produtos[2].preco);
console.log(produtos.estoque);

const produto = produtos.forEach((produto) => {
console.log(produto.id + " - " + produto.nome + " - R$ " + produto.preco.toFixed(2))
})

const produtosFiltradosCategoria = produtos.filter((produto) => {
  if (produto.categoria === "Acessórios"){
    console.log(produto.nome + " - " + produto.categoria)
  }
});

const produtosFiltradosPreco = produtos.filter((produto) => {
  if (produto.preco < 100){
    console.log(produto.nome + " - R$" + produto.preco.toFixed(2))
  }
});

const produtosFiltradosEstoque = produtos.filter((produto) => {
  if (produto.estoque > 0){
    console.log(produto.nome + " - " + produto.estoque)
  }
});

const produtosFiltradosAtivosEstoque = produtos.filter((produto) => {
  if (produto.ativo && produto.estoque > 0){
    console.log(produto.nome + " - " + produto.estoque + " - Ativo:")
  }
});

// exercicio 4
const buscarporid = produtos.find((produto) => {
    if (produto.id === 3){
        console.log(produto.nome)
    }
})

produtos.find((produto) => {
    if (produto.id === 99) {
        console.log("Produto não encontrado")
    }
})

//exercicio 5
let nomesProdutos = produtos.map((produto) => {
    return produto.nome;
})
console.log(nomesProdutos);

let resumoProdutos = produtos.map(produto => (
    {
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco.toFixed(2)
    }
)
)

//exercicio 6
produtos.find((produto) => {
    return produto.id === 2;
});
const produtoAtualizado = {
    ...produto,
    preco: 219.90,
};

console.log(produtos.id(2))
console.log(produtoAtualizado)

//exercicio 7

const produtosAtualizados = produtos.map((produto) => {
    if (produto.id === 5){
        produto = {
            ...produto,
            estoque: 10
        }
    }
    return produto;
})

console.log(produtosAtualizados)

//exercicio 8

const produtosAtualizados2 = produtos.map((produto) => {
    if (produto.id === 11){
        produto = {
            ...produto,
            novoProduto: {
                ...produto,
            }
        }
    }
    return produto;
})

const produtoSemRemovido = produtos.map((produto) =>{
    if (produto.id === 6){
        produto.pop(6)
    }
})
