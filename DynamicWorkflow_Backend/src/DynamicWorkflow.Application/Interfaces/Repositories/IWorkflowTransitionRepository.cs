namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowTransitionRepository
{
    Task<WorkflowTransition?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowTransition>> GetAllAsync();
    Task<int> CreateAsync(WorkflowTransition entity);
    Task<bool> UpdateAsync(WorkflowTransition entity);
    Task<bool> DeleteAsync(int id);
}

