#!/bin/bash

# EvalMeter UI Startup Script
# This script starts both the API server and the React UI

echo "🚀 Starting EvalMeter UI..."
echo ""

# Check if evalmeter is installed
if ! command -v evalmeter-api &> /dev/null; then
    echo "❌ evalmeter-api not found. Please install evalmeter first:"
    echo "   pip install -e ."
    exit 1
fi

# Check if node_modules exists
if [ ! -d "ui/node_modules" ]; then
    echo "📦 Installing UI dependencies..."
    cd ui && npm install && cd ..
fi

# Start API server in background
echo "🔧 Starting API server on http://localhost:8000..."
evalmeter-api &
API_PID=$!

# Wait for API to start
sleep 2

# Start UI dev server
echo "🎨 Starting UI dev server on http://localhost:5173..."
cd ui && npm run dev

# Cleanup on exit
trap "kill $API_PID" EXIT
