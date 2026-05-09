"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Trash2, Flame } from "lucide-react";
import { Habit } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { 
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import dynamic from "next/dynamic";

const Heatmap = dynamic(() => import("@/components/heatmap").then((mod) => mod.Heatmap), {
  ssr: false,
  loading: () => <div className="w-full h-32 bg-muted/40 animate-pulse rounded-2xl" />
});
import { Trophy, CalendarDays, TrendingUp } from "lucide-react";

import { EditHabitDialog } from "@/components/edit-habit-dialog";
import { 
    Archive, 
    Settings2
} from "lucide-react";

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Habit>) => void;
  onArchive: (id: string) => void;
}

export function HabitCard({ habit, onToggle, onDelete, onUpdate, onArchive }: HabitCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const today = new Date().toISOString().split("T")[0];
  const isCompletedToday = habit.completedDates.includes(today);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggle(habit.id);
    if (!isCompletedToday) {
      toast.success(`Completed ${habit.title}!`);
    }
  };

  return (
    <>
    <Dialog>
      <div className="relative group">
        <DialogTrigger render={
            <motion.button
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4, boxShadow: `0 12px 30px -10px ${habit.color}40` }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="flex flex-col p-5 rounded-3xl bg-card border border-border premium-shadow transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer text-left w-full h-full min-h-[160px]"
                aria-label={`View details for ${habit.title}`}
            >
                <div className="flex items-start justify-between mb-6 w-full">
                    <div className="flex flex-col gap-1">
                        <h3 className="text-lg font-bold tracking-tight">{habit.title}</h3>
                        {habit.description && (
                            <p className="text-xs text-muted-foreground line-clamp-1">{habit.description}</p>
                        )}
                    </div>
                    <div 
                        className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${habit.color}15`, color: habit.color }}
                    >
                        <TrendingUp className="h-4 w-4" />
                    </div>
                </div>

                <div className="mt-auto">
                    <div className="flex items-center gap-1.5">
                        <Flame className={cn("h-4 w-4", habit.streakCount > 0 ? "text-orange-500 fill-orange-500" : "text-muted-foreground")} />
                        <span className="text-xl font-bold tracking-tighter">{habit.streakCount}</span>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground ml-1">Streak</span>
                    </div>
                </div>
            </motion.button>
        } />

        <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleToggle}
            aria-label={isCompletedToday ? `Mark ${habit.title} as incomplete` : `Mark ${habit.title} as complete`}
            className={cn(
                "absolute bottom-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isCompletedToday 
                    ? "bg-foreground text-background shadow-lg" 
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
            style={{
                backgroundColor: isCompletedToday ? habit.color : undefined,
                color: isCompletedToday ? 'white' : undefined,
                boxShadow: isCompletedToday ? `0 8px 20px -4px ${habit.color}40` : undefined
            }}
        >
            <Check className={cn("h-6 w-6 transition-transform", isCompletedToday && "scale-110")} />
        </motion.button>
      </div>
      
      <DialogContent className="sm:max-w-xl rounded-[2.5rem] p-8 border-none premium-shadow overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: habit.color }} />
        <DialogHeader>
            <div className="flex items-center justify-between">
                <div>
                    <DialogTitle className="text-3xl font-bold tracking-tighter mb-2">{habit.title}</DialogTitle>
                    <p className="text-muted-foreground">{habit.description || "Consistent daily progress."}</p>
                </div>
                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditOpen(true)}
                        className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl"
                        aria-label="Edit habit"
                    >
                        <Settings2 className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onArchive(habit.id)}
                        className="text-muted-foreground hover:text-orange-500 hover:bg-orange-500/5 rounded-xl"
                        aria-label="Archive habit"
                    >
                        <Archive className="h-5 w-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(habit.id)}
                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-xl"
                        aria-label="Delete habit"
                    >
                        <Trash2 className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 my-8">
            <div className="p-5 rounded-3xl bg-muted/30 border border-border flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Current Streak</span>
                </div>
                <div className="text-3xl font-bold tracking-tight">{habit.streakCount} {habit.streakCount === 1 ? "day" : "days"}</div>
            </div>
            <div className="p-5 rounded-3xl bg-muted/30 border border-border flex flex-col gap-1">
                <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-yellow-500" />
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Longest Streak</span>
                </div>
                <div className="text-3xl font-bold tracking-tight">{habit.longestStreak || 0} {habit.longestStreak === 1 ? "day" : "days"}</div>
            </div>
        </div>

        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Consistency Map</span>
                </div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest bg-muted/50 px-2 py-1 rounded-md">Last 365 Days</span>
            </div>
            <div className="p-8 rounded-[2rem] bg-muted/20 border border-border overflow-x-auto">
                <Heatmap completedDates={habit.completedDates} color={habit.color} />
            </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            <span>Created {new Date(habit.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: habit.color }} />
                <span>Active Tracking</span>
            </div>
        </div>
      </DialogContent>
    </Dialog>

    <EditHabitDialog 
        habit={habit} 
        open={editOpen} 
        onOpenChange={setEditOpen} 
        onUpdate={onUpdate} 
    />
    </>
  );
}
