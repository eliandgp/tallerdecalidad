# Unidad 3 — Plan de calidad

## 1. Política
Entregar un calculador que produzca resultados correctos para las notas de un aprendiz, con reglas claras, pruebas reproducibles y cambios rastreables.

## 2. Objetivos medibles
- Mantener cobertura de ramas ≥80 % y todas las pruebas aprobadas.
- Cero errores y advertencias de ESLint.
- Integrar cambios mediante Pull Request revisado, con chequeos CI exitosos.

## 3. Estrategias
Diseñar casos de frontera (2 y 3), lista vacía y datos incorrectos; ejecutar Jest y ESLint antes de integrar; inspeccionar cambios con una lista de chequeo. El workflow CI Calidad instala dependencias mediante npm ci, ejecuta lint y pruebas con cobertura, y conserva el reporte. Se verificó la [ejecución remota CI Calidad #1](https://github.com/eliandgp/tallerdecalidad/actions/runs/49897404968) con resultado exitoso. El [PR #6](https://github.com/eliandgp/tallerdecalidad/pull/6) fue integrado luego de verificar el pipeline en la rama de mejora. Se autorizó el cierre técnico sin revisión independiente; para una iteración posterior, se recomienda exigir revisión y protección de main.

## 4. Roles

| Rol | Responsabilidad | Asignación |
|---|---|---|
| Desarrollador | Implementa y corrige código | Elian |
| QA | Define metas y checklist | Elian |
| QC | Ejecuta pruebas y registra defectos | Elian |
| Revisor | Inspecciona cambios y comenta el PR | Compañero por confirmar |
| Usuario docente | Valida resultados de escenarios | Compañero por confirmar |

## 5. QA frente a QC

| Actividad | Tipo | Justificación |
|---|---|---|
| Definir el estándar de código | QA | Previene defectos |
| Ejecutar npm test | QC | Detecta defectos |
| Capacitar en revisión | QA | Previene errores del proceso |
| Ejecutar npm run lint | QC | Inspecciona el producto |
| Auditar flujo de PR | QA | Comprueba que se sigue el proceso |

ISO 9001 orienta la política y los objetivos; ISO/IEC/IEEE 12207 organiza el ciclo de vida; ISO/IEC 15504/SPICE (familia 33000) evalúa la capacidad de procesos. ISO/IEC 25010 sirve para elegir características de producto. Ver [mapa editable](mapa-normas.drawio).
