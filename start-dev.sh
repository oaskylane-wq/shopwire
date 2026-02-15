#!/bin/bash
echo "===== Run Project: I-Built-Weblinnk-—-A-Lightweight-Platform-for-Creating-Ecommerce-Websites-1771087476233 ====="
echo "Port: 3000"
echo ""
echo "[1/2] Installing dependencies..."
echo ""
npm install
if [ $? -ne 0 ]; then
  echo ""
  echo "npm install failed!"
  read -p "Press Enter to close..."
  exit 1
fi
echo ""
echo "[2/2] Starting dev server on port 3000..."
echo ""
PORT=3000 npm run dev
echo ""
echo "===== Dev server stopped ====="