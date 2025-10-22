function mostrarPropiedades(objeto) {
    Object.entries(objeto).forEach(([clave, valor]) => {
        console.log(clave, ":", valor);
    });
    const total=Object.keys(objeto).length; 
    return total; 
}