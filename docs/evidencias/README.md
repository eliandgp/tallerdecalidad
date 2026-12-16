# Evidencias reproducidas

Archivos TXT: salida real de Jest y ESLint en una reproducción local de la consigna, usando las versiones registradas en 00-versiones.txt. La ruta absoluta del entorno en ESLint inicial fue abreviada a la ruta relativa del proyecto; las cifras no se modificaron.

- 01: dos infracciones no-var, cero advertencias.
- 02: dos pruebas básicas, 25 % de ramas; el chequeo del umbral de 80 % falla.
- 03: cinco pruebas, un fallo por NaN, aunque la cobertura de ramas es 100 %.
- 04: once pruebas, todas aprobadas; 100 % de cobertura en todas las categorías.
- 05: ESLint termina con código 0 y no muestra hallazgos.

Los informes HTML están en cobertura-inicial/index.html y cobertura-final/index.html. Descárgalos junto con sus archivos auxiliares para abrirlos en el navegador. No corresponden a ejecuciones de GitHub Actions ni a un análisis de SonarQube.

- [06: evidencia remota de GitHub Actions](06-ci-github.md), ejecución exitosa del pipeline en la rama de mejora.
