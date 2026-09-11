#!/usr/bin/env bash
# VoltDark for opencode — installer
# Usage:
#   ./install.sh                 # install globally (~/.config/opencode/themes)
#   ./install.sh --project       # install project-local (.opencode/themes in CWD)
#   ./install.sh --use           # install globally + set theme in ~/.config/opencode/tui.json
set -euo pipefail

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/voltdark.json"
MODE="${1:-global}"

install_global() {
  mkdir -p ~/.config/opencode/themes
  cp "$SRC" ~/.config/opencode/themes/voltdark.json
  echo "✓ Installed to ~/.config/opencode/themes/voltdark.json"
}

install_project() {
  mkdir -p .opencode/themes
  cp "$SRC" .opencode/themes/voltdark.json
  echo "✓ Installed to .opencode/themes/voltdark.json"
}

if [ "$MODE" = "--project" ]; then
  install_project
elif [ "$MODE" = "--use" ]; then
  install_global
  if [ -f ~/.config/opencode/tui.json ]; then
    echo "ℹ ~/.config/opencode/tui.json exists — set \"theme\": \"voltdark\" manually or run /themes in opencode"
  else
    printf '{\n  "$schema": "https://opencode.ai/tui.json",\n  "theme": "voltdark"\n}\n' > ~/.config/opencode/tui.json
    echo "✓ Theme activated in ~/.config/opencode/tui.json"
  fi
else
  install_global
fi

echo ""
echo "Activate in opencode TUI with /themes → voltdark"
echo "or set in tui.json: { \"theme\": \"voltdark\" }"
