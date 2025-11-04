"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Paperclip, Send, Mic, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TextComposerProps {
  placeholder?: string;
  onSend?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export function TextComposer({ placeholder = "Type a message...", onSend, disabled, className }: TextComposerProps) {
  const [value, setValue] = useState("");

  function handleSend() {
    if (!value.trim()) return;
    onSend?.(value);
    setValue("");
  }

  return (
    <div className={cn("w-full", className)}>
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "rounded-2xl border bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60",
          "shadow-[0_0_0_1px_var(--tw-ring)] ring-1 ring-border"
        )}
      >
        <div className="flex items-end gap-2 p-3">
          <div className="flex items-center gap-2 pl-1">
            <Button variant="ghost" size="icon" className="h-9 w-9" title="Attach file">
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9" title="Insert image">
              <ImageIcon className="h-4 w-4" />
            </Button>
          </div>

          <textarea
            rows={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={placeholder}
            disabled={disabled}
            className={cn(
              "textbox peer min-h-[40px] max-h-40 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none",
              "placeholder:text-muted-foreground"
            )}
          />

          <div className="flex items-center gap-2 pr-1">
            <Button variant="ghost" size="icon" className="h-9 w-9" title="Voice">
              <Mic className="h-4 w-4" />
            </Button>
            <Button size="icon" className="h-9 w-9" disabled={disabled} onClick={handleSend} title="Send">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>
      <div className="mt-1 px-1 text-xs text-muted-foreground">Press Enter to send • Shift+Enter for new line</div>
    </div>
  );
}
