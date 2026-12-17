#!/usr/bin/env bash
# VoltDark for opencode — installer
# Usage:
#   ./install.sh                 # install globally (~/.config/opencode/themes)
#   ./install.sh --project       # install project-local (.opencode/themes in CWD)
#   ./install.sh --use           # install globally; activate if no CLI config exists
set -euo pipefail

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/voltdark.json"
MODE="${1:-global}"
CONFIG_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/opencode"

install_global() {
  mkdir -p "$CONFIG_DIR/themes"
  cp "$SRC" "$CONFIG_DIR/themes/voltdark.json"
  echo "✓ Installed to $CONFIG_DIR/themes/voltdark.json"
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
  if [ -e "$CONFIG_DIR/cli.json" ] || [ -e "$CONFIG_DIR/tui.json" ]; then
    echo "ℹ Existing CLI settings were preserved; run /themes to select voltdark"
  else
    printf '{\n  "$schema": "https://opencode.ai/v2/cli.json",\n  "theme": { "name": "voltdark", "mode": "dark" }\n}\n' > "$CONFIG_DIR/cli.json"
    echo "✓ Theme activated in $CONFIG_DIR/cli.json"
  fi
else
  install_global
fi

echo ""
echo "Activate in opencode TUI with /themes → voltdark"
echo "or set in cli.json: { \"theme\": { \"name\": \"voltdark\", \"mode\": \"dark\" } }"
