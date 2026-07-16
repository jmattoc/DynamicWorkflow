namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class WorkflowTransitionRepository : IWorkflowTransitionRepository
{
    private readonly string _connectionString;

    public WorkflowTransitionRepository(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<WorkflowTransition?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowTransition] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<WorkflowTransition>(sql, new { Id = id });
    }

    public async Task<IEnumerable<WorkflowTransition>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[WorkflowTransition];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<WorkflowTransition>(sql);
    }

    public async Task<int> CreateAsync(WorkflowTransition entity)
    {
        const string sql = @"
INSERT INTO [dbo].[WorkflowTransition] ([SourceNodeId], [TargetNodeId], [ConditionExpression], [IsActive], [ConfirmationMessage], [CompletionMessage], [PostTransitionAction], [ConditionJson], [HasCondition], [Priority], [RequiresConfirmation], [ButtonConfigId], [ButtonLabel], [ButtonTooltip], [StateSelectionMode], [RequiresComment], [DisplayOrder], [SelectionListId])
VALUES (@SourceNodeId, @TargetNodeId, @ConditionExpression, @IsActive, @ConfirmationMessage, @CompletionMessage, @PostTransitionAction, @ConditionJson, @HasCondition, @Priority, @RequiresConfirmation, @ButtonConfigId, @ButtonLabel, @ButtonTooltip, @StateSelectionMode, @RequiresComment, @DisplayOrder, @SelectionListId);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync(WorkflowTransition entity)
    {
        const string sql = @"
UPDATE [dbo].[WorkflowTransition]
SET [SourceNodeId] = @SourceNodeId,
        [TargetNodeId] = @TargetNodeId,
        [ConditionExpression] = @ConditionExpression,
        [IsActive] = @IsActive,
        [ConfirmationMessage] = @ConfirmationMessage,
        [CompletionMessage] = @CompletionMessage,
        [PostTransitionAction] = @PostTransitionAction,
        [ConditionJson] = @ConditionJson,
        [HasCondition] = @HasCondition,
        [Priority] = @Priority,
        [RequiresConfirmation] = @RequiresConfirmation,
        [ButtonConfigId] = @ButtonConfigId,
        [ButtonLabel] = @ButtonLabel,
        [ButtonTooltip] = @ButtonTooltip,
        [StateSelectionMode] = @StateSelectionMode,
        [RequiresComment] = @RequiresComment,
        [DisplayOrder] = @DisplayOrder,
        [SelectionListId] = @SelectionListId
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[WorkflowTransition] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}

