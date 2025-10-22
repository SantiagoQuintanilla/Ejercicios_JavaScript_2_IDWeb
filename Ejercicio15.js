function invertirMap(map) {
    const mapInverso=new Map();
    for (const[clave, valor] of map) {
        mapInverso.set(valor, clave);
    } 
    return mapInverso; 
}