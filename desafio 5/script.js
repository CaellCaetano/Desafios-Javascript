let segundos = 0;
let minutos = 0;

let intervalo;

function atualizarCronometro() {

    segundos++;

    if (segundos == 60) {
        segundos = 0;
        minutos++;
    }

    let min =
        minutos < 10 ? "0" + minutos : minutos;

    let seg =
        segundos < 10 ? "0" + segundos : segundos;

    document.getElementById("cronometro").innerHTML =
        min + ":" + seg;
}

function iniciar() {

    clearInterval(intervalo);

    intervalo = setInterval(atualizarCronometro, 1000);
}

function pausar() {

    clearInterval(intervalo);
}

function resetar() {

    clearInterval(intervalo);

    segundos = 0;
    minutos = 0;

    document.getElementById("cronometro").innerHTML =
        "00:00";
}