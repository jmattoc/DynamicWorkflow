namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowStageRepository : IWorkflowStageRepository
{
    private readonly string _connectionString;

    public WorkflowStageRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowStage?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowStage] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowStage>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowStage>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowStage];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowStage>(sql);
    }

    public async Task<int> CreateAsync(WorkflowStage entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowStage] ([WorkflowId], [Name], [Description], [SortOrder], [IsActive], [CreatedBy], [CreatedAt], [ModifiedBy], [ModifiedAt], [CalendarColor])
VALUES (@WorkflowId, @Name, @Description, @SortOrder, @IsActive, @CreatedBy, @CreatedAt, @ModifiedBy, @ModifiedAt, @CalendarColor);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowStage entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowStage]
SET [WorkflowId] = @WorkflowId,
        [Name] = @Name,
        [Description] = @Description,
        [SortOrder] = @SortOrder,
        [IsActive] = @IsActive,
        [CreatedBy] = @CreatedBy,
        [CreatedAt] = @CreatedAt,
        [ModifiedBy] = @ModifiedBy,
        [ModifiedAt] = @ModifiedAt,
        [CalendarColor] = @CalendarColor
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowStage] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

