namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowHistoryRepository : IWorkflowHistoryRepository
{
    private readonly string _connectionString;

    public WorkflowHistoryRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowHistory?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowHistory] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowHistory>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowHistory>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowHistory];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowHistory>(sql);
    }

    public async Task<int> CreateAsync(WorkflowHistory entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowHistory] ([EntityId], [WorkflowId], [WorkflowStageId], [WorkflowNodeId], [StartedAt], [FinishedAt], [StepStatus], [AssignedTo], [Notes], [CreatedBy], [CreatedAt], [ModifiedBy], [ModifiedAt], [StepReasonId])
VALUES (@EntityId, @WorkflowId, @WorkflowStageId, @WorkflowNodeId, @StartedAt, @FinishedAt, @StepStatus, @AssignedTo, @Notes, @CreatedBy, @CreatedAt, @ModifiedBy, @ModifiedAt, @StepReasonId);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowHistory entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowHistory]
SET [EntityId] = @EntityId,
        [WorkflowId] = @WorkflowId,
        [WorkflowStageId] = @WorkflowStageId,
        [WorkflowNodeId] = @WorkflowNodeId,
        [StartedAt] = @StartedAt,
        [FinishedAt] = @FinishedAt,
        [StepStatus] = @StepStatus,
        [AssignedTo] = @AssignedTo,
        [Notes] = @Notes,
        [CreatedBy] = @CreatedBy,
        [CreatedAt] = @CreatedAt,
        [ModifiedBy] = @ModifiedBy,
        [ModifiedAt] = @ModifiedAt,
        [StepReasonId] = @StepReasonId
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowHistory] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

