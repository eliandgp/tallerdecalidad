# Taller de calidad de software — calculador de notas

[![CI Calidad](https://github.com/eliandgp/tallerdecalidad/actions/workflows/ci.yml/badge.svg)](https://github.com/eliandgp/tallerdecalidad/actions)

Elian Danilo Gómez Páez · ADSO · SENA

Ejercicio práctico de las unidades 2 a 5 desarrollado en la Unidad 6. Calcula el promedio de una lista y clasifica el resultado: Aprobado (≥3), Recupera (≥2 y <3) o Reprobado (<2). Sin notas, retorna 0. Las entradas que no sean arreglos de números finitos se rechazan.

## Ejecutar localmente
Con Node.js instalado, abrir la terminal en la carpeta del proyecto:

```sh
npm ci
npm run lint
npm test -- --runInBand
```

## Resultados reproducidos

| Indicador | Original | Mejorado |
|---|---:|---:|
| Cobertura de ramas (Jest) | 25 % | 100 % |
| Errores ESLint | 2 | 0 |
| Advertencias ESLint | 0 | 0 |
| Pruebas de regresión y aceptación | 4/5 al ampliar las pruebas originales | 11/11 |

La prueba original de lista vacía falló con NaN; después de corregir, pasa. Revisar los [logs y reportes](docs/evidencias/) para verificar ambos estados. Las mediciones son locales. La insignia muestra el estado remoto del workflow en la rama principal; las pruebas de la rama de mejora se consultan en Actions.

## Entregables
- [U2. Medición](docs/u2-medicion.md)
- [U3. Plan de calidad](docs/u3-plan-calidad.md) y [mapa de normas](docs/mapa-normas.drawio)
- [Plan de pruebas](docs/plan-de-pruebas.md) (11 casos).
- [U4. Verificación y validación](docs/u4-vv.md), [checklist](docs/checklist-inspeccion.md) y [auditoría](docs/u4-auditoria.md)
- [U5. PDCA](docs/u5-pdca.md), [DMAIC y Lean](docs/u5-mejora.md)
- Código inicial en baseline/, pruebas en tests/, código corregido en src/.

## Cierre del ejercicio
Ver [trazabilidad y reproducción](PUBLICACION.md). La primera [ejecución de CI](https://github.com/eliandgp/tallerdecalidad/actions/runs/49897404968) fue exitosa. El [Pull Request #6](https://github.com/eliandgp/tallerdecalidad/pull/6) fue fusionado en `main` tras una [ejecución exitosa de CI](https://github.com/eliandgp/tallerdecalidad/actions/runs/49897774145). Los cinco Issues están cerrados. Se autorizó el cierre técnico del ejercicio sin revisión independiente de un compañero; la validación humana y la captura real de SonarQube for IDE no se realizaron. Las evidencias locales y remotas se distinguen; no se presenta como realizada ninguna actividad humana pendiente.
