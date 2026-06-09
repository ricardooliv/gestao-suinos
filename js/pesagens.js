const form = document.getElementById("formPesagem");
const lista = document.getElementById("listaPesagens");

let pesagens =
    JSON.parse(localStorage.getItem("pesagens")) || [];

function atualizarTabela() {

    lista.innerHTML = "";

    pesagens.forEach((pesagem, index) => {

        lista.innerHTML += `
            <tr>
                <td>${pesagem.animal}</td>
                <td>${pesagem.data}</td>
                <td>${pesagem.peso} kg</td>

                <td>
                    <button onclick="excluirPesagem(${index})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;

    });

}

form.addEventListener("submit", function(e){

    e.preventDefault();

    const pesagem = {

        animal:
            document.getElementById("animal").value,

        data:
            document.getElementById("dataPesagem").value,

        peso:
            document.getElementById("peso").value

    };

    pesagens.push(pesagem);

    localStorage.setItem(
        "pesagens",
        JSON.stringify(pesagens)
    );

    form.reset();

    atualizarTabela();

});

function excluirPesagem(index){

    if(confirm("Excluir esta pesagem?")){

        pesagens.splice(index,1);

        localStorage.setItem(
            "pesagens",
            JSON.stringify(pesagens)
        );

        atualizarTabela();

    }

}

atualizarTabela();