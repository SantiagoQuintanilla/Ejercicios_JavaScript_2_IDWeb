// Función declarada //
function promedioDeclarada(num1, num2, num3) {
    return (num1+num2+num3)/3;
}
// Función expresada //
const promedioExpresada = function(num1, num2, num3) {
    return (num1+num2+num3)/3;
}
// Función flecha con bloque //
const promedioFlechaBloque = (num1, num2, num3) => {
    const suma=num1+num2+num3;
    return suma/3;
} 
// Función flecha simplificada //
const promedioFlechaSimplificada = (num1, num2, num3) => (num1+num2+num3)/3;