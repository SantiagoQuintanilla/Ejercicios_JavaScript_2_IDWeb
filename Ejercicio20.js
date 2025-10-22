class Persona {
  constructor(nombre, edad, correo) {
    this.nombre = nombre;
    this.edad = edad;
    this.correo = correo;
  }
  toString() {
    return `Persona: ${this.nombre}, ${this.edad} años, ${this.correo}`;
  }
}

class Estudiante extends Persona {
  constructor(nombre, edad, correo, colegio, grado) {
    super(nombre, edad, correo);
    this.colegio = colegio;
    this.grado = grado;
  }
  estudiar() {
    return `${this.nombre} está estudiando en ${this.colegio}, grado ${this.grado}.`;
  }
  toString() {
    return `Estudiante: ${this.nombre}, ${this.edad} años, ${this.colegio} (grado ${this.grado})`;
  }
}

class Profesor extends Persona {
  constructor(nombre, edad, correo, asignatura, añosExperiencia) {
    super(nombre, edad, correo);
    this.asignatura = asignatura;
    this.añosExperiencia = añosExperiencia;
  }
  enseñar() {
    return `${this.nombre} enseña ${this.asignatura}.`;
  }
  toString() {
    return `Profesor: ${this.nombre}, ${this.edad} años, ${this.asignatura} (${this.añosExperiencia} años experiencia)`;
  }
}