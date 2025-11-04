import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/providers';
import { Taskbar } from '@/components/layout/Taskbar';
import '@/styles/globals.css';
import { OnboardingGate } from '@/components/OnboardingGate';
import { AnimatedBackground } from '@/components/layout/AnimatedBackground';
import { Logo } from '@/components/ui/Logo';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'NovaBuild - AI-Assisted Template Creation Platform',
  description:
    'Build, edit, and deploy templates with AI assistance. Access multiple AI models, sandbox testing, and a marketplace for user-generated templates.',
  keywords: [
    'AI',
    'templates',
    'web development',
    'no-code',
    'low-code',
    'sandbox',
    'NovaBud',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="relative min-h-screen">
            <OnboardingGate />
            <AnimatedBackground />
            <div className="sticky top-0 z-40 hidden w-full border-b bg-background/70 backdrop-blur md:block">
              <div className="container mx-auto flex h-12 items-center justify-between px-4">
                <Logo />
                <div className="text-xs text-muted-foreground">Build with NovaBud</div>
              </div>
            </div>
            {children}
            <Taskbar />
          </div>
        </Providers>
      </body>
    </html>
  );
}
