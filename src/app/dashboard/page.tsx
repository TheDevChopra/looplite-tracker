"use client";

import { useLoops } from "@/lib/store";
import { LoopCard } from "@/components/loop-card";
import { AddLoopDialog } from "@/components/add-loop-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Moon, Sun, LayoutGrid, List as ListIcon } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";

export default function DashboardPage() {
  const { loops, loading, addLoop, toggleLoop, deleteLoop } = useLoops();
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Dashboard Header */}
      <header className="sticky top-0 z-40 w-full glass">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black">
              <Zap className="h-5 w-5" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">LoopLite</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <div className="flex bg-muted p-1 rounded-full border border-border">
                <button 
                    onClick={() => setView("grid")}
                    className={`p-1.5 rounded-full transition-all ${view === "grid" ? "bg-background premium-shadow text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                    <LayoutGrid className="h-4 w-4" />
                </button>
                <button 
                    onClick={() => setView("list")}
                    className={`p-1.5 rounded-full transition-all ${view === "list" ? "bg-background premium-shadow text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                >
                    <ListIcon className="h-4 w-4" />
                </button>
            </div>
            <AddLoopDialog onAdd={addLoop} />
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">My Loops</h1>
            <p className="text-muted-foreground">Keep your consistency high and your loops complete.</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 rounded-3xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : loops.length === 0 ? (
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center py-20 text-center rounded-3xl border border-dashed border-border bg-muted/20"
            >
              <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold mb-2">No loops yet</h2>
              <p className="text-muted-foreground max-w-sm mb-8">
                Start building your consistency by creating your first daily loop.
              </p>
              <AddLoopDialog onAdd={addLoop} />
            </motion.div>
          ) : (
            <div className={view === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
              <AnimatePresence mode="popLayout">
                {loops.map((loop) => (
                  <LoopCard
                    key={loop.id}
                    loop={loop}
                    onToggle={toggleLoop}
                    onDelete={deleteLoop}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>

      <footer className="py-8 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 flex justify-between items-center text-xs text-muted-foreground">
          <p>© 2026 LoopLite — Data stored locally in your browser.</p>
          <div className="flex gap-4">
            <button className="hover:text-foreground transition-colors">Documentation</button>
            <button className="hover:text-foreground transition-colors">Feedback</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
