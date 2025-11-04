import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@novabuild.com' },
    update: {},
    create: {
      email: 'admin@novabuild.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
      subscriptionTier: 'ENTERPRISE',
      tokenBalance: -1, // Unlimited
      emailVerified: new Date(),
    },
  });

  console.log('✅ Created admin user:', admin.email);

  // Create sample templates
  const templates = [
    {
      name: 'React + TypeScript Starter',
      description: 'A modern React application with TypeScript, Tailwind CSS, and Vite',
      category: 'web',
      tags: ['react', 'typescript', 'tailwind', 'vite'],
      software: ['node', 'npm'],
      fileTree: {
        src: {
          'App.tsx': 'file',
          'main.tsx': 'file',
          'index.css': 'file',
        },
        'package.json': 'file',
        'tsconfig.json': 'file',
        'vite.config.ts': 'file',
      },
      files: {
        'package.json': JSON.stringify({
          name: 'react-typescript-starter',
          version: '1.0.0',
          scripts: {
            dev: 'vite',
            build: 'vite build',
          },
        }, null, 2),
      },
      authorId: admin.id,
      isPublic: true,
      isMarketplace: true,
      aiGenerated: true,
      aiModel: 'gpt-5-mini',
    },
    {
      name: 'Next.js Blog',
      description: 'A full-featured blog built with Next.js 14, MDX, and Tailwind CSS',
      category: 'web',
      tags: ['nextjs', 'blog', 'mdx', 'tailwind'],
      software: ['node', 'npm'],
      fileTree: {
        app: {
          blog: {
            '[slug]': {
              'page.tsx': 'file',
            },
            'page.tsx': 'file',
          },
          'layout.tsx': 'file',
          'page.tsx': 'file',
        },
        'package.json': 'file',
      },
      files: {
        'package.json': JSON.stringify({
          name: 'nextjs-blog',
          version: '1.0.0',
        }, null, 2),
      },
      authorId: admin.id,
      isPublic: true,
      isMarketplace: true,
      aiGenerated: true,
      aiModel: 'gpt-5-fast',
    },
    {
      name: 'Express REST API',
      description: 'A RESTful API built with Express, TypeScript, and Prisma',
      category: 'backend',
      tags: ['express', 'typescript', 'prisma', 'api'],
      software: ['node', 'npm', 'postgresql'],
      fileTree: {
        src: {
          routes: {
            'users.ts': 'file',
          },
          'index.ts': 'file',
        },
        'package.json': 'file',
      },
      files: {
        'package.json': JSON.stringify({
          name: 'express-api',
          version: '1.0.0',
        }, null, 2),
      },
      authorId: admin.id,
      isPublic: true,
      isMarketplace: true,
      aiGenerated: true,
      aiModel: 'claude-sonnet',
    },
  ];

  for (const template of templates) {
    const created = await prisma.template.create({
      data: template,
    });
    console.log('✅ Created template:', created.name);
  }

  // Create sample chat session
  const chatSession = await prisma.chatSession.create({
    data: {
      userId: admin.id,
      title: 'Getting Started',
      messages: {
        create: [
          {
            role: 'ASSISTANT',
            content: 'Hi! I\'m NovaBud, your AI assistant. How can I help you build something amazing today?',
            model: 'gpt-5-mini',
          },
        ],
      },
    },
  });

  console.log('✅ Created sample chat session');

  console.log('🎉 Seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
