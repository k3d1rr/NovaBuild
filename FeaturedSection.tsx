'use client';

import { motion } from 'framer-motion';
import { Code, Zap, Shield, Sparkles } from 'lucide-react';

export function FeaturedSection() {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered',
      description: 'Multiple AI models to choose from',
    },
    {
      icon: Code,
      title: 'Sandbox Testing',
      description: 'Test templates in isolated environments',
    },
    {
      icon: Zap,
      title: 'Fast & Efficient',
      description: 'Token-based usage for cost control',
    },
    {
      icon: Shield,
      title: 'Secure',
      description: 'Enterprise-grade security features',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-center"
          >
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-primary/10 p-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h3 className="mb-2 font-semibold">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
