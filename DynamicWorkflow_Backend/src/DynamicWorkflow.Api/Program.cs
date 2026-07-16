using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Infrastructure;
using DynamicWorkflow.Engine;
using System.Text.Json;

var builder = WebApplication.CreateBuilder(args);
const string FrontendCorsPolicy = "FrontendDevelopment";

// Add services to the container.

builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddEngine();
builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendCorsPolicy, policy =>
    {
        policy
            .SetIsOriginAllowed(origin =>
            {
                if (!Uri.TryCreate(origin, UriKind.Absolute, out var uri))
                {
                    return false;
                }

                return uri.Host is "localhost" or "127.0.0.1";
            })
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});
builder.Services.AddAuthorization();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors(FrontendCorsPolicy);

app.UseAuthorization();

app.MapGet("/workflows", async (IWorkflowRepository repository) =>
{
    var workflows = await repository.GetAllAsync();
    return Results.Ok(workflows);
})
.WithName("GetWorkflows")
.WithTags("Workflows");

app.MapGet("/workflows/{id:int}", async (int id, IWorkflowRepository repository) =>
{
    var workflow = await repository.GetByIdAsync(id);
    return workflow is null ? Results.NotFound() : Results.Ok(workflow);
})
.WithName("GetWorkflowById")
.WithTags("Workflows");

app.MapGet("/workflows/{id:int}/designer-draft", async (int id, IWebHostEnvironment environment) =>
{
    var filePath = GetDesignerDraftFilePath(environment.ContentRootPath, id);

    if (!File.Exists(filePath))
    {
        return Results.NotFound();
    }

    var json = await File.ReadAllTextAsync(filePath);
    var payload = JsonSerializer.Deserialize<WorkflowDesignerDraftEnvelope>(json);

    return payload is null ? Results.NotFound() : Results.Ok(payload);
})
.WithName("GetWorkflowDesignerDraft")
.WithTags("Workflows");

app.MapPut("/workflows/{id:int}/designer-draft", async (int id, WorkflowDesignerDraftRequest request, IWebHostEnvironment environment) =>
{
    var draftDirectory = Path.Combine(environment.ContentRootPath, "App_Data", "designer-drafts");
    Directory.CreateDirectory(draftDirectory);

    var envelope = new WorkflowDesignerDraftEnvelope
    {
        WorkflowId = id,
        Snapshot = request.Snapshot,
        PersistedAt = DateTime.UtcNow,
        Mode = "api"
    };

    var filePath = GetDesignerDraftFilePath(environment.ContentRootPath, id);
    var json = JsonSerializer.Serialize(envelope, new JsonSerializerOptions
    {
        WriteIndented = true
    });

    await File.WriteAllTextAsync(filePath, json);

    return Results.Ok(new
    {
        workflowId = id,
        persistedAt = envelope.PersistedAt,
        mode = envelope.Mode
    });
})
.WithName("SaveWorkflowDesignerDraft")
.WithTags("Workflows");

app.MapGet("/instances", async (IWorkflowEntityRepository repository) =>
{
    var instances = await repository.GetAllAsync();
    return Results.Ok(instances);
})
.WithName("GetInstances")
.WithTags("Instances");

app.MapPost("/run", async (
    RunWorkflowRequest request,
    IWorkflowTransitionActionRepository actionRepository,
    IWorkflowEngine workflowEngine,
    CancellationToken cancellationToken) =>
{
    var allActions = await actionRepository.GetAllAsync();
    var selectedActions = allActions.Where(a => a.IsActive);

    if (request.WorkflowTransitionId.HasValue)
    {
        selectedActions = selectedActions.Where(a => a.WorkflowTransitionId == request.WorkflowTransitionId.Value);
    }

    if (request.ActionIds is { Count: > 0 })
    {
        selectedActions = selectedActions.Where(a => request.ActionIds.Contains(a.Id));
    }

    var context = new WorkflowExecutionContext
    {
        WorkflowId = request.WorkflowId,
        EntityType = request.EntityType,
        EntityKey = request.EntityKey,
        InitiatedBy = request.InitiatedBy,
        TransitionActions = selectedActions.OrderBy(a => a.ExecutionOrder).ToList()
    };

    var result = await workflowEngine.ExecuteAsync(context, cancellationToken);
    return Results.Ok(result);
})
.WithName("RunWorkflow")
.WithTags("Execution");

app.MapGet("/history", async (IWorkflowHistoryRepository repository) =>
{
    var history = await repository.GetAllAsync();
    return Results.Ok(history);
})
.WithName("GetHistory")
.WithTags("History");

app.MapGet("/actions", async (IWorkflowTransitionActionRepository repository) =>
{
    var actions = await repository.GetAllAsync();
    return Results.Ok(actions);
})
.WithName("GetActions")
.WithTags("Actions");

app.Run();

static string GetDesignerDraftFilePath(string contentRootPath, int workflowId)
{
    return Path.Combine(contentRootPath, "App_Data", "designer-drafts", $"workflow-{workflowId}.json");
}

public sealed class RunWorkflowRequest
{
    public int WorkflowId { get; set; }
    public int InitiatedBy { get; set; }
    public int? WorkflowTransitionId { get; set; }
    public string? EntityType { get; set; }
    public string? EntityKey { get; set; }
    public List<int>? ActionIds { get; set; }
}

public sealed class WorkflowDesignerDraftRequest
{
    public JsonElement Snapshot { get; set; }
}

public sealed class WorkflowDesignerDraftEnvelope
{
    public int WorkflowId { get; set; }
    public JsonElement Snapshot { get; set; }
    public DateTime PersistedAt { get; set; }
    public string Mode { get; set; } = string.Empty;
}
