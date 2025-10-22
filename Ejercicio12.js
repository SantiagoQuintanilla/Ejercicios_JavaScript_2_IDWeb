function unionSinRepetidos(arreglo1, arreglo2) {
    let resultado=[];
    for (let i=0; i<arreglo1.length; i++){
        let repetido=false; 
        for (let j=0; j<resultado.length; j++) {
            if (arreglo1[i]===resultado[j]){
                repetido=true;
                break;
            }
        }
        if (!repetido) {
            resultado.push(arreglo1[i]);
        }
    }
    for (let i=0; i<arreglo2.length; i++){
        let repetido=false; 
        for (let j=0; j<resultado.length; j++) {
            if (arreglo2[i]===resultado[j]){
                repetido=true;
                break;
            }
        }
        if (!repetido) {
            resultado.push(arreglo2[i]);
        }
    }
    return resultado; 
}