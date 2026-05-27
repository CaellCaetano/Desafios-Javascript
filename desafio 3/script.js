
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Contador de tentativas
let quantidadeTentativas = 0;

function verificarNumero() {

    let palpite = Number(document.getElementById("palpite").value);

    quantidadeTentativas++;

    if (palpite > numeroSecreto) {

        document.getElementById("mensagem").innerHTML =
            "Muito alto!";

    }
    else if (palpite < numeroSecreto) {

        document.getElementById("mensagem").innerHTML =
            "Muito baixo!";

    }
    else {

        document.getElementById("mensagem").innerHTML =
            "🎉 Acertou o número!";

    }

    document.getElementById("tentativas").innerHTML =
        "Tentativas: " + quantidadeTentativas;
}