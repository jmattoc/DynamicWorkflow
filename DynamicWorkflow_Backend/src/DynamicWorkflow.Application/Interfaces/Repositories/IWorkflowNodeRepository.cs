namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowNodeRepository
{
    Task<WorkflowNode?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowNode>> GetAllAsync();
    Task<int> CreateAsync(WorkflowNode entity);
    Task<bool> UpdateAsync(WorkflowNode entity);
    Task<bool> DeleteAsync(int id);
}

