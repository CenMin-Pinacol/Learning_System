#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: $0 <workspace-root> [agents|claude|dsh] [symlink|copy] [-f]" >&2
  exit 1
fi

workspace="$1"
platform="${2:-agents}"
mode="${3:-symlink}"
force="${4:-}"

case "$platform" in
  agents) rel=".agents/skills" ;;
  claude) rel=".claude/skills" ;;
  dsh)    rel=".dsh/skills" ;;
  *) echo "Unknown platform: $platform (use agents|claude|dsh)" >&2; exit 1 ;;
esac

case "$mode" in
  symlink|copy) ;;
  *) echo "Unknown mode: $mode (use symlink|copy)" >&2; exit 1 ;;
esac

if [ ! -d "$workspace" ]; then
  echo "Workspace root not found: $workspace" >&2
  exit 1
fi

skill_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ ! -f "$skill_dir/SKILL.md" ]; then
  echo "SKILL.md not found in $skill_dir" >&2
  exit 1
fi

workspace_abs="$(cd "$workspace" && pwd)"
skills_root="$workspace_abs/$rel"
target="$skills_root/learning-system"
mkdir -p "$skills_root"

if [ -e "$target" ] || [ -L "$target" ]; then
  if [ "$force" != "-f" ]; then
    echo "Target already exists: $target (use -f to replace)" >&2
    exit 1
  fi
  if [ -L "$target" ]; then rm "$target"; else rm -rf "$target"; fi
fi

if [ "$mode" = "symlink" ]; then
  ln -s "$skill_dir" "$target"
else
  mkdir -p "$target"
  cp -R "$skill_dir/." "$target/"
  rm -rf "$target/.git"
fi

echo "Installed learning-system -> $target ($mode)"
