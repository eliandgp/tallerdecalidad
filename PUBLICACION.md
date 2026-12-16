# Trazabilidad y reproducción

Repositorio: https://github.com/eliandgp/tallerdecalidad

- `linea-base`: reconstrucción del código del taller inicial y sus dos pruebas originales, publicada ahora. Conserva deliberadamente el defecto NaN y las declaraciones var.
- `mejora/estado`: implementación corregida, documentación, pruebas y CI.
- `main`: rama de integración. La mejora se propone mediante [Pull Request #6](https://github.com/eliandgp/tallerdecalidad/pull/6), para permitir una revisión.

Para repetir las pruebas, clonar el repositorio, cambiar a la rama deseada y ejecutar:

```sh
npm ci
npm run lint
npm test -- --runInBand
```

En linea-base es esperado que ESLint y el umbral de cobertura fallen. La versión mejorada debe pasar.

## Issues existentes
- #1: corregir NaN con lista vacía; prueba de regresión y registro de fallo.
- #2: simplificar condiciones anidadas; comparar src/notas.js con baseline/notas.js.
- #3: cobertura ≥80 %; reporte Jest.
- #4: pipeline; workflow .github/workflows/ci.yml.
- #5: documentación de pruebas; docs/plan-de-pruebas.md y docs/u4-vv.md.

Los cinco Issues están cerrados con evidencia técnica y el [pipeline](https://github.com/eliandgp/tallerdecalidad/actions/runs/49897404968) pasó. El tablero debe mostrar el estado real de los Issues. No se verificó directamente el campo Status de GitHub Projects. La revisión de pares, validación de usuario y captura de SonarQube requieren ejecución y evidencia independientes. No se certifican como realizadas únicamente con las pruebas automatizadas.
