namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowStageRepository
{
    Task<WorkflowStage?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowStage>> GetAllAsync();
    Task<int> CreateAsync(WorkflowStage entity);
    Task<bool> UpdateAsync(WorkflowStage entity);
    Task<bool> DeleteAsync(int id);
}

