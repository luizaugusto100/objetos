const produto = {id: 1, nome: "Mouse", preco: 80};

const produtoAtualizado = {...produto, preco: 70};

console.log(produto);
// {id: 1, nome: "Mouse", preco: 80}

console.log(produtoAtualizado);
// {id: 1, nome: "Mouse", preco: 70}

const exemplo = {
    preco: 70,
    ...produto
};

console.log(exemplo.preco); // 70