const produtos = [
    {id: 1, nome: "Mouse", preco: 80},
    {id: 2, nome: "Teclado", preco: 150},
    {id: 3, nome: "Monitor", preco: 900}
];

const produtoEncontrado = produtos.find(produto => produto.id === 2);

console.log(produtoEncontrado);
// {id: 2, nome: "Teclado", preco: 150}