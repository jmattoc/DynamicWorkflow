# WorkflowMapping

## Resultado del mapeo

No fue posible construir un mapeo funcional hacia el modelo DynamicWorkflow porque no existen manuales funcionales disponibles en el workspace del proyecto SDU.

## Modelo objetivo revisado

Se verifico que el modelo DynamicWorkflow contiene al menos los siguientes conceptos de dominio:

- Workflow
- WorkflowStage
- WorkflowNode
- WorkflowTransition
- WorkflowTransitionAction
- WorkflowParticipant
- WorkflowNodeRole

## Regla metodologica aplicada

El requerimiento indica expresamente:

- no inventar procesos
- basar toda la propuesta exclusivamente en los manuales

Dado que no hay manuales funcionales disponibles, cualquier mapeo concreto seria especulativo y violaria la restriccion del analisis.

## Mapeo posible con la informacion disponible

No aplicable.

## Estructura de mapeo que se utilizara cuando existan manuales

Manual
-> Workflow

Paso del proceso
-> WorkflowNode

Agrupacion o fase del proceso
-> WorkflowStage

Decision o bifurcacion
-> WorkflowTransition

Accion automatica o tecnica
-> WorkflowTransitionAction

Usuario o actor operativo
-> WorkflowParticipant

Rol habilitado por nodo
-> WorkflowNodeRole

## Elementos no mapeables por falta de fuente funcional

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

## Conclusion

No se genero mapeo funcional concreto porque no existen manuales funcionales del proyecto SDU dentro del workspace.

## Requisito pendiente para completar el mapeo

Agregar al workspace los manuales funcionales reales del proyecto SDU para poder transformar cada paso y regla hacia el modelo DynamicWorkflow sin introducir supuestos.
