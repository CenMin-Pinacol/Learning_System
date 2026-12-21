param(
  [Parameter(Mandatory = $true)][string]$WorkspaceRoot,
  [ValidateSet('agents', 'claude', 'dsh')][string]$Platform = 'agents',
  [ValidateSet('junction', 'copy')][string]$Mode = 'junction',
  [string]$SkillsRoot = '',
  [switch]$Force
)

$ErrorActionPreference = 'Stop'

$skillName = 'learning-system'
$skillRepo = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
if (-not (Test-Path -LiteralPath (Join-Path $skillRepo 'SKILL.md'))) {
  throw "SKILL.md not found in $skillRepo"
}
if (-not (Test-Path -LiteralPath $WorkspaceRoot)) {
  throw "Workspace root not found: $WorkspaceRoot"
}
$workspace = (Resolve-Path -LiteralPath $WorkspaceRoot).Path

$relRoots = @{
  agents = '.agents\skills'
  claude = '.claude\skills'
  dsh    = '.dsh\skills'
}

if ($SkillsRoot) {
  $skillsRoot = $SkillsRoot
  if (-not [System.IO.Path]::IsPathRooted($skillsRoot)) {
    $skillsRoot = Join-Path $workspace $skillsRoot
  }
} else {
  $skillsRoot = Join-Path $workspace $relRoots[$Platform]
}

if (-not (Test-Path -LiteralPath $skillsRoot)) {
  New-Item -ItemType Directory -Path $skillsRoot -Force | Out-Null
}
$target = Join-Path $skillsRoot $skillName

if (Test-Path -LiteralPath $target) {
  if (-not $Force) {
    throw "Target already exists: $target (use -Force to replace)"
  }
  $item = Get-Item -LiteralPath $target -Force
  if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {
    [System.IO.Directory]::Delete($item.FullName)
  } else {
    Remove-Item -LiteralPath $target -Recurse -Force
  }
}

if ($Mode -eq 'junction') {
  New-Item -ItemType Junction -Path $target -Target $skillRepo | Out-Null
} else {
  New-Item -ItemType Directory -Path $target -Force | Out-Null
  Get-ChildItem -LiteralPath $skillRepo -Force |
    Where-Object { $_.Name -ne '.git' } |
    ForEach-Object { Copy-Item -LiteralPath $_.FullName -Destination $target -Recurse -Force }
}

Write-Output "Installed $skillName -> $target ($Mode)"
