#!/bin/bash

echo "========================================"
echo "   AI Form Builder - Setup Script"
echo "========================================"
echo ""

echo "[1/5] Setting up Backend..."
cd backend

if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo ""
    echo "IMPORTANT: Please edit backend/.env and add your Claude API key!"
    echo "Get your API key from: https://console.anthropic.com/"
    echo ""
    read -p "Press enter to continue..."
fi

echo "Installing backend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install backend dependencies"
    exit 1
fi

cd ..

echo ""
echo "[2/5] Setting up Frontend..."
cd frontend

echo "Installing frontend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Failed to install frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "[3/5] Checking MongoDB..."
echo "Please make sure MongoDB is installed and running."
echo "If not installed, visit: https://www.mongodb.com/try/download/community"
echo ""

echo "[4/5] Setup Complete!"
echo ""
echo "========================================"
echo "   Next Steps:"
echo "========================================"
echo ""
echo "1. Make sure MongoDB is running:"
echo "   mongod"
echo ""
echo "2. Edit backend/.env with your Claude API key"
echo ""
echo "3. Start Backend (in one terminal):"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "4. Start Frontend (in another terminal):"
echo "   cd frontend"
echo "   npm start"
echo ""
echo "5. Open http://localhost:3000 in your browser"
echo ""
echo "========================================"
echo ""
