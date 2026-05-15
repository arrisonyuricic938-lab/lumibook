$ErrorActionPreference = "Stop"
$workspace = Split-Path -Parent $PSScriptRoot
$env:PATH = (Join-Path $PSScriptRoot "npm-bin") + ";" + $env:PATH
$env:NEXT_TELEMETRY_DISABLED = "1"
Set-Location $workspace
npm run dev -- --hostname 127.0.0.1 --port 3000
