namespace DynamicWorkflow.Infrastructure;

using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Infrastructure.Repositories;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddScoped<IWorkflowRepository, WorkflowRepository>();
        services.AddScoped<IWorkflowButtonConfigRepository, WorkflowButtonConfigRepository>();
        services.AddScoped<IWorkflowEntityRepository, WorkflowEntityRepository>();
        services.AddScoped<IWorkflowHistoryRepository, WorkflowHistoryRepository>();
        services.AddScoped<IWorkflowModuleRepository, WorkflowModuleRepository>();
        services.AddScoped<IWorkflowNodeRepository, WorkflowNodeRepository>();
        services.AddScoped<IWorkflowNodeRoleRepository, WorkflowNodeRoleRepository>();
        services.AddScoped<IWorkflowParticipantRepository, WorkflowParticipantRepository>();
        services.AddScoped<IWorkflowStageRepository, WorkflowStageRepository>();
        services.AddScoped<IWorkflowTransitionRepository, WorkflowTransitionRepository>();
        services.AddScoped<IWorkflowTransitionActionRepository, WorkflowTransitionActionRepository>();
        return services;
    }
}
