const form =
document.getElementById("formVacina");

const lista =
document.getElementById("listaVacinas");

let vacinas =
JSON.parse(
localStorage.getItem("vacinas")
) || [];

function salvar(){

    localStorage.setItem(
        "vacinas",
        JSON.stringify(vacinas)
    );

}

function atualizarTabela(){

    lista.innerHTML = "";

    if(vacinas.length === 0){

        lista.innerHTML = `
        <tr>
            <td colspan="6">
                Nenhuma vacina cadastrada
            </td>
        </tr>
        `;

        return;
    }

    vacinas.forEach((vacina,index)=>{

        lista.innerHTML += `

        <tr>

            <td>${vacina.nome}</td>

            <td>${vacina.tipo}</td>

            <td>${vacina.finalidade}</td>

            <td>${vacina.reforco}</td>

            <td>${vacina.dias}</td>

            <td>

                <button
                onclick="excluirVacina(${index})">
                Excluir
                </button>

            </td>

        </tr>

        `;

    });

}

form.addEventListener(
"submit",
function(e){

    e.preventDefault();

    const vacina = {

        nome:
        document.getElementById("nome").value,

        tipo:
        document.getElementById("tipo").value,

        finalidade:
        document.getElementById("finalidade").value,

        reforco:
        document.getElementById("reforco").value,

        dias:
        document.getElementById("dias").value

    };

    vacinas.push(vacina);

    salvar();

    form.reset();

    atualizarTabela();

});

function excluirVacina(index){

    if(confirm(
        "Excluir cadastro?"
    )){

        vacinas.splice(index,1);

        salvar();

        atualizarTabela();

    }

}

atualizarTabela();