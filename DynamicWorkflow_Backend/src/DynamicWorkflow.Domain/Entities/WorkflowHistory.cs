namespace DynamicWorkflow.Domain.Entities;

public class WorkflowHistory
{
    public int Id { get; set; }
    public int EntityId { get; set; }
    public int WorkflowId { get; set; }
    public int WorkflowStageId { get; set; }
    public int? WorkflowNodeId { get; set; }
    public DateTime StartedAt { get; set; }
    public DateTime? FinishedAt { get; set; }
    public string StepStatus { get; set; }
    public int AssignedTo { get; set; }
    public string Notes { get; set; }
    public int CreatedBy { get; set; }
    public DateTime CreatedAt { get; set; }
    public int? ModifiedBy { get; set; }
    public DateTime? ModifiedAt { get; set; }
    public int? StepReasonId { get; set; }
}

