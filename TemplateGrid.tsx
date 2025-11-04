'use client';

import { motion } from 'framer-motion';

interface TemplateGridProps {
  featured?: boolean;
  trending?: boolean;
}

export function TemplateGrid({ featured, trending }: TemplateGridProps) {
  // Placeholder - will be connected to API
  const templates = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    name: `Template ${i + 1}`,
    description: 'A sample template description',
  }));

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {templates.map((template, index) => (
        <motion.div
          key={template.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="group cursor-pointer rounded-xl border bg-card p-6 transition-all hover:border-primary hover:shadow-lg"
        >
          <h3 className="mb-2 font-semibold">{template.name}</h3>
          <p className="text-sm text-muted-foreground">{template.description}</p>
        </motion.div>
      ))}
    </div>
  );
}
