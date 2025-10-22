function contarRepeticiones(arreglo) {
    const map=new Map();
    for (const valor of arreglo) {
        map.set(valor, (map.get(valor) || 0) +1);
    }
    return map;
}