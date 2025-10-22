class EquipoFutbol {
    constructor(nombre, ciudad) {
        this.nombre=nombre;
        this.ciudad=ciudad; 
    }

    saludar() {
        console.log(`Somos el equipo ${this.nombre} de ${this.ciudad}`);
    }
}