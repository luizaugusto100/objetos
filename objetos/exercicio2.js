let cliente = {
    id: 1,
    nome: "Carlos Oliveira",
    endereco: {
        rua: "Rua das Flores",
        numero: 123,
        cidade: "São Paulo",
    },
    interesses: ["Lookism", "Manhwa", "Anime"]
}

console.log(cliente.endereco.cidade);
console.log(cliente.interesses[0]);

const clienteAtualizado = {
    ...cliente,
    endereco: {
        ...cliente.endereco,
        cidade: "Rio de Janeiro"
    }
}

console.log(clienteAtualizado.interesses);