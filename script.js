
// Identificação dos elementos HTML
const listaCursos = document.getElementById("lista-cursos");
const mensagem = document.getElementById("mensagem");
const campoCurso = document.getElementById("curso");

// Array para armazenar os cursos
let cursos = [];

// Função para carregar os dados do JSON
async function carregarCursos() {
    mensagem.textContent = "Carregando cursos...";

    try {
        const resposta = await fetch("cursos.json");

        if (!resposta.ok) {
            throw new Error("Erro ao carregar os cursos.");
        }

        cursos = await resposta.json();

        exibirCursos(cursos);
        preencherOpcoes();

        mensagem.textContent = "";

    } catch (erro) {
        mensagem.textContent =
            "Não foi possível carregar os cursos. Tente novamente.";

        mensagem.classList.add("erro");

        console.error(erro);
    }
}

// Função para exibir os cards
function exibirCursos(lista) {
    listaCursos.innerHTML = "";

    for (const curso of lista) {
        listaCursos.innerHTML += `
            <article class="card">
                <h3>${curso.nome}</h3>

                <p>${curso.descricao}</p>

                <p><strong>Duração:</strong> ${curso.duracao}</p>

                <p><strong>Modalidade:</strong> ${curso.modalidade}</p>

                <p><strong>Tipo:</strong> ${curso.tipo}</p>

                <button type="button"
                    onclick="selecionarCurso(${curso.id})">
                    Tenho interesse
                </button>
            </article>
        `;
    }
}

// Função para preencher as opções do formulário
function preencherOpcoes() {
    campoCurso.innerHTML =
        '<option value="">Selecione um curso</option>';

    for (const curso of cursos) {
        campoCurso.innerHTML += `
            <option value="${curso.id}">
                ${curso.nome}
            </option>
        `;
    }
}

// Função para selecionar o curso de interesse
function selecionarCurso(id) {
    campoCurso.value = id;

    document.getElementById("interesse").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("nome").focus({
        preventScroll: true
    });
}

// Inicia o carregamento ao abrir a página
carregarCursos();

// Campo de pesquisa
const campoPesquisa = document.getElementById("pesquisa");

// Função para padronizar os textos da pesquisa
function normalizarTexto(texto) {
    return texto.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

// Evento de pesquisa
campoPesquisa.addEventListener("input", function () {
    if (cursos.length === 0) {
        return;
    }

    const pesquisa = normalizarTexto(campoPesquisa.value.trim());

    const cursosFiltrados = cursos.filter(function (curso) {
        return normalizarTexto(curso.nome).includes(pesquisa);
    });

    exibirCursos(cursosFiltrados);

    if (cursosFiltrados.length === 0) {
        mensagem.textContent = "Nenhum curso encontrado.";
    } else {
        mensagem.textContent = "";
    }
});

// Identificação dos elementos do formulário
const formulario = document.getElementById("formulario");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const mensagemFormulario = document.getElementById("mensagem-formulario");

// Evento de envio do formulário
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const curso = campoCurso.value;

    mensagemFormulario.classList.remove("sucesso", "erro");

    // Validação dos campos obrigatórios
    if (nome === "" || email === "" || curso === "") {
        mensagemFormulario.textContent =
            "Preencha todos os campos obrigatórios.";

        mensagemFormulario.classList.add("erro");
        return;
    }

    // Identificação do curso selecionado
    const cursoSelecionado = cursos.find(function (item) {
        return item.id === Number(curso);
    });

    // Mensagem de confirmação
    mensagemFormulario.textContent =
        "Obrigado, " + nome + "! Seu interesse no curso de " +
        cursoSelecionado.nome + " foi registrado nesta simulação.";

    mensagemFormulario.classList.add("sucesso");

    // Limpeza dos campos
    formulario.reset();
});

// Limpa a mensagem ao editar o formulário
formulario.addEventListener("input", function () {
    mensagemFormulario.textContent = "";
    mensagemFormulario.classList.remove("sucesso", "erro");
});
// Limpa a mensagem anterior em caso de envio inválido
formulario.addEventListener("invalid", function () {
    mensagemFormulario.textContent = "";
    mensagemFormulario.classList.remove("sucesso", "erro");
}, true);