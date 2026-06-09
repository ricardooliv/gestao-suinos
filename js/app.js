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

/* ÚLTIMA COBERTURA */

const tabelaCoberturas =
    document.getElementById("tabela-coberturas");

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
/* ===========================
   BACKUP DO SISTEMA
=========================== */

function exportarBackup(){

    const backup = {

        suinos:
        JSON.parse(localStorage.getItem("suinos")) || [],

        coberturas:
        JSON.parse(localStorage.getItem("coberturas")) || [],

        partos:
        JSON.parse(localStorage.getItem("partos")) || [],

        vacinas:
        JSON.parse(localStorage.getItem("vacinas")) || [],

        aplicacoes:
        JSON.parse(localStorage.getItem("aplicacoes")) || [],

        cios:
        JSON.parse(localStorage.getItem("cios")) || []

    };

    const dados =
    JSON.stringify(backup, null, 2);

    const blob =
    new Blob([dados], {
        type: "application/json"
    });

    const url =
    URL.createObjectURL(blob);

    const a =
    document.createElement("a");

    a.href = url;

    a.download =
    "backup-granja.json";

    a.click();

    URL.revokeObjectURL(url);

}

document
.getElementById("arquivoBackup")
?.addEventListener(
"change",
function(event){

    const arquivo =
    event.target.files[0];

    if(!arquivo){
        return;
    }

    const leitor =
    new FileReader();

    leitor.onload = function(e){

        try{

            const backup =
            JSON.parse(e.target.result);

            localStorage.setItem(
                "suinos",
                JSON.stringify(
                    backup.suinos || []
                )
            );

            localStorage.setItem(
                "coberturas",
                JSON.stringify(
                    backup.coberturas || []
                )
            );

            localStorage.setItem(
                "partos",
                JSON.stringify(
                    backup.partos || []
                )
            );

            localStorage.setItem(
                "vacinas",
                JSON.stringify(
                    backup.vacinas || []
                )
            );

            localStorage.setItem(
                "aplicacoes",
                JSON.stringify(
                    backup.aplicacoes || []
                )
            );

            localStorage.setItem(
                "cios",
                JSON.stringify(
                    backup.cios || []
                )
            );

            alert(
                "Backup restaurado com sucesso!"
            );

            location.reload();

        }catch{

            alert(
                "Arquivo inválido."
            );

        }

    };

    leitor.readAsText(arquivo);

});
/* ===========================
   RELATÓRIO PDF
=========================== */

function gerarPDF(){

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF();

    let y = 20;

    pdf.setFontSize(18);
    pdf.text("RELATÓRIO DA GRANJA", 20, y);

    y += 15;

    pdf.setFontSize(12);

    pdf.text(
        "Data: " +
        new Date().toLocaleDateString("pt-BR"),
        20,
        y
    );

    y += 15;

    pdf.text(
        "Total de Animais: " +
        suinos.length,
        20,
        y
    );

    y += 10;

    pdf.text(
        "Matrizes: " +
        suinos.filter(
            a => a.categoria === "Matriz"
        ).length,
        20,
        y
    );

    y += 10;

    pdf.text(
        "Leitoes: " +
        suinos.filter(
            a => a.categoria === "Leitão"
        ).length,
        20,
        y
    );

    y += 10;

    pdf.text(
        "Engorda: " +
        suinos.filter(
            a => a.categoria === "Engorda"
        ).length,
        20,
        y
    );

    y += 20;

    pdf.setFontSize(14);

    pdf.text(
        "ULTIMO PARTO",
        20,
        y
    );

    y += 10;

    if(partos.length > 0){

        const ultimo =
        partos[partos.length - 1];

        pdf.setFontSize(12);

        pdf.text(
            "Porca: " +
            ultimo.porca,
            20,
            y
        );

        y += 8;

        pdf.text(
            "Data: " +
            ultimo.data,
            20,
            y
        );

        y += 8;

        pdf.text(
            "Vivos: " +
            ultimo.vivos,
            20,
            y
        );

        y += 15;
    }

    pdf.setFontSize(14);

    pdf.text(
        "ULTIMA COBERTURA",
        20,
        y
    );

    y += 10;

    if(coberturas.length > 0){

        const ultima =
        coberturas[coberturas.length - 1];

        pdf.setFontSize(12);

        pdf.text(
            "Porca: " +
            ultima.porca,
            20,
            y
        );

        y += 8;

        pdf.text(
            "Cobertura: " +
            ultima.data,
            20,
            y
        );

        y += 8;

        pdf.text(
            "Parto Previsto: " +
            ultima.partoPrevisto,
            20,
            y
        );

    }

    pdf.save(
        "relatorio-granja.pdf"
    );

}
function toggleSistema(){

    const menu =
    document.getElementById(
        "menuSistema"
    );

    if(menu.style.display === "block"){

        menu.style.display = "none";

    }else{

        menu.style.display = "block";

    }

}