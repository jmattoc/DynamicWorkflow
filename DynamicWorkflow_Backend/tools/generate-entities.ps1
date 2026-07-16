param(
    [Parameter(Mandatory=$true)]
    [string]$MetadataPath,

    [Parameter(Mandatory=$true)]
    [string]$TargetDir
)

$ErrorActionPreference = "Stop"

$keywords = @(
    "abstract","as","base","bool","break","byte","case","catch","char","checked","class","const","continue",
    "decimal","default","delegate","do","double","else","enum","event","explicit","extern","false","finally",
    "fixed","float","for","foreach","goto","if","implicit","in","int","interface","internal","is","lock",
    "long","namespace","new","null","object","operator","out","override","params","private","protected","public",
    "readonly","ref","return","sbyte","sealed","short","sizeof","stackalloc","static","string","struct","switch",
    "this","throw","true","try","typeof","uint","ulong","unchecked","unsafe","ushort","using","virtual","void",
    "volatile","while"
)

function Convert-ToPascalCase([string]$text) {
    if ([string]::IsNullOrWhiteSpace($text)) { return "Unknown" }
    $parts = ($text -replace "[^a-zA-Z0-9]+", " ").Trim().Split(" ", [System.StringSplitOptions]::RemoveEmptyEntries)
    if ($parts.Count -eq 0) { return "Unknown" }

    $result = ($parts | ForEach-Object {
        if ($_.Length -eq 1) { $_.ToUpperInvariant() }
        else { $_.Substring(0,1).ToUpperInvariant() + $_.Substring(1) }
    }) -join ""

    if ($result -match "^[0-9]") { $result = "_" + $result }
    return $result
}

function Normalize-PropertyName([string]$name) {
    $n = Convert-ToPascalCase $name
    if ($keywords -contains $n.ToLowerInvariant()) { return "_" + $n }
    return $n
}

function Get-CSharpType([string]$sqlType, [bool]$nullable) {
    $normalized = if ([string]::IsNullOrWhiteSpace($sqlType) -or $sqlType -eq "NULL") { "nvarchar" } else { $sqlType.ToLowerInvariant() }

    $baseType = switch ($normalized) {
        "bigint" { "long" }
        "binary" { "byte[]" }
        "bit" { "bool" }
        "char" { "string" }
        "date" { "DateTime" }
        "datetime" { "DateTime" }
        "datetime2" { "DateTime" }
        "datetimeoffset" { "DateTimeOffset" }
        "decimal" { "decimal" }
        "float" { "double" }
        "image" { "byte[]" }
        "int" { "int" }
        "money" { "decimal" }
        "nchar" { "string" }
        "ntext" { "string" }
        "numeric" { "decimal" }
        "nvarchar" { "string" }
        "real" { "float" }
        "rowversion" { "byte[]" }
        "smalldatetime" { "DateTime" }
        "smallint" { "short" }
        "smallmoney" { "decimal" }
        "text" { "string" }
        "time" { "TimeSpan" }
        "timestamp" { "byte[]" }
        "tinyint" { "byte" }
        "uniqueidentifier" { "Guid" }
        "varbinary" { "byte[]" }
        "varchar" { "string" }
        "xml" { "string" }
        "sql_variant" { "object" }
        Default { "string" }
    }

    $isReference = $baseType -in @("string", "byte[]", "object")
    if ($nullable -and -not $isReference) {
        return "${baseType}?"
    }

    return $baseType
}

$data = Get-Content -Raw -Path $MetadataPath | ConvertFrom-Json
$rows = $data.rows

$tableMap = @{}
foreach ($row in $rows) {
    $schema = if ($row[0].isNull) { "dbo" } else { $row[0].displayValue }
    if ($row[1].isNull -or $row[2].isNull) { continue }

    $table = $row[1].displayValue
    $column = $row[2].displayValue
    $ordinal = if ($row[3].isNull) { 0 } else { [int]$row[3].displayValue }
    $isNullable = (-not $row[4].isNull) -and ($row[4].displayValue -eq "YES")
    $sqlType = if ($row[5].isNull) { "nvarchar" } else { $row[5].displayValue }

    $key = "$schema.$table"
    if (-not $tableMap.ContainsKey($key)) {
        $tableMap[$key] = New-Object System.Collections.ArrayList
    }

    [void]$tableMap[$key].Add([pscustomobject]@{
        Column = $column
        Property = Normalize-PropertyName $column
        Ordinal = $ordinal
        Nullable = $isNullable
        SqlType = $sqlType
    })
}

New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
Get-ChildItem -Path $TargetDir -Filter "*.cs" | Remove-Item -Force

foreach ($key in $tableMap.Keys) {
    $parts = $key.Split('.')
    $schema = $parts[0]
    $tableName = $parts[1]
    $className = Normalize-PropertyName $tableName
    $columns = $tableMap[$key] | Sort-Object Ordinal

    $sb = New-Object System.Text.StringBuilder
    [void]$sb.AppendLine("namespace DynamicWorkflow.Domain.Entities;")
    [void]$sb.AppendLine()
    [void]$sb.AppendLine("public class $className")
    [void]$sb.AppendLine("{")

    foreach ($col in $columns) {
        $typeName = Get-CSharpType -sqlType $col.SqlType -nullable $col.Nullable
        [void]$sb.AppendLine("    public $typeName $($col.Property) { get; set; }")
    }

    [void]$sb.AppendLine("}")

    $fileName = if ($schema -eq "dbo") { "$className.cs" } else { "$schema.$className.cs" }
    Set-Content -Path (Join-Path $TargetDir $fileName) -Value $sb.ToString() -Encoding UTF8
}

Write-Output ("Generated {0} entity files in {1}" -f $tableMap.Keys.Count, $TargetDir)
