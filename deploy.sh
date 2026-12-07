#!/bin/bash

# ─────────────────────────────────────────
# MOJADOO - VPS Deploy Script
# Server: root@169.58.148.248
# ─────────────────────────────────────────

APP_NAME="mojadoo-website"
APP_DIR="/var/www/mojadoo-website"
REPO="https://github.com/mojadollc/mojadoo-website.git"
BRANCH="main"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  MOJADOO Deploy Script"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ── 1. Scan used ports from PM2 ──────────────
echo ""
echo "▶ Scanning PM2 processes and used ports..."

PM2_PORTS=$(pm2 list --no-color 2>/dev/null | grep -oP '(?<=0\.0\.0\.0:)\d+|(?<=:::)\d+' | sort -u)
SYSTEM_PORTS=$(ss -tlnp 2>/dev/null | grep -oP '(?<=:)\d+(?=\s)' | sort -u)

echo ""
echo "  PM2 used ports:    ${PM2_PORTS:-none}"
echo "  System used ports: $(echo $SYSTEM_PORTS | tr ' ' ',')"

# ── 2. Find a free port starting from 3001 ──
find_free_port() {
  local port=3001
  while true; do
    if ! echo "$SYSTEM_PORTS" | grep -qw "$port" && ! echo "$PM2_PORTS" | grep -qw "$port"; then
      echo $port
      return
    fi
    ((port++))
  done
}

# ── 3. Check if app already running in PM2 ──
EXISTING=$(pm2 list --no-color 2>/dev/null | grep "$APP_NAME")

if [ -n "$EXISTING" ]; then
  # Get the port it's currently using
  CURRENT_PORT=$(pm2 show "$APP_NAME" --no-color 2>/dev/null | grep -oP 'PORT=\K\d+')
  if [ -z "$CURRENT_PORT" ]; then
    CURRENT_PORT=$(find_free_port)
  fi
  PORT=$CURRENT_PORT
  echo ""
  echo "▶ App '$APP_NAME' already exists in PM2 on port $PORT — will update in place"
else
  PORT=$(find_free_port)
  echo ""
  echo "▶ No existing PM2 process found — will deploy on free port: $PORT"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Deploying to port: $PORT"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ── 4. Clone or pull latest code ────────────
if [ -d "$APP_DIR/.git" ]; then
  echo ""
  echo "▶ Pulling latest from $BRANCH..."
  cd "$APP_DIR"
  git fetch origin
  git reset --hard origin/$BRANCH
else
  echo ""
  echo "▶ Cloning repo into $APP_DIR..."
  mkdir -p "$APP_DIR"
  git clone -b "$BRANCH" "$REPO" "$APP_DIR"
  cd "$APP_DIR"
fi

# ── 5. Install dependencies ─────────────────
echo ""
echo "▶ Installing dependencies..."
npm install --legacy-peer-deps

# ── 6. Build ─────────────────────────────────
echo ""
echo "▶ Building Next.js app..."
npm run build

if [ $? -ne 0 ]; then
  echo ""
  echo "✖ Build failed. Aborting deploy."
  exit 1
fi

# ── 7. Start or reload PM2 ───────────────────
echo ""
if pm2 list --no-color 2>/dev/null | grep -q "$APP_NAME"; then
  echo "▶ Reloading PM2 process '$APP_NAME'..."
  pm2 reload "$APP_NAME" --update-env
else
  echo "▶ Starting new PM2 process '$APP_NAME' on port $PORT..."
  PORT=$PORT pm2 start npm --name "$APP_NAME" -- start -- -p $PORT
fi

# ── 8. Save PM2 process list ─────────────────
pm2 save

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  ✔ Deploy complete!"
echo "  App: $APP_NAME"
echo "  Port: $PORT"
echo "  Dir: $APP_DIR"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "▶ PM2 status:"
pm2 list
