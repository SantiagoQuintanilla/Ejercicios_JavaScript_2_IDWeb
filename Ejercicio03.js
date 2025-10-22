// Funcion principal //
function operar(num1, num2, operacion) {
    return operacion(num1, num2);
}
// Funciones de operaciones aritméticas //
const sumar=(num1, num2) => num1+num2; 

const restar=(num1, num2) => num1-num2; 

const multiplicar=(num1, num2) => num1*num2; 

const dividir=function(num1, num2) {
    if (num2!==0) {
        return num1/num2; 
    } else {
        return "Error: división por cero";
    }
}

const potencia=(num1, num2) => num1**num2;

const modulo=(num1, num2) => num1%num2; 