const suinos = JSON.parse(
    localStorage.getItem("suinos")
) || [];

const partos = JSON.parse(
    localStorage.getItem("partos")
) || [];

const coberturas = JSON.parse(
    localStorage.getItem("coberturas")
) || [];

/* CARDS */

document.getElementById("total-suinos").textContent =
    suinos.length;

document.getElementById("matrizes").textContent =
    suinos.filter(
        animal => animal.categoria === "Matriz"
    ).length;

document.getElementById("leitoes").textContent =
    suinos.filter(
        animal => animal.categoria === "Leitão"
    ).length;

document.getElementById("abate").textContent =
    suinos.filter(
        animal => animal.categoria === "Engorda"
    ).length;

/* ÚLTIMO PARTO */

const tabelaPartos =
    document.getElementById("tabela-partos");

if (tabelaPartos) {

    if (partos.length > 0) {

        const ultimoParto =
            partos[partos.length - 1];

        tabelaPartos.innerHTML = `
            <tr>
                <td>${ultimoParto.porca}</td>
                <td>${ultimoParto.data}</td>
                <td>${ultimoParto.vivos}</td>
            </tr>
        `;

    } else {

        tabelaPartos.innerHTML = `
            <tr>
                <td colspan="3">
                    Nenhum parto registrado
                </td>
            </tr>
        `;

    }

}

/* PRÓXIMA COBERTURA */

const tabelaCoberturas =
    document.getElementById("tabela-coberturas");

if (tabelaCoberturas) {

    if (coberturas.length > 0) {

        const ultimaCobertura =
            coberturas[coberturas.length - 1];

        tabelaCoberturas.innerHTML = `
            <tr>
                <td>${ultimaCobertura.porca}</td>
                <td>${ultimaCobertura.data}</td>
                <td>${ultimaCobertura.partoPrevisto}</td>
            </tr>
        `;

    } else {

        tabelaCoberturas.innerHTML = `
            <tr>
                <td colspan="3">
                    Nenhuma cobertura registrada
                </td>
            </tr>
        `;

    }

}

/* ALERTAS */

const alertas =
    document.getElementById("alertas");

if(alertas){

    alertas.innerHTML = "";

    coberturas.forEach(cobertura => {

        if(!cobertura.partoPrevistoISO){
            return;
        }

        const parto =
            new Date(cobertura.partoPrevistoISO);

        const hoje =
            new Date();

        const dias =
            Math.ceil(
                (parto - hoje) /
                (1000 * 60 * 60 * 24)
            );

        if(dias <= 7 && dias >= 0){

            alertas.innerHTML += `
                <tr>
                    <td>${cobertura.porca}</td>
                    <td>Parto Próximo</td>
                    <td>${cobertura.partoPrevisto}</td>
                </tr>
            `;

        }

    });

    if(alertas.innerHTML === ""){

        alertas.innerHTML = `
            <tr>
                <td colspan="3">
                    Nenhum evento próximo
                </td>
            </tr>
        `;

    }

}