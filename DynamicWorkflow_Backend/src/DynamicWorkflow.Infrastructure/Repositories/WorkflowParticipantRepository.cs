namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowParticipantRepository : IWorkflowParticipantRepository
{
    private readonly string _connectionString;

    public WorkflowParticipantRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowParticipant?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowParticipant] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowParticipant>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowParticipant>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowParticipant];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowParticipant>(sql);
    }

    public async Task<int> CreateAsync(WorkflowParticipant entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowParticipant] ([WorkflowNodeId], [ParticipantTypeId], [IsRequired], [SortOrder])
VALUES (@WorkflowNodeId, @ParticipantTypeId, @IsRequired, @SortOrder);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowParticipant entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowParticipant]
SET [WorkflowNodeId] = @WorkflowNodeId,
        [ParticipantTypeId] = @ParticipantTypeId,
        [IsRequired] = @IsRequired,
        [SortOrder] = @SortOrder
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowParticipant] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

