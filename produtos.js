'use strict';

import produtos from "./mercadorias.json" with {type: "json"}

const container = document.getElementById("produtos-container");

produtos.forEach(produto => {
    //Criando um novo elemento <div> que será o card do produto
    const card = document.createElement("div")

    //Adicionando a classe CSS
    card.classList.add("produto")

    //Montando o conteúdo HTML do produto
    card.innerHTML = `
    <img src="${produto.imagem}" alt="${produto.nome}" class="imagem-produto"/>
    <h2>${produto.nome}</h2>
    <p>${produto.preco.toFixed(2).replace('.',',')}</p>
    <button>Comprar</button>`;

    //Adicionando o card criado dentro da main
    container.appendChild(card)
})

