namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface IWorkflowParticipantRepository
{
    Task<WorkflowParticipant?> GetByIdAsync(int id);
    Task<IEnumerable<WorkflowParticipant>> GetAllAsync();
    Task<int> CreateAsync(WorkflowParticipant entity);
    Task<bool> UpdateAsync(WorkflowParticipant entity);
    Task<bool> DeleteAsync(int id);
}

