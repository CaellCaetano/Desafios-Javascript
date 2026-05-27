function analisarFrase() {

    let frase =
        document.getElementById("frase").value;

    // QUANTIDADE DE CARACTERES
    let caracteres = frase.length;

    // QUANTIDADE DE PALAVRAS
    let palavras =
        frase.trim().split(" ").length;

    // FRASE INVERTIDA
    let invertida =
        frase.split("")
              .reverse()
              .join("");

    // REMOVE ESPAÇOS E MAIÚSCULAS
    let fraseLimpa =
        frase.toLowerCase()
             .replaceAll(" ", "");

    let fraseInvertida =
        fraseLimpa.split("")
                  .reverse()
                  .join("");

    // VERIFICA PALÍNDROMO
    let resultadoPalindromo = "";

    if (fraseLimpa == fraseInvertida) {

        resultadoPalindromo =
            "É um palíndromo ✅";
    }
    else {

        resultadoPalindromo =
            "Não é um palíndromo ❌";
    }

    document.getElementById("resultado").innerHTML =

        "Quantidade de caracteres: " +
        caracteres +

        "<br><br>" +

        "Quantidade de palavras: " +
        palavras +

        "<br><br>" +

        "Frase invertida: " +
        invertida +

        "<br><br>" +

        resultadoPalindromo;
}