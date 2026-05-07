"use client";

import { motion } from "framer-motion";
import { ArrowRight, Circle, CheckCircle2, Sparkles, Layout, Zap, Shield } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-purple-500/5 blur-[100px] rounded-full" />
      </div>

      {/* Header */}
      <header className="fixed top-0 z-50 w-full glass">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black">
              <Zap className="h-5 w-5" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">LoopLite</span>
          </div>
          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Features</Link>
            <Link href="#pricing" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">Pricing</Link>
            <Link href="/dashboard" className="text-sm font-semibold text-foreground">Launch App</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard"
              className="rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1 text-sm font-medium text-muted-foreground mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-blue-500" />
          <span>The minimal habit tracker is here</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-5xl font-bold tracking-tighter sm:text-7xl mb-6"
        >
          Build better habits.<br />
          <span className="text-muted-foreground">One loop at a time.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl text-lg text-muted-foreground mb-10 sm:text-xl"
        >
          LoopLite helps you stay consistent with a beautiful, distraction-free interface.
          No fluff, just progress. Built for those who value focus.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/dashboard"
            className="group flex h-12 items-center justify-center gap-2 rounded-full bg-black px-8 text-base font-semibold text-white transition-all hover:bg-neutral-800 hover:scale-[1.02] active:scale-[0.98] dark:bg-white dark:text-black"
          >
            Start your first loop
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button
            className="flex h-12 items-center justify-center rounded-full border border-border bg-background px-8 text-base font-semibold transition-all hover:bg-muted"
          >
            View Demo
          </button>
        </motion.div>

        {/* Visual Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 w-full max-w-5xl rounded-2xl border border-border bg-card p-4 premium-shadow"
        >
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-muted/30">
            {/* Mock Dashboard UI */}
            <div className="absolute inset-0 flex flex-col p-8">
              <div className="flex items-center justify-between mb-12">
                <div className="h-4 w-32 bg-border rounded-full" />
                <div className="flex gap-2">
                  <div className="h-8 w-8 bg-border rounded-full" />
                  <div className="h-8 w-8 bg-border rounded-full" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-6 rounded-2xl bg-background border border-border premium-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-4 w-24 bg-border rounded-full" />
                      <CheckCircle2 className="h-5 w-5 text-green-500/20" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-muted rounded-full" />
                      <div className="h-2 w-[60%] bg-muted rounded-full" />
                    </div>
                    <div className="mt-6 flex justify-between">
                      <div className="flex -space-x-1">
                        {[1, 2, 3, 4, 5].map(j => (
                          <div key={j} className="h-4 w-4 rounded-full border-2 border-background bg-blue-500/20" />
                        ))}
                      </div>
                      <div className="h-4 w-12 bg-muted rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-5xl px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
             <Zap className="h-5 w-5 text-black dark:text-white" fill="currentColor" />
             <span className="font-bold tracking-tight">LoopLite</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 LoopLite. Built with focus and care.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Twitter</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">GitHub</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
