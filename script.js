let nomes = [];

function atualizarLista(lista) {
    const ul = document.getElementById("lista");
    ul.innerHTML = "";

    lista.forEach(nome => {
        const li = document.createElement("li");
        li.textContent = nome;
        ul.appendChild(li);
    });

    console.log("Lista exibida:", lista);
}

function mostrarTodos() {
    atualizarLista(nomes);
    console.log("Mostrando todos:", nomes);
}

function adicionarNome() {
    const input = document.getElementById("nomeInput");
    const nome = input.value.trim();

    if (nome !== "") {
        nomes.push(nome);
        atualizarLista(nomes);
        console.log("Nome adicionado:", nome);
        input.value = "";
    }
}

function filtrarNomes() {
    const letra = prompt("Digite a letra inicial:");

    if (letra) {
        const filtrados = nomes.filter(nome =>
            nome.toLowerCase().startsWith(letra.toLowerCase())
        );

        atualizarLista(filtrados);
        console.log("Nomes filtrados:", filtrados);
    }
}

function buscarNome() {
    const busca = prompt("Digite o nome exato:");

    const encontrado = nomes.find(nome => nome === busca);

    if (encontrado) {
        atualizarLista([encontrado]);
        console.log("Nome encontrado:", encontrado);
    } else {
        atualizarLista([]);
        console.log("Nome não encontrado");
        alert("Nome não encontrado!");
    }
}

function transformarNomes() {
    const maiusculos = nomes.map(nome => nome.toUpperCase());

    atualizarLista(maiusculos);
    console.log("Nomes em maiúsculo:", maiusculos);
}

function verificarNomes() {
    if (nomes.length === 0) {
        console.log("Lista vazia");
        alert("Lista vazia!");
        return;
    }

    const resultado = nomes.every(nome => nome.length > 3);

    console.log("Todos têm mais de 3 letras?", resultado);
    alert("Todos os nomes têm mais de 3 letras? " + resultado);
}