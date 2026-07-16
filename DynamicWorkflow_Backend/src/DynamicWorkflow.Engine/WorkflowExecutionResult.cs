namespace DynamicWorkflow.Engine;

public class WorkflowExecutionResult
{
    public bool IsSuccess { get; set; }
    public string? Message { get; set; }
    public string? CurrentStage { get; set; }
    public List<string> Errors { get; set; } = new();
}
