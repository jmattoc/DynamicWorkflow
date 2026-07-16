namespace DynamicWorkflow.Engine.Actions;

using DynamicWorkflow.Domain.Entities;

public class AssignParticipantWorkflowAction : IWorkflowAction
{
    public int ActionTypeId => 2;

    public Task ExecuteAsync(
        WorkflowExecutionContext context,
        WorkflowTransitionAction action,
        CancellationToken cancellationToken = default)
    {
        context.Data["LastAction"] = nameof(AssignParticipantWorkflowAction);
        context.Data["LastActionTypeId"] = ActionTypeId;
        context.Data["LastActionParameters"] = action.ParametersJson;

        return Task.CompletedTask;
    }
}
