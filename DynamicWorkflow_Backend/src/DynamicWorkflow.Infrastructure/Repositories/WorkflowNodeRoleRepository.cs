namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowNodeRoleRepository : IWorkflowNodeRoleRepository
{
    private readonly string _connectionString;

    public WorkflowNodeRoleRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowNodeRole?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowNodeRole] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowNodeRole>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowNodeRole>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowNodeRole];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowNodeRole>(sql);
    }

    public async Task<int> CreateAsync(WorkflowNodeRole entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowNodeRole] ([WorkflowNodeId], [RoleId])
VALUES (@WorkflowNodeId, @RoleId);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowNodeRole entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowNodeRole]
SET [WorkflowNodeId] = @WorkflowNodeId,
        [RoleId] = @RoleId
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowNodeRole] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

