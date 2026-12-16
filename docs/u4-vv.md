# Unidad 4 — Verificación y validación

## Inspección y hallazgos
| Hallazgo | Severidad | Estado | Evidencia |
|---|---|---|---|
| NaN con lista vacía | Alta | Corregido y probado localmente | 03-jest-defecto.txt y 04-jest-final.txt |
| Entradas no numéricas producen resultados inválidos | Alta | Corregido localmente | Tests de texto y arreglo inválido |
| estado(NaN) clasifica como reprobado | Media | Corregido localmente | Test NaN |
| var y anidamiento de estado | Baja | Corregido localmente | ESLint inicial y final; inspección del código |

La guía propone realizar el cambio en mejora/estado y solicitar revisión. La mejora se integró mediante el [PR #6](https://github.com/eliandgp/tallerdecalidad/pull/6); la checklist registra la inspección local y no sustituye la revisión de pares. CI verificó los 11 casos en GitHub.

## Prueba de aceptación
Historia: como docente quiero ver el estado de un aprendiz según su promedio para identificar si aprueba, recupera o reprueba.

| Escenario (Dado / Cuando / Entonces) | Esperado | Obtenido | Aceptación del usuario |
|---|---|---|---|
| Dadas 4, 3,5 y 4,5; al calcular promedio y estado | Aprobado | Aprobado | Pendiente de compañero |
| Dada la lista vacía; al calcular promedio | 0 sin error | 0 sin error | Pendiente de compañero |

Los dos escenarios están implementados en tests/aceptacion.test.js y pasaron. El resultado automático verifica los criterios, pero no certifica una aceptación humana.

Formato de validación humana: nombre del compañero (voluntario), fecha, escenario, resultado observado, ¿sirve para su tarea?, comentarios y aceptación (sí/no).

## V&V en el ciclo de vida

| Fase | Tradicional | Ágil | Evidencia |
|---|---|---|---|
| Requisitos | Revisión formal | Criterios de historia | Historia y dos escenarios |
| Diseño/código | Inspección | PR y revisión continua | Checklist local; PR integrado sin revisión independiente |
| Pruebas | Fase de verificación | Automatizadas por cambio | Registros Jest y ESLint |
| Entrega | Aceptación formal | Demo de la iteración | Aceptación automatizada; usuario pendiente |
