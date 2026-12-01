let usuario = {
    nome: "Luana",
    idade: 19,
    email: "luana@email.com"
}

console.log(usuario.nome)
console.log(usuario.idade)

let livro = {
    titulo: "O Senhor dos Pastéis",
    autor: "J. R. R. Tolkien",
    ano: 1954,
}

console.log(livro.titulo)

const livroAtualizado = {
    ...livro,
    ano: 2026
}

console.log(livroAtualizado)