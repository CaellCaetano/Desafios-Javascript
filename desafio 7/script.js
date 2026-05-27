function organizar() {

    let entrada =
        document.getElementById("numeros").value;

    let numeros =
        entrada.split(",");

   
    for (let i = 0; i < numeros.length; i++) {

        numeros[i] = Number(numeros[i].trim());
    }

   
    let crescente = [...numeros];

    for (let i = 0; i < crescente.length; i++) {

        for (let j = i + 1; j < crescente.length; j++) {

            if (crescente[i] > crescente[j]) {

                let temp = crescente[i];

                crescente[i] = crescente[j];

                crescente[j] = temp;
            }
        }
    }

   
    let decrescente = [...crescente].reverse();

    document.getElementById("resultado").innerHTML =

        "Ordem Crescente: " +
        crescente.join(", ") +

        "<br><br>" +

        "Ordem Decrescente: " +
        decrescente.join(", ");
}