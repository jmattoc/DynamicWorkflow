namespace DynamicWorkflow.Engine;

public class WorkflowEngine : IWorkflowEngine
{
    private readonly WorkflowActionFactory _workflowActionFactory;

    public WorkflowEngine(WorkflowActionFactory workflowActionFactory)
    {
        _workflowActionFactory = workflowActionFactory;
    }

    public async Task<WorkflowExecutionResult> ExecuteAsync(
        WorkflowExecutionContext context,
        CancellationToken cancellationToken = default)
    {
        if (context is null)
        {
            throw new ArgumentNullException(nameof(context));
        }

        foreach (var transitionAction in context.TransitionActions.OrderBy(a => a.ExecutionOrder))
        {
            var actionExecutor = _workflowActionFactory.Create(transitionAction.ActionTypeId);
            await actionExecutor.ExecuteAsync(context, transitionAction, cancellationToken);
        }

        var result = new WorkflowExecutionResult
        {
            IsSuccess = true,
            Message = "Workflow actions executed successfully."
        };

        return result;
    }
}
