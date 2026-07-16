namespace DynamicWorkflow.Domain.Entities;

public class WorkflowParticipant
{
    public int Id { get; set; }
    public int WorkflowNodeId { get; set; }
    public int ParticipantTypeId { get; set; }
    public bool IsRequired { get; set; }
    public byte SortOrder { get; set; }
}

