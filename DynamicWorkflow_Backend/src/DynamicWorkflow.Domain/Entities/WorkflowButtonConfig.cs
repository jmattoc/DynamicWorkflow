namespace DynamicWorkflow.Domain.Entities;

public class WorkflowButtonConfig
{
    public int Id { get; set; }
    public string Code { get; set; }
    public string Label { get; set; }
    public string Description { get; set; }
    public bool IsActive { get; set; }
    public int CreatedBy { get; set; }
    public DateTime CreatedAt { get; set; }
    public int? ModifiedBy { get; set; }
    public DateTime? ModifiedAt { get; set; }
}

