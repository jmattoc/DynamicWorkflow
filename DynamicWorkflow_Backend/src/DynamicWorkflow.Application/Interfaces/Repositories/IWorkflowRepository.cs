namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowRepository
{
    Task<Workflow?> GetByIdAsync(int id);
    Task<IEnumerable<Workflow>> GetAllAsync();
    Task<int> CreateAsync(Workflow entity);
    Task<bool> UpdateAsync(Workflow entity);
    Task<bool> DeleteAsync(int id);
}

