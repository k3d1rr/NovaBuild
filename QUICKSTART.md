# NovaBuild Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.17.0
- npm >= 9.0.0
- Docker & Docker Compose (for local development)
- PostgreSQL (or use Docker)
- Redis (or use Docker)

### Step 1: Install Dependencies

Due to peer dependency conflicts with some packages, use the legacy peer deps flag:

```bash
npm install --legacy-peer-deps
```

### Step 2: Environment Setup

```bash
# Copy the example environment file
cp .env.example .env
```

Edit `.env` and add your API keys:

```env
# Required for basic functionality
DATABASE_URL="postgresql://novabuild:novabuild_dev@localhost:5432/novabuild"
REDIS_URL="redis://localhost:6379"
NEXTAUTH_SECRET="generate-a-random-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# AI API Keys (at least one required)
OPENAI_API_KEY="your-openai-key"
ANTHROPIC_API_KEY="your-anthropic-key"
GOOGLE_AI_API_KEY="your-google-key"

# Stripe (for payments)
STRIPE_SECRET_KEY="your-stripe-secret"
STRIPE_PUBLISHABLE_KEY="your-stripe-publishable"
```

### Step 3: Start Local Services

```bash
# Start PostgreSQL and Redis with Docker
docker-compose up -d postgres redis

# Wait a few seconds for services to start
sleep 5
```

### Step 4: Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# (Optional) Seed the database
npm run db:seed
```

### Step 5: Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

### Development
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server

### Database
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database (no migrations)
- `npm run db:migrate` - Create and run migrations
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run db:seed` - Seed database with sample data

### Code Quality
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

### Testing
- `npm test` - Run Jest tests in watch mode
- `npm run test:ci` - Run tests once (CI mode)
- `npm run test:coverage` - Run tests with coverage
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run test:e2e:ui` - Run E2E tests with UI

## 🔑 Getting API Keys

### OpenAI
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to API Keys
4. Create a new secret key

### Anthropic (Claude)
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Navigate to API Keys
4. Generate a new key

### Google AI
1. Go to [makersuite.google.com](https://makersuite.google.com)
2. Sign up or log in
3. Get an API key

### Stripe
1. Go to [dashboard.stripe.com](https://dashboard.stripe.com)
2. Sign up or log in
3. Get your test API keys from the Developers section

## 🐳 Docker Services

The `docker-compose.yml` includes:

- **PostgreSQL** (port 5432) - Main database
- **Redis** (port 6379) - Caching and rate limiting
- **Sandbox Manager** (port 2376) - Docker-in-Docker for template testing

### Useful Docker Commands

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Restart a specific service
docker-compose restart postgres

# Remove all data (careful!)
docker-compose down -v
```

## 🎨 Project Structure

```
novabuild/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── lib/             # Core libraries (auth, prisma, redis)
│   ├── services/        # API services (AI, payments)
│   ├── config/          # Configuration files
│   ├── types/           # TypeScript types
│   └── styles/          # Global styles
├── prisma/              # Database schema and migrations
├── public/              # Static assets
└── e2e/                 # E2E tests
```

## 🔧 Troubleshooting

### Port Already in Use

If you get a port conflict:

```bash
# Find process using port 3000
lsof -ti:3000

# Kill the process
kill -9 $(lsof -ti:3000)
```

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker-compose ps

# Restart PostgreSQL
docker-compose restart postgres

# Check logs
docker-compose logs postgres
```

### Prisma Client Issues

```bash
# Regenerate Prisma client
npm run db:generate

# Reset database (careful - deletes all data!)
npx prisma migrate reset
```

### Module Not Found Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## 🎯 Next Steps

1. **Set up authentication**: Configure OAuth providers in `.env`
2. **Customize theme**: Edit `src/styles/globals.css` and `tailwind.config.ts`
3. **Add API routes**: Create routes in `src/app/api/`
4. **Build features**: Implement the pending features from `IMPLEMENTATION_STATUS.md`

## 📚 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Framer Motion Docs](https://www.framer.com/motion)

## 🆘 Getting Help

- Check `IMPLEMENTATION_STATUS.md` for current progress
- Review `README.md` for detailed documentation
- Check the logs: `docker-compose logs -f`
- Run type checking: `npm run type-check`

---

**Happy Building! 🚀**
