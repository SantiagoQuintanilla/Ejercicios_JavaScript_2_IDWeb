function contarValoresUnicos(arreglo) {
    const unicos=[];
    for (let i=0; i<arreglo.length; i++) {
        let repetido=false; 

        for (let j=0; j<unicos.length; j++){
            if (arreglo[i]===unicos[j]) {
                repetido=true;
                break;
            }
        }
        if(!repetido) {
            unicos[unicos.length]=arreglo[i];
        }
    }
    return unicos.length;
}