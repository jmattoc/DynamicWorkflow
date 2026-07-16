namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowHistoryRepository
{
    Task<WorkflowHistory?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowHistory>> GetAllAsync();
    Task<int> CreateAsync(WorkflowHistory entity);
    Task<bool> UpdateAsync(WorkflowHistory entity);
    Task<bool> DeleteAsync(int id);
}

