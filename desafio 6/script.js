let opcoes = ["Pedra", "Papel", "Tesoura"];

let pontosJogador = 0;
let pontosMaquina = 0;

function jogar(escolhaJogador) {

    let numeroAleatorio =
        Math.floor(Math.random() * 3);

    let escolhaMaquina =
        opcoes[numeroAleatorio];

    let resultado = "";

    if (escolhaJogador == escolhaMaquina) {

        resultado = "Empate!";

    }
    else if (
        (escolhaJogador == "Pedra" && escolhaMaquina == "Tesoura") ||

        (escolhaJogador == "Papel" && escolhaMaquina == "Pedra") ||

        (escolhaJogador == "Tesoura" && escolhaMaquina == "Papel")
    ) {

        resultado = "Você venceu! 🎉";

        pontosJogador++;
    }
    else {

        resultado = "A máquina venceu! 🤖";

        pontosMaquina++;
    }

    document.getElementById("resultado").innerHTML =
        "Você escolheu: " + escolhaJogador + "<br>" +
        "Máquina escolheu: " + escolhaMaquina + "<br><br>" +
        resultado;

    document.getElementById("placar").innerHTML =
        "Você: " + pontosJogador +
        " | Máquina: " + pontosMaquina;
}