function maiorValor(vetor) {
    
    let maior = vetor[0];
    let posicao = 0;

    for (let i = 1; i < vetor.length; i++) {

        if (vetor[i] > maior) {

            maior = vetor[i];
            
            posicao = i;
        }
    }

    return { maior, posicao };
}

let resultado = maiorValor([5, 9, 2, 9, 1]);
console.log("maior =", resultado.maior);
console.log("posição =", resultado.posicao);
