namespace DynamicWorkflow.Engine;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowAction
{
    int ActionTypeId { get; }

    Task ExecuteAsync(
        WorkflowExecutionContext context,
        WorkflowTransitionAction action,
        CancellationToken cancellationToken = default);
}
