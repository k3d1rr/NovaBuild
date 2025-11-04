'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Code, Rocket } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import { TemplateGrid } from '@/components/templates/TemplateGrid';
import { TokenBundles } from '@/components/home/TokenBundles';
import { FeaturedSection } from '@/components/home/FeaturedSection';

export default function HomePage() {
  return (
    <main className="min-h-screen pb-24">
      {/* Hero Section with "What do you want to create?" */}
      <HeroSection />

      {/* Featured AI Templates */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">AI-Generated Templates</h2>
              <p className="mt-2 text-muted-foreground">
                Pre-built templates created by NovaBud to get you started
              </p>
            </div>
          </div>
          <TemplateGrid featured />
        </motion.div>
      </section>

      {/* Token Bundles */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Need More Tokens?</h2>
            <p className="mt-2 text-muted-foreground">
              Purchase token bundles or upgrade your subscription
            </p>
          </div>
          <TokenBundles />
        </motion.div>
      </section>

      {/* Trending Templates */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Trending Templates</h2>
              <p className="mt-2 text-muted-foreground">
                Most popular templates from the community
              </p>
            </div>
          </div>
          <TemplateGrid trending />
        </motion.div>
      </section>

      {/* Features Showcase */}
      <FeaturedSection />
    </main>
  );
}
