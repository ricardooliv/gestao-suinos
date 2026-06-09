const form = document.getElementById("formSuino");
const lista = document.getElementById("listaSuinos");

let suinos = JSON.parse(localStorage.getItem("suinos")) || [];

function salvar() {
    localStorage.setItem(
        "suinos",
        JSON.stringify(suinos)
    );
}

function abrirFicha(index){

    localStorage.setItem(
        "animalSelecionado",
        index
    );

    window.location.href =
    "ficha-animal.html";

}

function atualizarTabela() {

    lista.innerHTML = "";

    if (suinos.length === 0) {

        lista.innerHTML = `
        <tr>
            <td colspan="8">
                Nenhum animal cadastrado
            </td>
        </tr>
        `;

        return;
    }

    suinos.forEach((suino, index) => {

        lista.innerHTML += `
        <tr>

            <td>
                <input
                    type="checkbox"
                    class="selecionado"
                    value="${index}"
                >
            </td>

            <td>${suino.brinco}</td>

            <td>${suino.nome}</td>

            <td>${suino.sexo}</td>

            <td>${suino.nascimento}</td>

            <td>
                <select onchange="alterarCategoria(${index}, this.value)">

                    <option value="Leitão" ${suino.categoria === "Leitão" ? "selected" : ""}>
                        Leitão
                    </option>

                    <option value="Creche" ${suino.categoria === "Creche" ? "selected" : ""}>
                        Creche
                    </option>

                    <option value="Engorda" ${suino.categoria === "Engorda" ? "selected" : ""}>
                        Engorda
                    </option>

                    <option value="Matriz" ${suino.categoria === "Matriz" ? "selected" : ""}>
                        Matriz
                    </option>

                    <option value="Reprodutor" ${suino.categoria === "Reprodutor" ? "selected" : ""}>
                        Reprodutor
                    </option>

                </select>
            </td>

            <td>${suino.peso} kg</td>

            <td>

    <button onclick="abrirFicha(${index})">
        Ficha
    </button>

    <button onclick="excluirSuino(${index})">
        Excluir
    </button>

</td>

        </tr>
        `;
    });

}

form.addEventListener("submit", function(e){

    e.preventDefault();

    const novoSuino = {

        brinco: document.getElementById("brinco").value,
        nome: document.getElementById("nome").value,
        sexo: document.getElementById("sexo").value,
        nascimento: document.getElementById("nascimento").value,
        categoria: document.getElementById("categoria").value,
        peso: document.getElementById("peso").value,
        observacao: document.getElementById("observacao").value

    };

    suinos.push(novoSuino);

    salvar();

    form.reset();

    atualizarTabela();

});

function alterarCategoria(index, novaCategoria){

    suinos[index].categoria = novaCategoria;

    salvar();

    atualizarTabela();

}

function selecionarTodos(){

    const checkboxes =
    document.querySelectorAll(".selecionado");

    checkboxes.forEach(checkbox => {
        checkbox.checked = true;
    });

}

function alterarCategoriaLote(){

    const categoria =
    document.getElementById("categoriaLote").value;

    if(!categoria){

        alert("Selecione uma categoria.");

        return;
    }

    const selecionados =
    document.querySelectorAll(".selecionado:checked");

    if(selecionados.length === 0){

        alert("Nenhum animal selecionado.");

        return;
    }

    selecionados.forEach(item => {

        const index =
        Number(item.value);

        suinos[index].categoria = categoria;

    });

    salvar();

    atualizarTabela();

    alert(
        selecionados.length +
        " animais atualizados."
    );

}

function excluirSuino(index){

    if(confirm("Deseja excluir este animal?")){

        suinos.splice(index, 1);

        salvar();

        atualizarTabela();

    }

}

atualizarTabela();