const form = document.getElementById("formCobertura");
const lista = document.getElementById("listaCoberturas");
const selectPorca = document.getElementById("porca");

let coberturas =
JSON.parse(localStorage.getItem("coberturas")) || [];

function carregarMatrizes(){

    const suinos =
    JSON.parse(localStorage.getItem("suinos")) || [];

    const matrizes =
    suinos.filter(
        animal => animal.categoria === "Matriz"
    );

    matrizes.forEach(matriz => {

        const option =
        document.createElement("option");

        option.value = matriz.nome;
        option.textContent = matriz.nome;

        selectPorca.appendChild(option);

    });

}

function formatarData(data){
    return data.toLocaleDateString("pt-BR");
}

function diasEntre(dataFutura){

    const hoje = new Date();

    const diferenca =
    dataFutura.getTime() - hoje.getTime();

    return Math.ceil(
        diferenca / (1000 * 60 * 60 * 24)
    );

}

function atualizarTabela(){

    lista.innerHTML = "";

    if(coberturas.length === 0){

        lista.innerHTML = `
        <tr>
            <td colspan="10">
                Nenhuma cobertura cadastrada
            </td>
        </tr>
        `;

        return;
    }

    coberturas.forEach((cobertura,index)=>{

        let diasRestantes = "-";
        let status = "Gestante";

        if(cobertura.partoPrevistoISO){

            const parto =
            new Date(cobertura.partoPrevistoISO);

            diasRestantes =
            diasEntre(parto);

            if(diasRestantes <= 7 && diasRestantes >= 0){
                status = "⚠ Próxima do Parto";
            }

            if(diasRestantes < 0){
                status = "🐷 Já deveria ter parido";
            }

        }

        lista.innerHTML += `
        <tr>

            <td>${cobertura.porca || ""}</td>

            <td>${cobertura.barrao || ""}</td>

            <td>${cobertura.data || ""}</td>

            <td>${cobertura.retornoCio || "-"}</td>

            <td>${cobertura.confirmacaoPrenhez || "-"}</td>

            <td>${cobertura.partoPrevisto || "-"}</td>

            <td>${diasRestantes}</td>

            <td>${status}</td>

            <td>${cobertura.observacao || ""}</td>

            <td>

    <button onclick="registrarParto(${index})">
        🐷 Parto
    </button>

    <button onclick="excluirCobertura(${index})">
        Excluir
    </button>

</td>

        </tr>
        `;

    });

}

form.addEventListener("submit",function(e){

    e.preventDefault();

    const dataCobertura =
    new Date(
        document.getElementById("dataCobertura").value + "T00:00:00"
    );

    const retornoCio =
    new Date(dataCobertura);

    retornoCio.setDate(
        retornoCio.getDate() + 21
    );

    const confirmacaoPrenhez =
    new Date(dataCobertura);

    confirmacaoPrenhez.setDate(
        confirmacaoPrenhez.getDate() + 30
    );

    const partoPrevisto =
    new Date(dataCobertura);

    partoPrevisto.setDate(
        partoPrevisto.getDate() + 114
    );

    const cobertura = {

        porca:
        document.getElementById("porca").value,

        barrao:
        document.getElementById("barrao").value,

        observacao:
        document.getElementById("observacao").value,

        data:
        formatarData(dataCobertura),

        retornoCio:
        formatarData(retornoCio),

        confirmacaoPrenhez:
        formatarData(confirmacaoPrenhez),

        partoPrevisto:
        formatarData(partoPrevisto),

        partoPrevistoISO:
        partoPrevisto.toISOString()

    };

    coberturas.push(cobertura);

    localStorage.setItem(
        "coberturas",
        JSON.stringify(coberturas)
    );

    form.reset();

    atualizarTabela();

});

function excluirCobertura(index){

    if(confirm("Deseja excluir esta cobertura?")){

        coberturas.splice(index,1);

        localStorage.setItem(
            "coberturas",
            JSON.stringify(coberturas)
        );

        atualizarTabela();

    }

}
function registrarParto(index){

    const cobertura =
    coberturas[index];

    const vivos = prompt(
        "Quantos leitões nasceram vivos?"
    );

    if(vivos === null) return;

    const mortos = prompt(
        "Quantos leitões nasceram mortos?"
    );

    if(mortos === null) return;

    let partos =
    JSON.parse(
        localStorage.getItem("partos")
    ) || [];

    const parto = {

        porca:
        cobertura.porca,

        data:
        new Date().toISOString().split("T")[0],

        vivos:
        Number(vivos),

        mortos:
        Number(mortos)

    };

    partos.push(parto);

    localStorage.setItem(
        "partos",
        JSON.stringify(partos)
    );

    let suinos =
    JSON.parse(
        localStorage.getItem("suinos")
    ) || [];

    for(let i = 1; i <= Number(vivos); i++){

        const numero =
        String(i).padStart(2,"0");

        suinos.push({

            brinco:
            "L" +
            Date.now() +
            numero,

            nome:
            `${cobertura.porca}-${numero}`,

            sexo:
            "Não definido",

            nascimento:
            parto.data,

            categoria:
            "Leitão",

            peso: 0,

            observacao:
            `Filho da matriz ${cobertura.porca}`

        });

    }

    localStorage.setItem(
        "suinos",
        JSON.stringify(suinos)
    );

    coberturas.splice(index,1);

    localStorage.setItem(
        "coberturas",
        JSON.stringify(coberturas)
    );

    atualizarTabela();

    alert(
        "Parto registrado com sucesso!"
    );

}

carregarMatrizes();
atualizarTabela();