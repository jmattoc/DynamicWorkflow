namespace DynamicWorkflow.Engine;

public interface IWorkflowEngine
{
    Task<WorkflowExecutionResult> ExecuteAsync(
        WorkflowExecutionContext context,
        CancellationToken cancellationToken = default);
}
