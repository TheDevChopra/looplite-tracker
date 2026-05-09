"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Shield, Target, Lock, Flame } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
};

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="relative flex min-h-screen flex-col items-center overflow-hidden bg-background selection:bg-foreground selection:text-background text-foreground">
      {/* Premium Background Gradient */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute top-[30%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      {/* Header */}
      <header className="fixed top-0 z-50 w-full glass border-b border-border/50">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-12">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background transition-transform group-hover:scale-105">
              <Zap className="h-5 w-5" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight">LoopLite</span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
            <Link href="#showcase" className="hover:text-foreground transition-colors">Showcase</Link>
            <Link href="#faq" className="hover:text-foreground transition-colors">FAQ</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard"
              className="rounded-xl bg-foreground px-5 py-2 text-xs font-bold uppercase tracking-widest text-background transition-all hover:bg-foreground/90 premium-shadow"
            >
              Open App
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center w-full">
        <section className="flex flex-col items-center justify-center px-6 pt-40 pb-24 text-center min-h-[90vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-muted/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground mb-10 premium-shadow backdrop-blur-md"
          >
            <Sparkles className="h-4 w-4 text-blue-500" />
            <span>The minimal tracker</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-5xl text-6xl font-bold tracking-tighter sm:text-8xl mb-8 leading-[1.1]"
          >
            Build consistency<br />
            <span className="text-muted-foreground/60 text-5xl sm:text-7xl font-medium tracking-tight">one day at a time.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-xl text-muted-foreground mb-12 font-normal leading-relaxed"
          >
            A premium, distraction-free environment to forge your legacy. No clutter, no ads, just you and your goals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/dashboard"
              className="group flex h-14 items-center justify-center gap-2 rounded-2xl bg-foreground px-10 text-sm font-bold uppercase tracking-widest text-background transition-all hover:scale-105 active:scale-95 premium-shadow"
            >
              Start Tracking
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </section>

        {/* Floating UI Showcase */}
        <section id="showcase" className="w-full max-w-6xl px-6 py-24 mx-auto relative">
          <motion.div 
            {...fadeIn} transition={{ duration: 1 }}
            className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[3rem] border border-border/50 bg-card overflow-hidden premium-shadow group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-muted/10">
              {/* Simulated Dashboard UI */}
              <div className="w-[800px] bg-background border border-border/50 rounded-[2rem] premium-shadow p-8 opacity-90 group-hover:opacity-100 transition-opacity duration-700 transform group-hover:scale-[1.02]">
                <div className="flex justify-between items-center mb-8">
                  <div className="text-2xl font-bold tracking-tight">Your Loops</div>
                  <div className="h-8 w-24 bg-muted rounded-full" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {[1, 2].map((i) => (
                    <div key={i} className="h-32 rounded-3xl bg-card border border-border p-6 flex flex-col justify-between premium-shadow">
                      <div className="flex justify-between items-start">
                        <div className="h-4 w-1/2 bg-muted rounded-full" />
                        <div className="h-8 w-8 rounded-full bg-blue-500/20" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Flame className="h-5 w-5 text-orange-500" />
                        <div className="h-6 w-8 bg-muted rounded-md" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="w-full max-w-6xl px-6 py-32 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-20">
            <h2 className="text-4xl font-bold tracking-tighter mb-4">Precision Engineering</h2>
            <p className="text-muted-foreground text-lg">Designed like a luxury timepiece. Works flawlessly.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div {...fadeIn} transition={{ delay: 0.1 }} className="md:col-span-2 p-10 rounded-[2.5rem] bg-card border border-border/50 premium-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Target className="h-32 w-32" /></div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-3xl font-bold tracking-tight mb-2">Laser Focus</h3>
                  <p className="text-muted-foreground max-w-sm">No complex tagging. No endless charts. Just the core metrics that actually drive behavior change.</p>
                </div>
                <div className="mt-12 h-32 w-full bg-muted/20 rounded-2xl border border-border/50 flex items-center justify-center p-6">
                   <div className="flex gap-2 w-full justify-between items-end">
                      {[40, 60, 30, 80, 50, 100, 70].map((h, i) => (
                        <div key={i} className="w-full max-w-[40px] bg-foreground rounded-t-md opacity-20" style={{ height: `${h}%` }} />
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.2 }} className="p-10 rounded-[2.5rem] bg-foreground text-background premium-shadow flex flex-col justify-between">
              <Shield className="h-10 w-10 mb-8" />
              <div>
                <h3 className="text-2xl font-bold tracking-tight mb-2">100% Private</h3>
                <p className="opacity-70 text-sm">Your data lives entirely on your device. No tracking, no analytics, no accounts.</p>
              </div>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.3 }} className="p-10 rounded-[2.5rem] bg-card border border-border/50 premium-shadow">
               <Zap className="h-10 w-10 text-blue-500 mb-8" />
               <h3 className="text-2xl font-bold tracking-tight mb-2">Lightning Fast</h3>
               <p className="text-muted-foreground text-sm">Keyboard shortcuts and instant interactions. Built on Next.js 15.</p>
            </motion.div>

            <motion.div {...fadeIn} transition={{ delay: 0.4 }} className="md:col-span-2 p-10 rounded-[2.5rem] bg-card border border-border/50 premium-shadow">
               <Lock className="h-10 w-10 text-purple-500 mb-8" />
               <h3 className="text-2xl font-bold tracking-tight mb-2">Progressive Web App</h3>
               <p className="text-muted-foreground text-sm max-w-md">Install LoopLite directly to your home screen. Works completely offline with zero latency.</p>
            </motion.div>
          </div>
        </section>

        {/* Minimal Testimonials */}
        <section className="w-full bg-muted/10 py-32 border-y border-border/50">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div {...fadeIn} className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { quote: "Finally, a habit tracker that doesn&apos;t feel like a spreadsheet. Absolute perfection.", author: "Product Designer" },
                { quote: "The keyboard shortcuts alone make this the best productivity app I&apos;ve used this year.", author: "Software Engineer" },
                { quote: "Installed it as a PWA and it feels completely native. The offline support is flawless.", author: "Freelancer" }
              ].map((t, i) => (
                <div key={i} className="flex flex-col gap-6">
                  <p className="text-xl font-medium tracking-tight text-foreground leading-relaxed">&quot;{t.quote}&quot;</p>
                  <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-3">
                    <div className="h-px w-6 bg-border" />
                    {t.author}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="w-full max-w-4xl px-6 py-32 mx-auto">
          <motion.div {...fadeIn} className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tighter">Questions?</h2>
          </motion.div>

          <div className="flex flex-col gap-4">
            {[
              { q: "Is LoopLite completely free?", a: "Yes. LoopLite is a free, client-side application built to showcase premium UI/UX." },
              { q: "Where is my data stored?", a: "Everything is stored directly in your browser using local storage. If you clear your browser data, your habits will be reset." },
              { q: "Does it work offline?", a: "Absolutely. Once loaded or installed as a PWA, it works seamlessly without an internet connection." }
            ].map((faq, i) => (
              <motion.div {...fadeIn} transition={{ delay: i * 0.1 }} key={i}>
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 rounded-3xl bg-card border border-border/50 hover:bg-muted/30 transition-colors text-left"
                >
                  <span className="text-lg font-bold tracking-tight">{faq.q}</span>
                  <ArrowRight className={cn("h-5 w-5 text-muted-foreground transition-transform", activeFaq === i && "rotate-90")} />
                </button>
                {activeFaq === i && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="px-6 py-4 text-muted-foreground"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Massive CTA */}
        <section className="w-full py-40 text-center px-6">
          <motion.div {...fadeIn} className="max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">Ready to build your legacy?</h2>
            <p className="text-xl text-muted-foreground mb-12">Stop planning. Start executing.</p>
            <Link
              href="/dashboard"
              className="group flex h-16 items-center justify-center gap-3 rounded-full bg-foreground px-12 text-sm font-bold uppercase tracking-widest text-background transition-all hover:scale-110 active:scale-95 premium-shadow shadow-2xl"
            >
              Launch Workspace
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
            </Link>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-border bg-card py-16 text-center">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
             <Zap className="h-5 w-5" fill="currentColor" />
             <span className="font-bold tracking-tight">LoopLite</span>
          </div>
          <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">
            © 2026 LoopLite. A premium study in UI design.
          </p>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Twitter</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
