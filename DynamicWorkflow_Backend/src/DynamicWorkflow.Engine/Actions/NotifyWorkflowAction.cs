namespace DynamicWorkflow.Engine.Actions;

using DynamicWorkflow.Domain.Entities;

public class NotifyWorkflowAction : IWorkflowAction
{
    public int ActionTypeId => 3;

    public Task ExecuteAsync(
        WorkflowExecutionContext context,
        WorkflowTransitionAction action,
        CancellationToken cancellationToken = default)
    {
        context.Data["LastAction"] = nameof(NotifyWorkflowAction);
        context.Data["LastActionTypeId"] = ActionTypeId;
        context.Data["LastActionParameters"] = action.ParametersJson;

        return Task.CompletedTask;
    }
}
