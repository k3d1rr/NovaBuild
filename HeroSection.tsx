'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CategoryScroller } from '@/components/home/CategoryScroller';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

export function HeroSection() {
  const [prompt, setPrompt] = useState('');

  return (
    <section className="relative overflow-hidden py-20 pb-36">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      
      <div className="container relative mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl">
            What do you want to{' '}
            <span className="gradient-text shine-once">create?</span>
          </h1>
          
          <p className="mb-8 text-lg text-muted-foreground">
            Build, edit, and deploy templates with AI assistance from NovaBud
          </p>

          {/* Main input with pulsating neon gradient */}
          <motion.div
            className="relative"
            animate={{
              boxShadow: [
                '0 0 20px rgba(168, 85, 247, 0.3)',
                '0 0 40px rgba(168, 85, 247, 0.6)',
                '0 0 20px rgba(168, 85, 247, 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="relative rounded-2xl bg-gradient-to-r from-neon-purple via-neon-blue to-neon-purple p-[2px]">
              <div className="rounded-2xl bg-background p-6">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-primary" />
                  <input
                    type="text"
                    placeholder="Ask NovaBud to create with you..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="textbox flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Use this prompt */}
          <RevealOnScroll>
            <div className="mt-3 flex items-center justify-center">
              <Button asChild size="sm" variant="outline" disabled={!prompt.trim()}>
                <Link href={`/create?prompt=${encodeURIComponent(prompt)}`}>Use this prompt</Link>
              </Button>
            </div>
          </RevealOnScroll>

          {/* OR separator (choose AI prompt or start from scratch) */}
          <RevealOnScroll>
            <div className="mt-6 flex items-center justify-center">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">OR</div>
            </div>
          </RevealOnScroll>

          {/* Category scroller */}
          <RevealOnScroll>
            <div className="mt-6">
              <div className="mb-2 text-sm text-muted-foreground">Start from a blank for these website/page types</div>
              <CategoryScroller />
            </div>
          </RevealOnScroll>
        </motion.div>
      </div>
    </section>
  );
}
