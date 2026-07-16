namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowModuleRepository : IWorkflowModuleRepository
{
    private readonly string _connectionString;

    public WorkflowModuleRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowModule?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowModule] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowModule>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowModule>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowModule];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowModule>(sql);
    }

    public async Task<int> CreateAsync(WorkflowModule entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowModule] ([Name], [Description], [IsActive], [CreatedBy], [CreatedAt], [ModifiedBy], [ModifiedAt])
VALUES (@Name, @Description, @IsActive, @CreatedBy, @CreatedAt, @ModifiedBy, @ModifiedAt);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowModule entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowModule]
SET [Name] = @Name,
        [Description] = @Description,
        [IsActive] = @IsActive,
        [CreatedBy] = @CreatedBy,
        [CreatedAt] = @CreatedAt,
        [ModifiedBy] = @ModifiedBy,
        [ModifiedAt] = @ModifiedAt
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowModule] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

