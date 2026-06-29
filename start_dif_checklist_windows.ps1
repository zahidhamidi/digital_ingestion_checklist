$ErrorActionPreference = "Stop"

$rootDir = Split-Path -Parent $MyInvocation.MyCommand.Path

function Test-CommandExists {
    param([string]$Name)
    return [bool](Get-Command $Name -ErrorAction SilentlyContinue)
}

if (-not (Test-CommandExists "npm")) {
    Write-Host "npm is required but was not found in PATH."
    exit 1
}

Write-Host "Starting DIF Digital Ingestion Checklist..."

if (-not (Test-Path (Join-Path $rootDir "node_modules"))) {
    Write-Host "Installing dependencies..."
    npm --prefix $rootDir install
}

$devProcess = $null

try {
    $devProcess = Start-Process -FilePath "npm" -ArgumentList @("--prefix", $rootDir, "run", "dev") -WorkingDirectory $rootDir -PassThru

    Write-Host "Client: http://localhost:5173"
    Write-Host "API: http://localhost:3001"
    Write-Host "Press Ctrl+C to stop."

    while (-not $devProcess.HasExited) {
        Wait-Process -Id $devProcess.Id -Timeout 1 -ErrorAction SilentlyContinue | Out-Null
    }
}
finally {
    Write-Host "Stopping app..."
    if ($null -ne $devProcess -and -not $devProcess.HasExited) {
        try {
            Stop-Process -Id $devProcess.Id -Force -ErrorAction SilentlyContinue
        }
        catch {
        }
    }
}
