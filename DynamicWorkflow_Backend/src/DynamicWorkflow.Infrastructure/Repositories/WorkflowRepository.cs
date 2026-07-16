namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowRepository : IWorkflowRepository
{
    private readonly string _connectionString;

    public WorkflowRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<Workflow?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[Workflow] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<Workflow>(sql, new { Id = id });
    }

    public async Task<IEnumerable<Workflow>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[Workflow];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<Workflow>(sql);
    }

    public async Task<int> CreateAsync(Workflow entity)
    {
        const string sql = @"
INSERT INTO [dbo].[Workflow] ([ModuleId], [Name], [Description], [IsActive], [CreatedBy], [CreatedAt], [ModifiedBy], [ModifiedAt])
VALUES (@ModuleId, @Name, @Description, @IsActive, @CreatedBy, @CreatedAt, @ModifiedBy, @ModifiedAt);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(Workflow entity)
    {
        const string sql = @"
UPDATE [dbo].[Workflow]
SET [ModuleId] = @ModuleId,
        [Name] = @Name,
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
        const string sql = "DELETE FROM [dbo].[Workflow] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

