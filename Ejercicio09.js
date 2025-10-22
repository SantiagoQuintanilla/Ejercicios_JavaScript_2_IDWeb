function contarMultiplos(arreglo, num) {
    let contador=0; 

    for (let i=0; i<arreglo.length; i++){
        if (arreglo[i]%num===0) {
            contador++;
        }
    }
    return contador
}