"use client";

import { motion } from "framer-motion";
import { Check, Trash2, Zap } from "lucide-react";
import { Loop } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface LoopCardProps {
  loop: Loop;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function LoopCard({ loop, onToggle, onDelete }: LoopCardProps) {
  const today = new Date().toISOString().split("T")[0];
  const isCompletedToday = loop.history.some((date) => date.startsWith(today));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col justify-between p-6 rounded-3xl bg-card border border-border premium-shadow transition-colors"
    >
      <div className="flex items-start justify-between mb-8">
        <div className="flex flex-col gap-1">
          <h3 className="text-xl font-bold tracking-tight">{loop.title}</h3>
          {loop.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">{loop.description}</p>
          )}
        </div>
        <div 
          className="flex h-10 w-10 items-center justify-center rounded-2xl transition-colors"
          style={{ backgroundColor: `${loop.color}15`, color: loop.color }}
        >
          <Zap className="h-5 w-5" fill={isCompletedToday ? "currentColor" : "none"} />
        </div>
      </div>

      <div className="flex items-end justify-between mt-auto">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">{loop.streak}</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Day Streak</span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-1.5 w-6 rounded-full bg-muted transition-colors",
                  i < (loop.streak % 7 || (loop.streak > 0 ? 7 : 0)) && "bg-foreground"
                )}
                style={{
                    backgroundColor: i < (loop.streak % 7 || (loop.streak > 0 ? 7 : 0)) ? loop.color : undefined
                }}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2">
            <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(loop.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity rounded-xl text-destructive hover:bg-destructive/10"
            >
                <Trash2 className="h-4 w-4" />
            </Button>
            <button
                onClick={() => onToggle(loop.id)}
                className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-2xl transition-all active:scale-90",
                    isCompletedToday 
                        ? "bg-foreground text-background" 
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
                style={{
                    backgroundColor: isCompletedToday ? loop.color : undefined,
                    color: isCompletedToday ? 'white' : undefined
                }}
            >
                <Check className={cn("h-6 w-6 transition-transform", isCompletedToday && "scale-110")} />
            </button>
        </div>
      </div>
    </motion.div>
  );
}
