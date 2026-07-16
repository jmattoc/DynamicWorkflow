# SeedSummary

## Resultado general

El archivo [SeedFromManual.sql](SeedFromManual.sql) fue generado utilizando exclusivamente la información disponible en:

- [WorkflowAnalysis.md](WorkflowAnalysis.md)
- [WorkflowMapping.md](WorkflowMapping.md)

Ambos documentos concluyen que no existen manuales funcionales del proyecto SDU dentro del workspace.

## Cantidades creadas

- Workflows creados: 0
- WorkflowStages creados: 0
- WorkflowNodes creados: 0
- WorkflowTransitions creadas: 0
- WorkflowTransitionActions creadas: 0
- WorkflowNodeRoles creados: 0
- WorkflowParticipants creados: 0

## Partes del manual que no pudieron mapearse

No fue posible mapear ninguna parte funcional porque no existe material funcional disponible en el workspace.

Elementos no mapeables documentados en [WorkflowMapping.md](WorkflowMapping.md):

- nombre real del proceso
- objetivo del proceso
- actores reales
- responsables por actividad
- estados del flujo
- decisiones y reglas
- aprobaciones y rechazos
- documentos requeridos
- notificaciones
- automatizaciones
- excepciones

## Supuestos necesarios

No se realizaron supuestos funcionales.

Se aplicaron únicamente supuestos técnicos mínimos para que el script sea ejecutable y seguro:

- si la base DynamicWorkflow no existe, el script termina sin error operativo y sin cambios
- si faltan tablas del modelo objetivo, el script termina sin insertar datos
- no se insertan filas porque hacerlo requeriría inventar procesos o actividades inexistentes en los manuales

## Restricción adicional identificada

Durante la revisión del modelo de dominio actual se observó que las entidades revisadas no exponen columnas PositionX y PositionY para WorkflowNode.

Por lo tanto, incluso si existieran manuales funcionales, la asignación de posiciones para el diseñador requeriría confirmar primero que dichas columnas existen en la base de datos real o que el modelo fue extendido para soportarlas.

## Conclusión

El seed generado es deliberadamente conservador: ejecuta validaciones estructurales, no rompe la integridad referencial y evita insertar datos no sustentados por manuales funcionales.
