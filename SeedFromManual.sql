/*
    SeedFromManual.sql

    Fuente exclusiva:
    - WorkflowAnalysis.md
    - WorkflowMapping.md

    Resultado del analisis funcional:
    No existen manuales funcionales del proyecto SDU disponibles en el workspace.
    Por restriccion explicita, no se insertan datos ficticios ni se inventan procesos,
    actividades, estados, decisiones, transiciones o responsables.

    Efecto del script:
    - Valida la existencia de la base DynamicWorkflow.
    - Valida la existencia de las tablas objetivo del modelo.
    - No inserta filas.
    - Finaliza sin error cuando el entorno existe.

    Nota de modelo:
    En las entidades revisadas no existen columnas PositionX ni PositionY en WorkflowNode.
    Por lo tanto, no es posible asignarlas desde este seed sin modificar el modelo o la base.
*/

SET NOCOUNT ON;
SET XACT_ABORT ON;

IF DB_ID(N'DynamicWorkflow') IS NULL
BEGIN
    PRINT N'Base DynamicWorkflow no encontrada. No se realizaron cambios.';
    RETURN;
END;
GO

USE [DynamicWorkflow];
GO

DECLARE @MissingTables TABLE
(
    TableName sysname NOT NULL
);

INSERT INTO @MissingTables (TableName)
SELECT v.TableName
FROM (VALUES
    (N'dbo.Workflow'),
    (N'dbo.WorkflowStage'),
    (N'dbo.WorkflowNode'),
    (N'dbo.WorkflowTransition'),
    (N'dbo.WorkflowTransitionAction'),
    (N'dbo.WorkflowNodeRole'),
    (N'dbo.WorkflowParticipant')
) v(TableName)
WHERE OBJECT_ID(v.TableName, N'U') IS NULL;

IF EXISTS (SELECT 1 FROM @MissingTables)
BEGIN
    PRINT N'No se ejecuta el seed porque faltan tablas requeridas del modelo DynamicWorkflow.';
    SELECT TableName AS MissingTable
    FROM @MissingTables;
    RETURN;
END;

BEGIN TRY
    BEGIN TRANSACTION;

    DECLARE @CreatedWorkflows int = 0;
    DECLARE @CreatedStages int = 0;
    DECLARE @CreatedNodes int = 0;
    DECLARE @CreatedTransitions int = 0;
    DECLARE @CreatedTransitionActions int = 0;
    DECLARE @CreatedNodeRoles int = 0;
    DECLARE @CreatedParticipants int = 0;

    /*
        No se realizan INSERT porque WorkflowAnalysis.md y WorkflowMapping.md
        documentan ausencia total de manuales funcionales utilizables.
    */

    COMMIT TRANSACTION;

    PRINT N'Seed ejecutado sin inserciones, conforme a la ausencia de datos funcionales mapeables.';

    SELECT
        @CreatedWorkflows AS CreatedWorkflows,
        @CreatedStages AS CreatedWorkflowStages,
        @CreatedNodes AS CreatedWorkflowNodes,
        @CreatedTransitions AS CreatedWorkflowTransitions,
        @CreatedTransitionActions AS CreatedWorkflowTransitionActions,
        @CreatedNodeRoles AS CreatedWorkflowNodeRoles,
        @CreatedParticipants AS CreatedWorkflowParticipants;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0
        ROLLBACK TRANSACTION;

    THROW;
END CATCH;
GO
