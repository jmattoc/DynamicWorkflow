namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowTransitionActionRepository
{
    Task<WorkflowTransitionAction?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowTransitionAction>> GetAllAsync();
    Task<int> CreateAsync(WorkflowTransitionAction entity);
    Task<bool> UpdateAsync(WorkflowTransitionAction entity);
    Task<bool> DeleteAsync(int id);
}

