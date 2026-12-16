# Mejora continua — DMAIC y Lean

| Fase DMAIC | Resultado |
|---|---|
| Definir | Evitar NaN y clasificaciones inválidas |
| Medir | Ramas 25 %, dos errores de lint, falla 1 de 5 en suite ampliada |
| Analizar | Casos válidos solamente; falta regla para lista vacía y otras entradas inválidas |
| Mejorar | Retorno 0 para lista vacía, validación de entradas y clasificación sin anidamiento |
| Controlar | Umbral Jest, ESLint, checklist y workflow |

Diagrama editable: [causa raíz](causa-raiz.drawio).

| Desperdicio Lean | Evidencia | Acción |
|---|---|---|
| Defectos | NaN reproducido antes de corregir | Prueba de regresión |
| Retrabajo | Corrección posterior a casos de frontera | Definir criterios antes de programar |
| Espera | Revisión remota aún sin realizar | Solicitar revisor antes de fusionar |
| Funciones innecesarias | No identificado en el alcance | No agregar funcionalidades fuera de requisitos |
| Cambio de contexto | No existe registro de tiempo | Limitar tareas en curso |

Los Issues #1–#5 existentes permiten controlar las correcciones, pruebas, CI y documentación; los cinco Issues registran comentarios de evidencia y están cerrados técnicamente. El PR #6 se integró en main tras verificar CI; no se realizó revisión humana. Registrar nuevos desperdicios como mejoras si corresponden.

| Iteración | Cobertura ramas Jest | Errores ESLint | Advertencias ESLint | Pruebas |
|---|---:|---:|---:|---:|
| Original, dos casos | 25 % | 2 | 0 | 2/2; falla umbral |
| Original, cinco casos | 100 % | 2 (sin cambio de código) | 0 | 4/5 |
| Código corregido | 100 % | 0 | 0 | 11/11 |

La tendencia demuestra mejoras reales en corrección y cobertura. No se debe confundir 100 % de cobertura con ausencia de defectos. La regla recomendada de cierre contempla pruebas y revisión, no solamente el número de cobertura. En este ejercicio se hizo una excepción autorizada para el cierre técnico sin revisión de pares.
