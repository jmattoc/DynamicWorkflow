namespace DynamicWorkflow.Engine;

using DynamicWorkflow.Domain.Entities;

public class WorkflowExecutionContext
{
    public int WorkflowId { get; set; }
    public string? EntityType { get; set; }
    public string? EntityKey { get; set; }
    public int InitiatedBy { get; set; }
    public DateTime ExecutedAtUtc { get; set; } = DateTime.UtcNow;
    public List<WorkflowTransitionAction> TransitionActions { get; set; } = new();
    public Dictionary<string, object?> Data { get; set; } = new();
}
