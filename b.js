function contarPares(vetor) {

    let contadorpar = 0;

    for (let i = 0; i < vetor.length; i++) {

        if (vetor[i] % 2 === 0) {

            contadorpar++;
        }
    }

    return contadorpar;
}

console.log(contarPares([2, 3, 4, 7, 10, 22]));