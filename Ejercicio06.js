function sumaPositivos (arreglo) {
    let suma=0;
    for (const num of arreglo) {
        if (num>0) {
            suma+=num;
        }
    }
    return suma; 
}