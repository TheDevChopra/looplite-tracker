"use client";

import { useState, useEffect } from "react";

export interface Habit {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  completedDates: string[]; // ISO strings (YYYY-MM-DD)
  streakCount: number;
  longestStreak: number;
  color: string;
  isArchived?: boolean;
}

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedHabits = localStorage.getItem("loop-lite-habits");
    if (savedHabits) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHabits(JSON.parse(savedHabits));
      } catch (e) {
        console.error("Failed to parse habits", e);
      }
    }
    setLoading(false);
  }, []);

  const saveHabits = (newHabits: Habit[]) => {
    setHabits(newHabits);
    localStorage.setItem("loop-lite-habits", JSON.stringify(newHabits));
  };

  const addHabit = (habit: { title: string; description: string; color: string }) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      title: habit.title,
      description: habit.description,
      createdAt: new Date().toISOString(),
      completedDates: [],
      streakCount: 0,
      longestStreak: 0,
      color: habit.color,
      isArchived: false,
    };
    saveHabits([...habits, newHabit]);
  };

  const updateHabit = (id: string, updates: Partial<Habit>) => {
    saveHabits(habits.map(h => h.id === id ? { ...h, ...updates } : h));
  };

  const toggleHabit = (id: string) => {
    const today = new Date().toISOString().split("T")[0];
    const newHabits = habits.map((h) => {
      if (h.id === id) {
        const isCompletedToday = h.completedDates.includes(today);
        let newDates = [...h.completedDates];
        
        if (isCompletedToday) {
          newDates = newDates.filter(d => d !== today);
        } else {
          newDates.push(today);
        }

        // Calculate streak
        newDates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
        let streak = 0;
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const formattedYesterday = yesterday.toISOString().split("T")[0];

        if (newDates.includes(today) || newDates.includes(formattedYesterday)) {
            const checkDate = newDates.includes(today) ? new Date() : yesterday;
            while (true) {
                const dateStr = checkDate.toISOString().split("T")[0];
                if (newDates.includes(dateStr)) {
                    streak++;
                    checkDate.setDate(checkDate.getDate() - 1);
                } else {
                    break;
                }
            }
        }

        const longestStreak = Math.max(h.longestStreak || 0, streak);

        return { ...h, completedDates: newDates, streakCount: streak, longestStreak };
      }
      return h;
    });
    saveHabits(newHabits);
  };

  const deleteHabit = (id: string) => {
    saveHabits(habits.filter(h => h.id !== id));
  };

  const reorderHabits = (newHabits: Habit[]) => {
    saveHabits(newHabits);
  };

  const archiveHabit = (id: string) => {
    updateHabit(id, { isArchived: true });
  };

  const getTodayProgress = () => {
    const activeHabits = habits.filter(h => !h.isArchived);
    if (activeHabits.length === 0) return 0;
    const today = new Date().toISOString().split("T")[0];
    const completedToday = activeHabits.filter(h => h.completedDates.includes(today)).length;
    return Math.round((completedToday / activeHabits.length) * 100);
  };

  return { habits, loading, addHabit, updateHabit, toggleHabit, deleteHabit, reorderHabits, archiveHabit, getTodayProgress };
}
