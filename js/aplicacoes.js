const form =
document.getElementById("formAplicacao");

const selectAnimal =
document.getElementById("animal");

const selectVacina =
document.getElementById("vacina");

const lista =
document.getElementById("listaAplicacoes");

const listaAnimaisLote =
document.getElementById("listaAnimaisLote");

const selectVacinaLote =
document.getElementById("vacinaLote");

let aplicacoes =
JSON.parse(
localStorage.getItem("aplicacoes")
) || [];

const suinos =
JSON.parse(
localStorage.getItem("suinos")
) || [];

const vacinas =
JSON.parse(
localStorage.getItem("vacinas")
) || [];

function salvar(){

    localStorage.setItem(
        "aplicacoes",
        JSON.stringify(aplicacoes)
    );

}

function carregarAnimais(){

    selectAnimal.innerHTML =
    '<option value="">Selecione o Animal</option>';

    listaAnimaisLote.innerHTML = "";

    suinos.forEach((animal,index)=>{

        selectAnimal.innerHTML += `
        <option value="${animal.nome}">
            ${animal.nome}
        </option>
        `;

        listaAnimaisLote.innerHTML += `
        <div class="item-animal">

            <input
                type="checkbox"
                class="animalLote"
                value="${index}"
            >

            ${animal.nome}
            (${animal.categoria})

        </div>
        `;

    });

}

function carregarVacinas(){

    selectVacina.innerHTML =
    '<option value="">Selecione a Vacina</option>';

    selectVacinaLote.innerHTML =
    '<option value="">Selecione a Vacina</option>';

    vacinas.forEach(vacina => {

        selectVacina.innerHTML += `
        <option value="${vacina.nome}">
            ${vacina.nome}
        </option>
        `;

        selectVacinaLote.innerHTML += `
        <option value="${vacina.nome}">
            ${vacina.nome}
        </option>
        `;

    });

}

function calcularProximaDose(nomeVacina,dataAplicacao){

    const vacina =
    vacinas.find(v =>
        v.nome === nomeVacina
    );

    if(
        !vacina ||
        vacina.reforco !== "Sim"
    ){
        return "Não Necessária";
    }

    const data =
    new Date(dataAplicacao);

    data.setDate(
        data.getDate() +
        Number(vacina.dias)
    );

    return data.toLocaleDateString("pt-BR");

}

function atualizarTabela(){

    lista.innerHTML = "";

    if(aplicacoes.length === 0){

        lista.innerHTML = `
        <tr>
            <td colspan="5">
                Nenhuma aplicação registrada
            </td>
        </tr>
        `;

        return;

    }

    aplicacoes.forEach((aplicacao,index)=>{

        lista.innerHTML += `
        <tr>

            <td>${aplicacao.animal}</td>

            <td>${aplicacao.vacina}</td>

            <td>${aplicacao.dataAplicacao}</td>

            <td>${aplicacao.proximaDose}</td>

            <td>

                <button
                onclick="excluirAplicacao(${index})">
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

    const data =
    document.getElementById(
    "dataAplicacao"
    ).value;

    aplicacoes.push({

        animal:
        selectAnimal.value,

        vacina:
        selectVacina.value,

        dataAplicacao:
        data,

        proximaDose:
        calcularProximaDose(
            selectVacina.value,
            data
        )

    });

    salvar();

    form.reset();

    atualizarTabela();

});

function selecionarTodosAnimais(){

    const animais =
    document.querySelectorAll(
        ".animalLote"
    );

    animais.forEach(item => {

        item.checked = true;

    });

}

function aplicarLote(){

    const vacina =
    document.getElementById(
    "vacinaLote"
    ).value;

    const data =
    document.getElementById(
    "dataLote"
    ).value;

    if(!vacina){

        alert("Selecione uma vacina");

        return;

    }

    if(!data){

        alert("Selecione uma data");

        return;

    }

    const selecionados =
    document.querySelectorAll(
        ".animalLote:checked"
    );

    if(selecionados.length === 0){

        alert(
        "Selecione pelo menos um animal"
        );

        return;

    }

    selecionados.forEach(item => {

        const animal =
        suinos[item.value];

        aplicacoes.push({

            animal:
            animal.nome,

            vacina:
            vacina,

            dataAplicacao:
            data,

            proximaDose:
            calcularProximaDose(
                vacina,
                data
            )

        });

    });

    salvar();

    atualizarTabela();

    alert(
        selecionados.length +
        " aplicações registradas."
    );

}

function excluirAplicacao(index){

    if(confirm(
        "Deseja excluir esta aplicação?"
    )){

        aplicacoes.splice(index,1);

        salvar();

        atualizarTabela();

    }

}

carregarAnimais();

carregarVacinas();

atualizarTabela();