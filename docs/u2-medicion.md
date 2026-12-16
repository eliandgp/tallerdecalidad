# Unidad 2 — Medición de calidad

Elian Danilo Gómez Páez · ADSO · Calculador de notas en JavaScript.

## Método y punto de partida

Se reprodujo el código inicial de la guía (con dos pruebas básicas) y se midió con Jest 29 y ESLint 8. Se fijaron las metas de la guía: ramas ≥80 %, advertencias de ESLint = 0, complejidad ≤5; además, ninguna infracción de lint ni defecto funcional conocido sin resolver. Las mediciones son ejecuciones locales reproducibles, no resultados de GitHub Actions ni capturas de SonarQube.

| Característica (ISO/IEC 25010, modelo estudiado) | Indicador | Meta | Inicial | Final | Cumple |
|---|---|---:|---:|---:|---:|
| Mantenibilidad | Complejidad máxima por inspección de decisiones | ≤5 | 3 | 3 | Sí |
| Mantenibilidad | Advertencias de ESLint | 0 | 0 | 0 | Sí |
| Mantenibilidad | Errores de ESLint | 0 | 2 | 0 | Sí |
| Fiabilidad | Cobertura de ramas (Jest) | ≥80 % | 25 % | 100 % | Sí |
| Adecuación funcional | Pruebas ejecutadas y aprobadas | 100 % | 2/2 (suite básica) | 11/11 | Sí, suite final |
| Adecuación funcional | Defectos detectados por las pruebas actuales sin resolver | 0 | 1 con la suite ampliada de 5 | 0 en la suite final | Sí, alcance probado |
| Proyecto | Tareas terminadas / total (tablero aportado) | 100 % | 2/5 = 40 % en la captura | 5/5 Issues cerrados; columnas del Project no verificadas | Sí, cierre técnico de Issues |

El análisis de complejidad cuenta un camino de entrada más las decisiones de cada función (máximo 3 en ambas versiones); se reduce la profundidad del anidamiento de estado mediante retornos anticipados. ESLint usa la configuración de la guía con umbral 3. No se confunde una inspección local con un informe real de SonarQube.

## Pruebas y decisión

- [Jest inicial](evidencias/02-jest-inicial.txt): 72,72 % sentencias, 25 % ramas, 100 % funciones, 70 % líneas. Las dos pruebas pasan, pero el umbral mínimo falla.
- [Jest con el defecto](evidencias/03-jest-defecto.txt): cobertura 100 % al probar todos los caminos del código inicial; 4/5 pruebas pasan. La lista vacía devuelve NaN.
- [Jest final](evidencias/04-jest-final.txt): 100 % de sentencias, ramas, funciones y líneas, 11/11 pruebas pasan.
- [ESLint inicial](evidencias/01-eslint-inicial.txt): dos errores no-var; [ESLint final](evidencias/05-eslint-final.txt): cero errores y advertencias.

Decisiones: primero cubrir los casos de recuperación, reprobación y lista vacía; corregir la división por cero y validar entradas; aplicar lint y umbral de cobertura como puertas del pipeline. Una cobertura alta mide ejecución, no garantiza que el resultado sea correcto.

## Tablero
Se identificaron cinco Issues del repositorio [tallerdecalidad](https://github.com/eliandgp/tallerdecalidad/issues). La captura aportada muestra dos en Done, dos en Por Hacer y uno En Revisión. El avance era 40 % en esa evidencia. El repositorio registra ahora 5/5 Issues cerrados tras publicar y ejecutar CI; no se han inspeccionado los estados actuales de las columnas del Project ni realizado la revisión independiente. Puntos por sesión: no existe registro suficiente; asignar estimación antes de la próxima iteración. Pendiente: captura real de Problems en VS Code (SonarQube for IDE) y captura actualizada de Projects.
