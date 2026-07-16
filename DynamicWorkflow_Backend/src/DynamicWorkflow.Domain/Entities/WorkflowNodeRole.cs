namespace DynamicWorkflow.Domain.Entities;

public class WorkflowNodeRole
{
    public int Id { get; set; }
    public int WorkflowNodeId { get; set; }
    public int RoleId { get; set; }
}

