const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calcularPromedio, estado } = require(process.env.NOTAS_BASE === '1'
  ? '../baseline/notas' : '../src/notas');
test('promedio ordinario', () => assert.equal(calcularPromedio([3,4,5]), 4));
test('estado aprobado', () => assert.equal(estado(4), 'Aprobado'));
test('lista vacía sin NaN', () => assert.equal(calcularPromedio([]), 0));
test('el promedio debe ser un arreglo', () => assert.throws(() => calcularPromedio(null), TypeError));
test('nota no numérica', () => assert.throws(() => calcularPromedio([3,'4']), TypeError));
test('promedio de un elemento', () => assert.equal(calcularPromedio([2]), 2));
test('estado en el límite 3', () => assert.equal(estado(3), 'Aprobado'));
test('estado en el límite 2', () => assert.equal(estado(2), 'Recupera'));
test('estado por debajo de 2', () => assert.equal(estado(1.99), 'Reprobado'));
test('estado no admite NaN', () => assert.throws(() => estado(NaN), TypeError));
test('aceptación: docente consulta 4, 3.5, 4.5', () => assert.equal(estado(calcularPromedio([4,3.5,4.5])), 'Aprobado'));
test('aceptación: sin notas', () => assert.equal(calcularPromedio([]), 0));
