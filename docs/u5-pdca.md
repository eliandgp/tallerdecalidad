# Unidad 5 — Ciclo PDCA

## Plan
Problema: cobertura de ramas del 25 % con dos pruebas y dos errores ESLint (var). Causa: se probaban resultados comunes, sin especificar escenarios límite. Metas de la guía: ramas ≥80 %, complejidad ≤5, cero advertencias y, además, cero errores de lint y todas las pruebas aprobadas.
Acciones: ampliar pruebas, corregir promedio vacío, simplificar estado, validar entradas y activar control automático.

## Do
Se reprodujo el código original y se añadieron tres pruebas de la guía: recupera, reprobado y lista vacía. Esta última falló (esperado 0, observado NaN). Se extrajeron validación y clasificación, se sustituyó var y se agregaron pruebas de frontera y aceptación. El trabajo está listo para llevar a mejora/estado; no se afirma que exista un PR remoto.

## Check

| Métrica | Antes | Después | Meta | Cumple |
|---|---:|---:|---:|---|
| Ramas Jest | 25 % | 100 % | ≥80 % | Sí |
| Errores ESLint | 2 | 0 | 0 | Sí |
| Advertencias ESLint | 0 | 0 | 0 | Sí |
| Complejidad máxima (inspección) | 3 | 3 | ≤5 | Sí |
| Pruebas tras ampliar casos | 4/5 | 11/11 | 100 % | Sí |

No se afirma que disminuyó la complejidad ciclomática: la refactorización reduce el anidamiento y elimina var; la complejidad máxima se mantiene en 3.

## Act
Conservar pruebas de regresión, hacer obligatoria la comprobación de ramas y lint, revisar cada PR y actualizar la matriz en cada iteración. Validar el pipeline y la revisión humana en GitHub antes de dar por concluido el control remoto.
