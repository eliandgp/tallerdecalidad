function validarNotas(notas) {
  if (!Array.isArray(notas)) throw new TypeError('Se requiere un arreglo');
  if (notas.some(nota => !Number.isFinite(nota))) {
    throw new TypeError('Las notas deben ser números finitos');
  }
}

function calcularPromedio(notas) {
  validarNotas(notas);
  if (notas.length === 0) return 0;
  return notas.reduce((total, nota) => total + nota, 0) / notas.length;
}

function clasificar(promedio) {
  if (promedio >= 3) return 'Aprobado';
  if (promedio >= 2) return 'Recupera';
  return 'Reprobado';
}

function estado(promedio) {
  if (!Number.isFinite(promedio)) throw new TypeError('Promedio inválido');
  return clasificar(promedio);
}

module.exports = { calcularPromedio, estado };
