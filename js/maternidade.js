const form = document.getElementById("formParto");
const lista = document.getElementById("listaPartos");

let partos =
JSON.parse(localStorage.getItem("partos")) || [];

function atualizarTabela() {

    lista.innerHTML = "";

    if(partos.length === 0){

        lista.innerHTML = `
        <tr>
            <td colspan="5">
                Nenhum parto registrado
            </td>
        </tr>
        `;

        return;
    }

    partos.forEach((parto, index) => {

        lista.innerHTML += `
            <tr>
                <td>${parto.porca}</td>
                <td>${parto.data}</td>
                <td>${parto.vivos}</td>
                <td>${parto.mortos}</td>

                <td>
                    <button onclick="excluirParto(${index})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });

}

form.addEventListener("submit", function(e){

    e.preventDefault();

    const parto = {

        porca: document.getElementById("porca").value,

        data: document.getElementById("dataParto").value,

        vivos: Number(
            document.getElementById("vivos").value
        ),

        mortos: Number(
            document.getElementById("mortos").value
        )

    };

    partos.push(parto);

    let suinos =
    JSON.parse(
        localStorage.getItem("suinos")
    ) || [];

    for(let i = 1; i <= parto.vivos; i++){

        const numero =
        String(i).padStart(2,"0");

        const codigoAnimal =
        "L" +
        Date.now().toString().slice(-6) +
        numero;

        suinos.push({

            brinco: codigoAnimal,

            nome: `${parto.porca}-${numero}`,

            sexo: "Não definido",

            nascimento: parto.data,

            categoria: "Leitão",

            peso: 0,

            observacao:
            `Filho da matriz ${parto.porca}`

        });

    }

    localStorage.setItem(
        "suinos",
        JSON.stringify(suinos)
    );

    localStorage.setItem(
        "partos",
        JSON.stringify(partos)
    );

    form.reset();

    atualizarTabela();

});

function excluirParto(index){

    if(confirm("Deseja excluir este parto?")){

        partos.splice(index,1);

        localStorage.setItem(
            "partos",
            JSON.stringify(partos)
        );

        atualizarTabela();

    }

}

atualizarTabela();