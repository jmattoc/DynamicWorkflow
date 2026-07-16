namespace DynamicWorkflow.Domain.Entities;

public class WorkflowEntity
{
    public int Id { get; set; }
    public string EntityType { get; set; }
    public string EntityKey { get; set; }
    public string DisplayName { get; set; }
    public string PayloadJson { get; set; }
    public bool IsActive { get; set; }
    public int CreatedBy { get; set; }
    public DateTime CreatedAt { get; set; }
    public int? ModifiedBy { get; set; }
    public DateTime? ModifiedAt { get; set; }
}

