namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowEntityRepository
{
    Task<WorkflowEntity?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowEntity>> GetAllAsync();
    Task<int> CreateAsync(WorkflowEntity entity);
    Task<bool> UpdateAsync(WorkflowEntity entity);
    Task<bool> DeleteAsync(int id);
}

