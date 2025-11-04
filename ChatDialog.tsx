'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { NovaBudAvatar } from '@/components/novabud/NovaBudAvatar';
import { TextComposer } from '@/components/ui/text-composer';
import { motion } from 'framer-motion';

interface ChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ChatDialog({ open, onOpenChange }: ChatDialogProps) {
  const [message, setMessage] = useState('');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl h-[600px] flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <NovaBudAvatar size="sm" animated />
            <DialogTitle>Chat with NovaBud</DialogTitle>
          </div>
        </DialogHeader>
        
        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-4 py-4">
            <div className="flex gap-3">
              <NovaBudAvatar size="sm" />
              <motion.div initial={{ opacity: 0, y: 6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="flex-1 rounded-lg bg-muted p-3">
                <p className="text-sm">
                  Hi! I&apos;m NovaBud, your AI assistant. How can I help you build something amazing today?
                </p>
              </motion.div>
            </div>
          </div>
        </ScrollArea>

        <div className="pt-4 border-t">
          <TextComposer placeholder="Ask NovaBud anything..." onSend={() => { /* TODO: hook up */ }} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
