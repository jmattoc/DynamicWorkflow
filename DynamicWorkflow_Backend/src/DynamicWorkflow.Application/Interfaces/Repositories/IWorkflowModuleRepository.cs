namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowModuleRepository
{
    Task<WorkflowModule?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowModule>> GetAllAsync();
    Task<int> CreateAsync(WorkflowModule entity);
    Task<bool> UpdateAsync(WorkflowModule entity);
    Task<bool> DeleteAsync(int id);
}

