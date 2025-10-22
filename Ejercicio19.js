class CuentaBancaria {
    constructor(titular, saldo=0) {
        this.titular=titular;
        this.saldo=saldo; 
    }
    depositar(monto) {
        if (monto<=0) {
            console.log("El monto a depositar debe ser positivo");
            return this.saldo; 
        }
        this.saldo+=monto;
        console.log(`Depósito exitoso. Nuevo saldo: ${this.saldo}`);
        return this.saldo; 
    }
    retirar(monto) {
        if (monto <= 0) {
            console.log("El monto a retirar debe ser positivo.");
        return this.saldo;
    }
        if (monto > this.saldo) {
            console.log("Fondos insuficientes.");
        return this.saldo;
    }
    this.saldo -= monto;
    console.log(`Retiro exitoso. Nuevo saldo: ${this.saldo}`);
    return this.saldo;
  }
}