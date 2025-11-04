# NovaBuild

**AI-Assisted Web Platform for Template Creation, Sandbox Testing, and Workflow Optimization**

NovaBuild empowers users with no coding experience to build, edit, and deploy templates using integrated AI models. Users interact with NovaBud, the AI assistant, to guide them through onboarding, template editing, sandbox experimentation, and workflow optimization.

## 🚀 Features

- **AI-Assisted Template Creation**: Build complete templates with multiple AI models (GPT-5, Claude, Gemini, DeepSeek)
- **Multi-Tier Subscriptions**: Free, Plus, Business, Pro, and Enterprise plans with token-based usage
- **Sandbox Environment**: Test templates in isolated Docker containers
- **Interactive Onboarding**: NovaBud guides new users through the platform
- **Template Marketplace**: Share and monetize user-generated templates
- **Real-time AI Chat**: Integrated chat interface with streaming responses
- **Modern UI/UX**: Frosted glass taskbar, micro-animations, neon gradients
- **Security First**: Device fingerprinting, rate limiting, abuse prevention
- **SSO Support**: Google, GitHub, and corporate SSO for Business/Enterprise

## 📋 Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **React 18** with TypeScript
- **Tailwind CSS** + **Framer Motion** for animations
- **Radix UI** components
- **Monaco Editor** for code editing
- **Zustand** for state management
- **React Query** for data fetching

### Backend
- **Next.js API Routes** + **Server Actions**
- **Prisma ORM** with PostgreSQL
- **NextAuth.js** for authentication
- **Redis** for caching and rate limiting
- **Stripe** for payments

### AI Integration
- OpenAI (GPT-5-mini, GPT-5-fast, o1-preview, o1-mini)
- Anthropic Claude (Haiku, Sonnet, Opus)
- Google Gemini 2.5
- DeepSeek

### DevOps
- **Docker** for sandbox environments
- **Docker Compose** for local development
- **Playwright** for E2E testing
- **Jest** for unit testing

## 🛠️ Installation

### Prerequisites
- Node.js >= 18.17.0
- npm >= 9.0.0
- Docker & Docker Compose
- PostgreSQL (or use Docker Compose)
- Redis (or use Docker Compose)

### 1. Clone and Install

```bash
# Install dependencies
npm install

# Set up Husky git hooks
npm run prepare
```

### 2. Environment Setup

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your API keys and configuration
```

**Required Environment Variables:**
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `NEXTAUTH_SECRET`: Random secret for NextAuth
- `OPENAI_API_KEY`: OpenAI API key
- `ANTHROPIC_API_KEY`: Anthropic API key
- `GOOGLE_AI_API_KEY`: Google AI API key
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_PUBLISHABLE_KEY`: Stripe publishable key

### 3. Database Setup

```bash
# Start PostgreSQL and Redis with Docker Compose
docker-compose up -d postgres redis

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# (Optional) Seed the database
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Subscription Tiers

| Tier | Price | Tokens/Month | Models | Sandbox | Features |
|------|-------|--------------|--------|---------|----------|
| **Free** | $0 | 20 | GPT-5-mini, DeepSeek | ❌ | Basic templates |
| **Plus** | $20 | 125 | + GPT-5-fast, Codex, Gemini, Claude Haiku | ✅ (3x cost) | Priority support |
| **Business** | $50 | 200 | + Claude Sonnet | ✅ (2.5x cost) | 3-5 accounts, SSO, API |
| **Pro** | $100 | 500 | + Claude Opus, o1-preview, o1-mini | ✅ (2x cost) | BYOK, unlimited sandbox |
| **Enterprise** | $1000/yr | Unlimited | All models | ✅ (1x cost) | Dedicated infra, white-label |

## 🎯 Token Usage

- **Chat Request**: 0.25% of a token
- **Template Edit**: 0.75% of a token
- **Template Build**: 1 full token
- **Sandbox Basic**: 2 tokens (multiplied by tier)
- **Sandbox Advanced**: 5 tokens (multiplied by tier)

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

## 🔒 Security Features

- **Device Fingerprinting**: Prevent multiple free accounts
- **Rate Limiting**: Redis-based rate limiting per user/IP
- **Input Validation**: Zod schemas for all inputs
- **CSRF Protection**: Built into NextAuth
- **Content Security Policy**: Strict CSP headers
- **Audit Logging**: All sensitive actions logged

## 📁 Project Structure

```
novabuild/
├── src/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # React components
│   │   ├── chat/           # Chat interface components
│   │   ├── home/           # Home page components
│   │   ├── layout/         # Layout components (Taskbar, etc.)
│   │   ├── novabud/        # NovaBud AI assistant components
│   │   ├── templates/      # Template-related components
│   │   └── ui/             # Reusable UI components
│   ├── config/             # Configuration files
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility libraries
│   ├── services/           # API services (AI, payments, etc.)
│   ├── store/              # Zustand stores
│   ├── styles/             # Global styles
│   └── types/              # TypeScript type definitions
├── prisma/                 # Prisma schema and migrations
├── public/                 # Static assets
├── e2e/                    # Playwright E2E tests
└── docker-compose.yml      # Docker services configuration
```

## 🎨 UI Components

The platform features a modern, animated UI with:
- **Frosted Glass Taskbar**: Floating navigation with blur effects
- **NovaBud Avatar**: Animated AI assistant icon with pulsing glow
- **Neon Gradients**: Purple/blue gradient accents throughout
- **Micro-animations**: Smooth transitions on all interactions
- **Dark/Light Themes**: System-aware theme switching

## 🤖 NovaBud AI Assistant

NovaBud is the integrated AI assistant that:
- Guides users through onboarding
- Assists with template creation and editing
- Provides real-time suggestions
- Streams responses for better UX
- Supports multiple AI models based on subscription tier

## 🚢 Deployment

### Production Build

```bash
npm run build
npm start
```

### Docker Deployment

```bash
# Build the Docker image
docker build -t novabuild .

# Run with Docker Compose
docker-compose up -d
```

### Environment Variables for Production

Ensure all environment variables are set in production:
- Use strong secrets for `NEXTAUTH_SECRET` and `JWT_SECRET`
- Configure proper database URLs
- Set up Stripe webhooks
- Configure OAuth providers
- Enable rate limiting with Redis

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking
- `npm test` - Run Jest tests
- `npm run test:e2e` - Run Playwright E2E tests
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software. All rights reserved.

## 🆘 Support

- **Documentation**: [docs.novabuild.com](https://docs.novabuild.com)
- **Email**: support@novabuild.com
- **Discord**: [Join our community](https://discord.gg/novabuild)

---

Built with ❤️ by the NovaBuild team
