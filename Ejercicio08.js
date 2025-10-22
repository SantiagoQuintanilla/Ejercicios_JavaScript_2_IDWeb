function invertirArreglo(arreglo) {
    const invertido=[];
    const longitud=arreglo.length;

    for (let i=0; i<longitud; i++){
        invertido[i]=arreglo[longitud-1-i];
    }
    return invertido;
}