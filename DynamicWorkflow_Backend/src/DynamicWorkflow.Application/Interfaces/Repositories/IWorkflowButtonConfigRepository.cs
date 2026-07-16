namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowButtonConfigRepository
{
    Task<WorkflowButtonConfig?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowButtonConfig>> GetAllAsync();
    Task<int> CreateAsync(WorkflowButtonConfig entity);
    Task<bool> UpdateAsync(WorkflowButtonConfig entity);
    Task<bool> DeleteAsync(int id);
}

