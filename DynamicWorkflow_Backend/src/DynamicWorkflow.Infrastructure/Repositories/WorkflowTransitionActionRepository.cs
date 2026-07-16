namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowTransitionActionRepository : IWorkflowTransitionActionRepository
{
    private readonly string _connectionString;

    public WorkflowTransitionActionRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowTransitionAction?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowTransitionAction] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowTransitionAction>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowTransitionAction>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowTransitionAction];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowTransitionAction>(sql);
    }

    public async Task<int> CreateAsync(WorkflowTransitionAction entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowTransitionAction] ([WorkflowTransitionId], [ActionTypeId], [ParametersJson], [ExecutionOrder], [IsActive], [CreatedBy], [CreatedAt])
VALUES (@WorkflowTransitionId, @ActionTypeId, @ParametersJson, @ExecutionOrder, @IsActive, @CreatedBy, @CreatedAt);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowTransitionAction entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowTransitionAction]
SET [WorkflowTransitionId] = @WorkflowTransitionId,
        [ActionTypeId] = @ActionTypeId,
        [ParametersJson] = @ParametersJson,
        [ExecutionOrder] = @ExecutionOrder,
        [IsActive] = @IsActive,
        [CreatedBy] = @CreatedBy,
        [CreatedAt] = @CreatedAt
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowTransitionAction] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

