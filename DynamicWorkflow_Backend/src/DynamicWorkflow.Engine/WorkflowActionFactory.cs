namespace DynamicWorkflow.Engine;

public class WorkflowActionFactory
{
    private readonly IReadOnlyDictionary<int, IWorkflowAction> _actions;

    public WorkflowActionFactory(IEnumerable<IWorkflowAction> actions)
    {
        _actions = actions.ToDictionary(a => a.ActionTypeId);
    }

    public IWorkflowAction Create(int actionTypeId)
    {
        if (_actions.TryGetValue(actionTypeId, out var action))
        {
            return action;
        }

        throw new KeyNotFoundException($"No workflow action registered for ActionTypeId '{actionTypeId}'.");
    }
}
