namespace DynamicWorkflow.Domain.Entities;

public class WorkflowNode
{
    public int Id { get; set; }
    public int WorkflowStageId { get; set; }
    public string Name { get; set; }
    public string Description { get; set; }
    public int SortOrder { get; set; }
    public int? SlaHours { get; set; }
    public bool IsActive { get; set; }
    public int CreatedBy { get; set; }
    public DateTime CreatedAt { get; set; }
    public int? ModifiedBy { get; set; }
    public DateTime? ModifiedAt { get; set; }
    public bool IsInitial { get; set; }
    public bool IsFinal { get; set; }
}

