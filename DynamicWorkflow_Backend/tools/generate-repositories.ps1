param(
    [Parameter(Mandatory = $true)]
    [string]$EntityDir,

    [Parameter(Mandatory = $true)]
    [string]$InterfaceDir,

    [Parameter(Mandatory = $true)]
    [string]$RepositoryDir,

    [Parameter(Mandatory = $true)]
    [string]$DiFilePath
)

$ErrorActionPreference = "Stop"

New-Item -ItemType Directory -Path $InterfaceDir -Force | Out-Null
New-Item -ItemType Directory -Path $RepositoryDir -Force | Out-Null

Get-ChildItem -Path $InterfaceDir -Filter "*.cs" -ErrorAction SilentlyContinue | Remove-Item -Force
Get-ChildItem -Path $RepositoryDir -Filter "*.cs" -ErrorAction SilentlyContinue | Remove-Item -Force

$entities = Get-ChildItem -Path $EntityDir -Filter "*.cs" | Sort-Object Name
$registrations = New-Object System.Collections.Generic.List[string]

foreach ($file in $entities) {
    $content = Get-Content -Raw -Path $file.FullName
    $classMatch = [regex]::Match($content, "public class\s+(\w+)")
    if (-not $classMatch.Success) { continue }

    $entityName = $classMatch.Groups[1].Value
    $interfaceName = "I${entityName}Repository"
    $repositoryName = "${entityName}Repository"

    $propMatches = [regex]::Matches($content, "public\s+([^\s]+)\s+(\w+)\s*\{\s*get;\s*set;\s*\}")
    $props = @()
    foreach ($m in $propMatches) {
        $props += [pscustomobject]@{
            Type = $m.Groups[1].Value
            Name = $m.Groups[2].Value
        }
    }

    $insertProps = $props | Where-Object { $_.Name -ne "Id" }
    $insertColumns = ($insertProps | ForEach-Object { "[{0}]" -f $_.Name }) -join ", "
    $insertParams = ($insertProps | ForEach-Object { "@{0}" -f $_.Name }) -join ", "
    $updateSet = ($insertProps | ForEach-Object { "[{0}] = @{0}" -f $_.Name }) -join ",`r`n        "

    $interfaceContent = @"
namespace DynamicWorkflow.Application.Interfaces.Repositories;

using DynamicWorkflow.Domain.Entities;

public interface $interfaceName
{
    Task<${entityName}?> GetByIdAsync(int id);
    Task<IEnumerable<$entityName>> GetAllAsync();
    Task<int> CreateAsync($entityName entity);
    Task<bool> UpdateAsync($entityName entity);
    Task<bool> DeleteAsync(int id);
}
"@

    Set-Content -Path (Join-Path $InterfaceDir "$interfaceName.cs") -Value $interfaceContent -Encoding UTF8

    $repositoryContent = @"
namespace DynamicWorkflow.Infrastructure.Repositories;

using System.Data;
using Dapper;
using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Domain.Entities;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Configuration;

public class $repositoryName : $interfaceName
{
    private readonly string _connectionString;

    public $repositoryName(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? throw new InvalidOperationException("Connection string 'DefaultConnection' is not configured.");
    }

    public async Task<${entityName}?> GetByIdAsync(int id)
    {
        const string sql = "SELECT * FROM [dbo].[$entityName] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        return await connection.QueryFirstOrDefaultAsync<$entityName>(sql, new { Id = id });
    }

    public async Task<IEnumerable<$entityName>> GetAllAsync()
    {
        const string sql = "SELECT * FROM [dbo].[$entityName];";

        using var connection = CreateConnection();
        return await connection.QueryAsync<$entityName>(sql);
    }

    public async Task<int> CreateAsync($entityName entity)
    {
        const string sql = @"
INSERT INTO [dbo].[$entityName] ($insertColumns)
VALUES ($insertParams);
SELECT CAST(SCOPE_IDENTITY() AS int);";

        using var connection = CreateConnection();
        return await connection.ExecuteScalarAsync<int>(sql, entity);
    }

    public async Task<bool> UpdateAsync($entityName entity)
    {
        const string sql = @"
UPDATE [dbo].[$entityName]
SET $updateSet
WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, entity);
        return affected > 0;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        const string sql = "DELETE FROM [dbo].[$entityName] WHERE [Id] = @Id;";

        using var connection = CreateConnection();
        var affected = await connection.ExecuteAsync(sql, new { Id = id });
        return affected > 0;
    }

    private IDbConnection CreateConnection() => new SqlConnection(_connectionString);
}
"@

    Set-Content -Path (Join-Path $RepositoryDir "$repositoryName.cs") -Value $repositoryContent -Encoding UTF8
    $registrations.Add("        services.AddScoped<$interfaceName, $repositoryName>();")
}

$diContent = @"
namespace DynamicWorkflow.Infrastructure;

using DynamicWorkflow.Application.Interfaces.Repositories;
using DynamicWorkflow.Infrastructure.Repositories;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
$($registrations -join "`r`n")
        return services;
    }
}
"@

Set-Content -Path $DiFilePath -Value $diContent -Encoding UTF8
Write-Output ("Generated {0} interfaces and repositories." -f $registrations.Count)
