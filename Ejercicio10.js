function paresAlCuadrado(arreglo) {
    const pares=[];
    for (let i=0; i<arreglo.length; i++) {
        if (arreglo[i]%2===0) {
            pares.push(arreglo[i]**2);
        }
    }
    return pares; 
}