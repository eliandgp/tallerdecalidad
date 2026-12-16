const { calcularPromedio, estado } = require('../src/notas');
test('docente: consulta promedio y estado de tres notas', () => {
  expect(estado(calcularPromedio([4, 3.5, 4.5]))).toBe('Aprobado');
});
test('docente: consulta sin notas', () => {
  expect(calcularPromedio([])).toBe(0);
});
