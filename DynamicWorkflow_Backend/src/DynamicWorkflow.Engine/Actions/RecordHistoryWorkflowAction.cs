namespace DynamicWorkflow.Engine.Actions;

using DynamicWorkflow.Domain.Entities;

public class RecordHistoryWorkflowAction : IWorkflowAction
{
    public int ActionTypeId => 1;

    public Task ExecuteAsync(
        WorkflowExecutionContext context,
        WorkflowTransitionAction action,
        CancellationToken cancellationToken = default)
    {
        context.Data["LastAction"] = nameof(RecordHistoryWorkflowAction);
        context.Data["LastActionTypeId"] = ActionTypeId;
        context.Data["LastActionParameters"] = action.ParametersJson;

        return Task.CompletedTask;
    }
}
