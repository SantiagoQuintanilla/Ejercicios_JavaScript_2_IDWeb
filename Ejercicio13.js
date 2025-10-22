function arreglosAMap(claves, valores) {
    const map=new Map();
    for (let i=0; i<claves.length; i++) {
        map.set(claves[i], valores[i])
    }
    return map; 
}