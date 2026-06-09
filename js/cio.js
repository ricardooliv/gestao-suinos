const form = document.getElementById("formCio");
const lista = document.getElementById("listaCios");
const selectPorca = document.getElementById("porca");

let cios =
JSON.parse(localStorage.getItem("cios")) || [];

const suinos =
JSON.parse(localStorage.getItem("suinos")) || [];

function salvar(){

    localStorage.setItem(
        "cios",
        JSON.stringify(cios)
    );

}

function carregarPorcas(){

    const matrizes = suinos.filter(
        animal => animal.categoria === "Matriz"
    );

    matrizes.forEach(porca => {

        selectPorca.innerHTML += `
        <option value="${porca.nome}">
            ${porca.nome}
        </option>
        `;

    });

}

function atualizarTabela(){

    lista.innerHTML = "";

    if(cios.length === 0){

        lista.innerHTML = `
        <tr>
            <td colspan="5">
                Nenhum cio registrado
            </td>
        </tr>
        `;

        return;

    }

    cios.forEach((cio,index)=>{

        const hoje = new Date();

        const cobertura =
        new Date(cio.dataCoberturaISO);

        const dias =
        Math.ceil(
            (cobertura - hoje) /
            (1000 * 60 * 60 * 24)
        );

        let status = "🟢 Aguardando";

        if(dias <= 1 && dias >= 0){
            status = "🔴 Cobrir Hoje";
        }

        if(dias < 0){
            status = "⚠ Atrasado";
        }

        lista.innerHTML += `
        <tr>

            <td>${cio.porca}</td>

            <td>${cio.dataCio}</td>

            <td>${cio.dataCobertura}</td>

            <td>${status}</td>

            <td>

                <button
                onclick="realizarCobertura(${index})">
                Cobriu
                </button>

                <button
                onclick="excluirCio(${index})">
                Excluir
                </button>

            </td>

        </tr>
        `;

    });

}

form.addEventListener("submit",function(e){

    e.preventDefault();

    const dataCio =
    new Date(
        document.getElementById("dataCio").value +
        "T00:00:00"
    );

    const cobertura =
    new Date(dataCio);

    cobertura.setDate(
        cobertura.getDate() + 1
    );

    const registro = {

        porca:
        selectPorca.value,

        dataCio:
        dataCio.toLocaleDateString("pt-BR"),

        dataCobertura:
        cobertura.toLocaleDateString("pt-BR"),

        dataCoberturaISO:
        cobertura.toISOString(),

        observacao:
        document.getElementById("observacao").value

    };

    cios.push(registro);

    salvar();

    form.reset();

    atualizarTabela();

});

function realizarCobertura(index){

    let coberturas =
    JSON.parse(
        localStorage.getItem("coberturas")
    ) || [];

    const cio = cios[index];

    const dataCobertura =
    new Date(cio.dataCoberturaISO);

    const retornoCio =
    new Date(dataCobertura);

    retornoCio.setDate(
        retornoCio.getDate() + 21
    );

    const prenhez =
    new Date(dataCobertura);

    prenhez.setDate(
        prenhez.getDate() + 30
    );

    const parto =
    new Date(dataCobertura);

    parto.setDate(
        parto.getDate() + 114
    );

    coberturas.push({

        porca: cio.porca,
        barrao: "",
        observacao: "Gerado pelo controle de cio",

        data:
        dataCobertura.toLocaleDateString("pt-BR"),

        retornoCio:
        retornoCio.toLocaleDateString("pt-BR"),

        confirmacaoPrenhez:
        prenhez.toLocaleDateString("pt-BR"),

        partoPrevisto:
        parto.toLocaleDateString("pt-BR"),

        partoPrevistoISO:
        parto.toISOString()

    });

    localStorage.setItem(
        "coberturas",
        JSON.stringify(coberturas)
    );

    cios.splice(index,1);

    salvar();

    atualizarTabela();

    alert(
        "Cobertura registrada com sucesso."
    );

}

function excluirCio(index){

    if(confirm("Excluir este cio?")){

        cios.splice(index,1);

        salvar();

        atualizarTabela();

    }

}

carregarPorcas();
atualizarTabela();