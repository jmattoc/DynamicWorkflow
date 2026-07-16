namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowNodeRepository : IWorkflowNodeRepository
{
    private readonly string _connectionString;

    public WorkflowNodeRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowNode?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowNode] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowNode>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowNode>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowNode];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowNode>(sql);
    }

    public async Task<int> CreateAsync(WorkflowNode entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowNode] ([WorkflowStageId], [Name], [Description], [SortOrder], [SlaHours], [IsActive], [CreatedBy], [CreatedAt], [ModifiedBy], [ModifiedAt], [IsInitial], [IsFinal])
VALUES (@WorkflowStageId, @Name, @Description, @SortOrder, @SlaHours, @IsActive, @CreatedBy, @CreatedAt, @ModifiedBy, @ModifiedAt, @IsInitial, @IsFinal);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowNode entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowNode]
SET [WorkflowStageId] = @WorkflowStageId,
        [Name] = @Name,
        [Description] = @Description,
        [SortOrder] = @SortOrder,
        [SlaHours] = @SlaHours,
        [IsActive] = @IsActive,
        [CreatedBy] = @CreatedBy,
        [CreatedAt] = @CreatedAt,
        [ModifiedBy] = @ModifiedBy,
        [ModifiedAt] = @ModifiedAt,
        [IsInitial] = @IsInitial,
        [IsFinal] = @IsFinal
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowNode] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

