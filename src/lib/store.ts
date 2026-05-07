"use client";

import { useState, useEffect } from "react";

export interface Loop {
  id: string;
  title: string;
  description?: string;
  color: string;
  streak: number;
  history: string[]; // ISO strings of completion dates
  createdAt: string;
}

export function useLoops() {
  const [loops, setLoops] = useState<Loop[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedLoops = localStorage.getItem("loop-lite-data");
    if (savedLoops) {
      try {
        setLoops(JSON.parse(savedLoops));
      } catch (e) {
        console.error("Failed to parse loops from localStorage", e);
      }
    }
    setLoading(false);
  }, []);

  const saveLoops = (newLoops: Loop[]) => {
    setLoops(newLoops);
    localStorage.setItem("loop-lite-data", JSON.stringify(newLoops));
  };

  const addLoop = (loop: Omit<Loop, "id" | "streak" | "history" | "createdAt">) => {
    const newLoop: Loop = {
      ...loop,
      id: crypto.randomUUID(),
      streak: 0,
      history: [],
      createdAt: new Date().toISOString(),
    };
    saveLoops([...loops, newLoop]);
  };

  const toggleLoop = (id: string) => {
    const today = new Date().toISOString().split("T")[0];
    const newLoops = loops.map((loop) => {
      if (loop.id === id) {
        const isCompletedToday = loop.history.some(date => date.startsWith(today));
        let newHistory = [...loop.history];
        
        if (isCompletedToday) {
          newHistory = newHistory.filter(date => !date.startsWith(today));
        } else {
          newHistory.push(new Date().toISOString());
        }

        // Calculate streak (simple version)
        // In a real app, this would be more complex to check daily gaps
        return { ...loop, history: newHistory, streak: newHistory.length };
      }
      return loop;
    });
    saveLoops(newLoops);
  };

  const deleteLoop = (id: string) => {
    saveLoops(loops.filter(l => l.id !== id));
  };

  return { loops, loading, addLoop, toggleLoop, deleteLoop };
}
