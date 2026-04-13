#!/usr/bin/env bash
set -euo pipefail

# Feynman Flow Website — Internal LAN Server
# Serves the built website on all LAN interfaces (0.0.0.0).
# Does NOT expose to public internet — only reachable from the local network.
#
# Usage:
#   ./serve.sh              # default port 8080
#   ./serve.sh 3000         # custom port
#   PORT=3000 ./serve.sh    # via env var
#
# As a systemd service:
#   sudo cp feynman-flow-web.service /etc/systemd/system/
#   sudo systemctl daemon-reload
#   sudo systemctl enable --now feynman-flow-web

PORT="${1:-${PORT:-8080}}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
DIST_DIR="$SCRIPT_DIR/dist"

if [ ! -d "$DIST_DIR" ]; then
  echo "[feynman-flow] dist/ not found. Building..."
  cd "$SCRIPT_DIR"
  npm run build
fi

echo "[feynman-flow] Serving on http://0.0.0.0:$PORT (LAN only)"
echo "[feynman-flow] Access from other machines: http://$(hostname -I | awk '{print $1}'):$PORT/"

exec python3 -m http.server "$PORT" --directory "$DIST_DIR" --bind 0.0.0.0
