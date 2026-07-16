namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowNodeRoleRepository
{
    Task<WorkflowNodeRole?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowNodeRole>> GetAllAsync();
    Task<int> CreateAsync(WorkflowNodeRole entity);
    Task<bool> UpdateAsync(WorkflowNodeRole entity);
    Task<bool> DeleteAsync(int id);
}

