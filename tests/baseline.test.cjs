const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calcularPromedio, estado } = require('../baseline/notas');
test('promedio de tres notas', () => assert.equal(calcularPromedio([3,4,5]),4));
test('estado aprobado',()=>assert.equal(estado(4),'Aprobado'));
