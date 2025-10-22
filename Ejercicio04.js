function calcularTotal(precio1, precio2, callback) {
    const total=precio1+precio2;

    callback(total);  
}
function callback(resultado) {
    console.log("Precio total: ", resultado); 
}