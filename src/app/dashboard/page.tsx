"use client";

import { useHabits, Habit } from "@/lib/store";
import { HabitCard } from "@/components/habit-card";
import { AddHabitDialog } from "@/components/add-habit-dialog";
import { ProgressRing } from "@/components/progress-ring";
import { ThemeToggle } from "@/components/theme-toggle";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { 
    Zap, 
    LayoutGrid, 
    List as ListIcon, 
    Plus, 
    Trophy, 
    Calendar, 
    Target,
    Archive as ArchiveIcon,
    TrendingUp,
    Command
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useKeyboardShortcut } from "@/hooks/use-keyboard-shortcut";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { 
    habits, 
    loading, 
    addHabit, 
    updateHabit, 
    toggleHabit, 
    deleteHabit, 
    reorderHabits, 
    archiveHabit, 
    getTodayProgress 
  } = useHabits();
  
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [showArchived, setShowArchived] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Keyboard shortcuts
  useKeyboardShortcut("n", () => setAddOpen(true));
  useKeyboardShortcut("a", () => setShowArchived(prev => !prev));
  useKeyboardShortcut("1", () => setView("grid"));
  useKeyboardShortcut("2", () => setView("list"));

  const triggerConfetti = async () => {
    const confetti = (await import("canvas-confetti")).default;
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#3b82f6", "#a855f7", "#f43f5e"]
    });
  };

  const [motivationalMessage, setMotivationalMessage] = useState("Keep going, you're doing great!");

  useEffect(() => {
    const messages = [
      "Keep going, you're doing great!",
      "Consistency is the key to success.",
      "One step at a time, one day at a time.",
      "Your future self will thank you.",
      "Small wins lead to big changes.",
      "Stay focused, stay loopin'.",
    ];
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMotivationalMessage(messages[Math.floor(Math.random() * messages.length)]);
  }, [habits.length]);

  const activeHabits = useMemo(() => habits.filter(h => !h.isArchived), [habits]);
  const archivedHabits = useMemo(() => habits.filter(h => h.isArchived), [habits]);
  const displayedHabits = showArchived ? archivedHabits : activeHabits;

  const todayProgress = getTodayProgress();
  const totalStreaks = habits.reduce((acc, curr) => acc + (curr.streakCount || 0), 0);

  useEffect(() => {
    if (todayProgress === 100 && activeHabits.length > 0) {
      triggerConfetti();
    }
  }, [todayProgress, activeHabits.length]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col selection:bg-primary selection:text-primary-foreground">
      {/* Dashboard Header */}
      <header className="sticky top-0 z-40 w-full glass border-b border-border/50">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 sm:px-12">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background transition-transform group-hover:scale-105">
              <Zap className="h-6 w-6" fill="currentColor" />
            </div>
            <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tighter leading-none">LoopLite</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-0.5">Premium Habit Tracker</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 border border-border text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                <Command className="h-3 w-3" />
                <span>Press <kbd className="text-foreground">N</kbd> for New</span>
            </div>
            <ThemeToggle />
            <div className="hidden sm:flex bg-muted/50 p-1 rounded-xl border border-border">
                <button 
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                    className={`p-2 rounded-lg transition-all ${view === "grid" ? "bg-background premium-shadow text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                    <LayoutGrid className="h-4 w-4" />
                </button>
                <button 
                    onClick={() => setView("list")}
                    aria-label="List view"
                    className={`p-2 rounded-lg transition-all ${view === "list" ? "bg-background premium-shadow text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                    <ListIcon className="h-4 w-4" />
                </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-6 sm:px-12 py-16">
        <div className="flex flex-col gap-16">
          {/* Stats & Progress Section */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="col-span-1 md:col-span-2 flex flex-col sm:flex-row items-center gap-10 p-10 rounded-[2.5rem] bg-card border border-border/60 premium-shadow relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Target className="h-32 w-32" />
                </div>
                <ProgressRing progress={todayProgress} size={120} strokeWidth={12} color="var(--foreground)" />
                <div className="flex flex-col text-center sm:text-left">
                    <h2 className="text-3xl font-bold tracking-tight mb-2">Today&apos;s Progress</h2>
                    <p className="text-muted-foreground text-lg mb-6 max-w-md">
                        {todayProgress === 100 
                            ? "Absolute legend! You&apos;ve crushed all your loops for today." 
                            : todayProgress > 0 
                                ? motivationalMessage 
                                : "The first step is the hardest. Start a loop to build momentum."}
                    </p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-6">
                        <div className="flex items-center gap-2.5">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{activeHabits.length} Active Loops</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                            <div className="h-2 w-2 rounded-full bg-green-500" />
                            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{todayProgress}% Complete</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col justify-between p-10 rounded-[2.5rem] bg-foreground text-background premium-shadow group cursor-default"
            >
                <div className="flex justify-between items-start">
                    <Trophy className="h-10 w-10 transition-transform group-hover:scale-110" />
                    <div className="h-10 w-10 rounded-full border border-background/20 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5" />
                    </div>
                </div>
                <div>
                    <div className="text-6xl font-bold tracking-tighter mb-2">{totalStreaks}</div>
                    <div className="text-sm font-bold uppercase tracking-widest opacity-60">Total Consistency Points</div>
                </div>
            </motion.div>
          </section>

          {/* Habit List Section */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <h2 className="text-3xl font-bold tracking-tight">
                        {showArchived ? "Archived Loops" : "Your Loops"}
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-muted text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        {displayedHabits.length}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={() => setShowArchived(!showArchived)}
                        className={cn("rounded-xl gap-2 h-10 px-4 font-bold text-xs uppercase tracking-widest", showArchived && "bg-muted")}
                    >
                        <ArchiveIcon className="h-4 w-4" />
                        {showArchived ? "Back to Active" : "View Archive"}
                    </Button>
                    {!showArchived && (
                        <div className="h-6 w-px bg-border mx-2 hidden sm:block" />
                    )}
                    {!showArchived && (
                        <AddHabitDialog 
                            onAdd={addHabit} 
                            open={addOpen} 
                            onOpenChange={setAddOpen} 
                        />
                    )}
                </div>
            </div>

            {loading ? (
                <div className={cn(
                    view === "grid" 
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
                        : "flex flex-col gap-6"
                )}>
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="flex flex-col p-5 rounded-3xl bg-card border border-border min-h-[160px] animate-pulse">
                        <div className="flex items-start justify-between mb-6 w-full">
                            <div className="flex flex-col gap-2 w-full">
                                <div className="h-6 w-1/2 bg-muted rounded-md" />
                                <div className="h-3 w-3/4 bg-muted rounded-md" />
                            </div>
                            <div className="h-8 w-8 rounded-lg bg-muted shrink-0" />
                        </div>
                        <div className="mt-auto">
                            <div className="flex items-center gap-2">
                                <div className="h-6 w-6 bg-muted rounded-md" />
                                <div className="h-6 w-8 bg-muted rounded-md" />
                            </div>
                        </div>
                        <div className="absolute bottom-5 right-5 h-12 w-12 rounded-2xl bg-muted" />
                    </div>
                ))}
                </div>
            ) : displayedHabits.length === 0 ? (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="flex flex-col items-center justify-center py-32 text-center rounded-[3rem] border border-dashed border-border/60 bg-muted/10 relative overflow-hidden"
                >
                    <motion.div 
                        initial={{ rotate: -10 }}
                        animate={{ rotate: [10, -10, 10] }}
                        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                        className="h-24 w-24 bg-card rounded-[2rem] flex items-center justify-center mb-8 premium-shadow z-10"
                    >
                        {showArchived ? <ArchiveIcon className="h-10 w-10 text-muted-foreground" /> : <Plus className="h-10 w-10 text-muted-foreground" />}
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3 z-10">
                        {showArchived ? "No archived loops" : "Start your journey"}
                    </h3>
                    <p className="text-muted-foreground max-w-sm mb-10 text-lg z-10">
                        {showArchived 
                            ? "You haven't archived any loops yet. Keep tracking to build your history." 
                            : "LoopLite helps you build premium habits with Apple-grade consistency."}
                    </p>
                    <div className="z-10">
                        {!showArchived && (
                            <AddHabitDialog onAdd={addHabit} open={addOpen} onOpenChange={setAddOpen} />
                        )}
                    </div>
                </motion.div>
            ) : (
                <Reorder.Group 
                    axis="y" 
                    values={displayedHabits} 
                    onReorder={(newOrder) => {
                        const otherHabits = habits.filter(h => h.isArchived !== showArchived);
                        reorderHabits([...otherHabits, ...newOrder]);
                    }}
                    className={cn(
                        view === "grid" 
                            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
                            : "flex flex-col gap-6"
                    )}
                >
                    <AnimatePresence mode="popLayout">
                        {displayedHabits.map((habit) => (
                            <Reorder.Item 
                                key={habit.id} 
                                value={habit}
                                className="relative"
                            >
                                <HabitCard
                                    habit={habit}
                                    onToggle={toggleHabit}
                                    onDelete={deleteHabit}
                                    onUpdate={updateHabit}
                                    onArchive={archiveHabit}
                                />
                            </Reorder.Item>
                        ))}
                    </AnimatePresence>
                </Reorder.Group>
            )}
          </div>
        </div>
      </main>

      {/* Floating Add Button */}
      {!showArchived && (
        <div className="fixed bottom-12 right-12 z-50">
            <AddHabitDialog 
                onAdd={addHabit} 
                open={addOpen}
                onOpenChange={setAddOpen}
                trigger={
                    <Button 
                        size="icon" 
                        className="h-16 w-16 rounded-[2rem] shadow-2xl hover:scale-110 active:scale-95 transition-all bg-foreground text-background hover:bg-foreground/90 group"
                        aria-label="Add new habit"
                    >
                        <Plus className="h-8 w-8 transition-transform group-hover:rotate-90" />
                    </Button>
                }
            />
        </div>
      )}

      <footer className="py-16 border-t border-border/50 mt-24">
        <div className="mx-auto max-w-6xl px-12 flex flex-col sm:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">© 2026 LoopLite</p>
            <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest font-medium">Built with Next.js 15 & Framer Motion</p>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
            <button className="hover:text-foreground transition-colors">Privacy</button>
            <button className="hover:text-foreground transition-colors">Terms</button>
            <button className="hover:text-foreground transition-colors">Source</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
