namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowButtonConfigRepository : IWorkflowButtonConfigRepository
{
    private readonly string _connectionString;

    public WorkflowButtonConfigRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowButtonConfig?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowButtonConfig] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowButtonConfig>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowButtonConfig>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowButtonConfig];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowButtonConfig>(sql);
    }

    public async Task<int> CreateAsync(WorkflowButtonConfig entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowButtonConfig] ([Code], [Label], [Description], [IsActive], [CreatedBy], [CreatedAt], [ModifiedBy], [ModifiedAt])
VALUES (@Code, @Label, @Description, @IsActive, @CreatedBy, @CreatedAt, @ModifiedBy, @ModifiedAt);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowButtonConfig entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowButtonConfig]
SET [Code] = @Code,
        [Label] = @Label,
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
        const string sql = "DELETE FROM [dbo].[WorkflowButtonConfig] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

