function sacar() {

    let valor = Number(document.getElementById("valor").value);

    let resultado = "";

    let notas100 = Math.floor(valor / 100);
    valor = valor % 100;

    let notas50 = Math.floor(valor / 50);
    valor = valor % 50;

    let notas20 = Math.floor(valor / 20);
    valor = valor % 20;

    let notas10 = Math.floor(valor / 10);
    valor = valor % 10;

    let notas5 = Math.floor(valor / 5);
    valor = valor % 5;

    if (notas100 > 0) {
        resultado += notas100 + " nota(s) de 100<br>";
    }

    if (notas50 > 0) {
        resultado += notas50 + " nota(s) de 50<br>";
    }

    if (notas20 > 0) {
        resultado += notas20 + " nota(s) de 20<br>";
    }

    if (notas10 > 0) {
        resultado += notas10 + " nota(s) de 10<br>";
    }

    if (notas5 > 0) {
        resultado += notas5 + " nota(s) de 5<br>";
    }

    document.getElementById("resultado").innerHTML = resultado;
}