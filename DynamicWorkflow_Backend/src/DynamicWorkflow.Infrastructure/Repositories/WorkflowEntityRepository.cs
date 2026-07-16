namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowEntityRepository : IWorkflowEntityRepository
{
    private readonly string _connectionString;

    public WorkflowEntityRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowEntity?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowEntity] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowEntity>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowEntity>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowEntity];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowEntity>(sql);
    }

    public async Task<int> CreateAsync(WorkflowEntity entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowEntity] ([EntityType], [EntityKey], [DisplayName], [PayloadJson], [IsActive], [CreatedBy], [CreatedAt], [ModifiedBy], [ModifiedAt])
VALUES (@EntityType, @EntityKey, @DisplayName, @PayloadJson, @IsActive, @CreatedBy, @CreatedAt, @ModifiedBy, @ModifiedAt);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowEntity entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowEntity]
SET [EntityType] = @EntityType,
        [EntityKey] = @EntityKey,
        [DisplayName] = @DisplayName,
        [PayloadJson] = @PayloadJson,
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
        const string sql = "DELETE FROM [dbo].[WorkflowEntity] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

