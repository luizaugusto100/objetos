let livros = [{titulo: "O Senhor dos Pastéis", autor: "J. R. R. Tolkien", ano: 1954}, 
{titulo: "O Senhor dos Anéis", autor: "Luiz Augusto", ano: 2026},
{titulo: "As faces da Lua", autor: "Luana", ano: 2026}
]

console.log(livros[0].titulo)

let livro = livros.filter(livro => livro.ano > 2010)

console.log(livro)