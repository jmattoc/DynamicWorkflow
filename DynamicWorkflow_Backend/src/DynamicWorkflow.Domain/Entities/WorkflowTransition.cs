namespace DynamicWorkflow.Domain.Entities;

public class WorkflowTransition
{
    public int Id { get; set; }
    public int SourceNodeId { get; set; }
    public int TargetNodeId { get; set; }
    public string ConditionExpression { get; set; }
    public bool IsActive { get; set; }
    public string ConfirmationMessage { get; set; }
    public string CompletionMessage { get; set; }
    public string PostTransitionAction { get; set; }
    public string ConditionJson { get; set; }
    public bool HasCondition { get; set; }
    public int Priority { get; set; }
    public bool RequiresConfirmation { get; set; }
    public int? ButtonConfigId { get; set; }
    public string ButtonLabel { get; set; }
    public string ButtonTooltip { get; set; }
    public string StateSelectionMode { get; set; }
    public bool RequiresComment { get; set; }
    public int DisplayOrder { get; set; }
    public int? SelectionListId { get; set; }
}

