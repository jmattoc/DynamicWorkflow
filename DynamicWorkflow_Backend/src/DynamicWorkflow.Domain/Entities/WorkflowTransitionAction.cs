namespace DynamicWorkflow.Domain.Entities;

public class WorkflowTransitionAction
{
    public int Id { get; set; }
    public int WorkflowTransitionId { get; set; }
    public int ActionTypeId { get; set; }
    public string ParametersJson { get; set; }
    public byte ExecutionOrder { get; set; }
    public bool IsActive { get; set; }
    public int CreatedBy { get; set; }
    public DateTime CreatedAt { get; set; }
}

