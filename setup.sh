#!/bin/bash

# NovaBuild Setup Script
# This script automates the initial setup process

set -e

echo "🚀 NovaBuild Setup Script"
echo "========================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check Node.js version
echo "📦 Checking Node.js version..."
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js 18 or higher is required${NC}"
    echo "Current version: $(node -v)"
    exit 1
fi
echo -e "${GREEN}✅ Node.js version OK: $(node -v)${NC}"
echo ""

# Check if Docker is installed
echo "🐳 Checking Docker..."
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}⚠️  Docker not found. You'll need to install it manually.${NC}"
    echo "Visit: https://docs.docker.com/get-docker/"
else
    echo -e "${GREEN}✅ Docker found: $(docker --version)${NC}"
fi
echo ""

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo -e "${YELLOW}⚠️  Docker Compose not found. You'll need to install it manually.${NC}"
else
    echo -e "${GREEN}✅ Docker Compose found: $(docker-compose --version)${NC}"
fi
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
if [ -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  node_modules already exists. Skipping installation.${NC}"
    echo "   Run 'npm install --legacy-peer-deps' manually if needed."
else
    npm install --legacy-peer-deps
    echo -e "${GREEN}✅ Dependencies installed${NC}"
fi
echo ""

# Check for .env file
echo "🔐 Checking environment configuration..."
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file not found. Creating from .env.example...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✅ Created .env file${NC}"
    echo -e "${YELLOW}⚠️  IMPORTANT: Edit .env and add your API keys!${NC}"
else
    echo -e "${GREEN}✅ .env file exists${NC}"
fi
echo ""

# Start Docker services
echo "🐳 Starting Docker services..."
if command -v docker-compose &> /dev/null; then
    docker-compose up -d postgres redis
    echo -e "${GREEN}✅ Docker services started${NC}"
    echo "   Waiting for services to be ready..."
    sleep 5
else
    echo -e "${YELLOW}⚠️  Skipping Docker services (Docker Compose not found)${NC}"
    echo "   You'll need to set up PostgreSQL and Redis manually."
fi
echo ""

# Generate Prisma client
echo "🗄️  Setting up database..."
npm run db:generate
echo -e "${GREEN}✅ Prisma client generated${NC}"
echo ""

# Run migrations
echo "🔄 Running database migrations..."
npm run db:migrate
echo -e "${GREEN}✅ Database migrations completed${NC}"
echo ""

# Seed database
echo "🌱 Seeding database..."
read -p "Do you want to seed the database with sample data? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    npm run db:seed
    echo -e "${GREEN}✅ Database seeded${NC}"
    echo ""
    echo "Sample admin account created:"
    echo "  Email: admin@novabuild.com"
    echo "  Password: admin123"
else
    echo "Skipping database seeding."
fi
echo ""

# Setup complete
echo "✨ Setup Complete!"
echo "=================="
echo ""
echo "Next steps:"
echo "1. Edit .env and add your API keys:"
echo "   - OPENAI_API_KEY"
echo "   - ANTHROPIC_API_KEY"
echo "   - GOOGLE_AI_API_KEY"
echo "   - STRIPE_SECRET_KEY"
echo ""
echo "2. Start the development server:"
echo "   npm run dev"
echo ""
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "For more information, see:"
echo "  - README.md"
echo "  - QUICKSTART.md"
echo "  - PROJECT_SUMMARY.md"
echo ""
echo -e "${GREEN}Happy building! 🚀${NC}"
