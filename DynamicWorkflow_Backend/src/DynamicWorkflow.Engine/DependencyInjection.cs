namespace DynamicWorkflow.Engine;

using DynamicWorkflow.Engine.Actions;
using Microsoft.Extensions.DependencyInjection;

public static class DependencyInjection
{
    public static IServiceCollection AddEngine(this IServiceCollection services)
    {
        services.AddScoped<IWorkflowAction, RecordHistoryWorkflowAction>();
        services.AddScoped<IWorkflowAction, AssignParticipantWorkflowAction>();
        services.AddScoped<IWorkflowAction, NotifyWorkflowAction>();

        services.AddScoped<WorkflowActionFactory>();
        services.AddScoped<IWorkflowEngine, WorkflowEngine>();

        return services;
    }
}
