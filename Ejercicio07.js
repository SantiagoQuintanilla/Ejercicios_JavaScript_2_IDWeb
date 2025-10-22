function menorMayor (arreglo) {
    if (arreglo.length===0) {
        return [];
    }
    let menor=arreglo[0];
    let mayor=arreglo[0];

    for (let i=1; i<arreglo.length; i++) {
        const num=arreglo[i];
        if (num<menor){
            menor=num; 
        }
        if (num>mayor){
            mayor=num;
        }
    }
    return [menor, mayor];
}