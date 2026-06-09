const indice =
localStorage.getItem("animalSelecionado");

const suinos =
JSON.parse(localStorage.getItem("suinos")) || [];

const aplicacoes =
JSON.parse(localStorage.getItem("aplicacoes")) || [];

const animal = suinos[indice];

if(animal){

    document.getElementById(
        "dadosAnimal"
    ).innerHTML = `

        <p><strong>Brinco:</strong> ${animal.brinco}</p>

        <p><strong>Nome:</strong> ${animal.nome}</p>

        <p><strong>Sexo:</strong> ${animal.sexo}</p>

        <p><strong>Nascimento:</strong> ${animal.nascimento}</p>

        <p><strong>Categoria:</strong> ${animal.categoria}</p>

        <p><strong>Peso:</strong> ${animal.peso} kg</p>

        <p><strong>Observação:</strong> ${animal.observacao || "-"}</p>

    `;

}

const vacinasAnimal =
aplicacoes.filter(
item => item.animal === animal.nome
);

if(vacinasAnimal.length > 0){

    document.getElementById(
        "vacinasAnimal"
    ).innerHTML = vacinasAnimal.map(v => `

        <p>
        ${v.vacina}
        - ${v.dataAplicacao}
        </p>

    `).join("");

}else{

    document.getElementById(
        "vacinasAnimal"
    ).innerHTML =
    "Nenhuma aplicação registrada";

}