# Plan de pruebas del calculador de notas

**Objetivo:** verificar que el promedio y la clasificación respetan las reglas de la consigna y controlan entradas inválidas. Responsable: Elian Danilo Gómez Páez.

## Alcance y casos

| ID | Tipo | Función | Entrada | Resultado esperado |
|---|---|---|---|---|
| P01 | Unitaria | calcularPromedio | [3, 4, 5] | 4 |
| P02 | Regresión | calcularPromedio | [] | 0, nunca NaN |
| P03 | Negativa | calcularPromedio | null | TypeError |
| P04 | Negativa | calcularPromedio | [3, "4"] | TypeError |
| P05 | Unitaria | calcularPromedio | [2] | 2 |
| P06 | Frontera | estado | 3 | Aprobado |
| P07 | Frontera | estado | 2 | Recupera |
| P08 | Frontera | estado | 1.99 | Reprobado |
| P09 | Negativa | estado | NaN | TypeError |
| P10 | Aceptación automatizada | Ambas | [4, 3.5, 4.5] | Aprobado |
| P11 | Aceptación automatizada | calcularPromedio | [] | 0 |

## Ejecución y criterios de salida
- Instalar dependencias: `npm ci`.
- Comprobar estándar de código: `npm run lint`.
- Ejecutar pruebas: `npm test -- --runInBand`.
- Condición de aprobación técnica: 11/11 pruebas aprobadas, cobertura de ramas ≥80 %, cero errores y advertencias de ESLint.

Posibles riesgos: división por cero, concatenación accidental de textos, clasificación incorrecta en los límites, aceptación de NaN. Si falla una prueba, registrar el fallo en un Issue, corregir en una rama y volver a ejecutar la suite completa.

La ejecución local final cumple las metas ([Jest](evidencias/04-jest-final.txt), [ESLint](evidencias/05-eslint-final.txt)). La aceptación humana por un compañero y la revisión de PR son actividades distintas; no se consideran realizadas por el hecho de pasar los tests.
