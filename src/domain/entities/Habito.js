class Habito {
  constructor({ id, nombre, descripcion, metaDiaria, fechaCreacion }) {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.metaDiaria = metaDiaria;
    this.fechaCreacion = fechaCreacion || new Date();
  }

  esValido() {
    if (!this.nombre || this.nombre.trim().length === 0) {
      throw new Error('El nombre es obligatorio');
    }
    if (this.metaDiaria <= 0) {
      throw new Error('La meta diaria debe ser mayor a 0');
    }
  }
}

module.exports = Habito;

