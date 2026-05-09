"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { 
    format, 
    eachDayOfInterval, 
    subDays, 
    startOfToday,
    startOfWeek
} from "date-fns";

interface HeatmapProps {
  completedDates: string[];
  color: string;
}

export function Heatmap({ completedDates, color }: HeatmapProps) {
  const days = useMemo(() => {
    const today = startOfToday();
    const startDate = subDays(today, 365);
    const allDays = eachDayOfInterval({ start: startDate, end: today });
    
    return allDays.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      const count = completedDates.filter(d => d === dateStr).length;
      return {
        date: day,
        count,
        level: count > 0 ? Math.min(count, 4) : 0,
      };
    });
  }, [completedDates]);

  // Group days by week
  const weeks = useMemo(() => {
      const result = [];
      let currentWeek = [];
      
      // Ensure we start from a Sunday to align the grid
      const firstDay = days[0].date;
      const emptyDaysPrefix = startOfWeek(firstDay).getTime() !== firstDay.getTime() 
        ? eachDayOfInterval({ start: startOfWeek(firstDay), end: subDays(firstDay, 1) })
        : [];
      
      const paddedDays = [
          ...emptyDaysPrefix.map(d => ({ date: d, count: 0, level: -1 })),
          ...days
      ];

      for (let i = 0; i < paddedDays.length; i++) {
          currentWeek.push(paddedDays[i]);
          if (currentWeek.length === 7) {
              result.push(currentWeek);
              currentWeek = [];
          }
      }
      if (currentWeek.length > 0) result.push(currentWeek);
      return result;
  }, [days]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-[3px]">
        {weeks.map((week, weekIdx) => (
          <div key={weekIdx} className="flex flex-col gap-[3px]">
            {week.map((day, dayIdx) => (
              <div
                key={`${weekIdx}-${dayIdx}`}
                className={cn(
                  "h-[10px] w-[10px] rounded-[2px]",
                  day.level === -1 ? "opacity-0" : 
                  day.level === 0 ? "bg-muted/30" : ""
                )}
                style={{ 
                    backgroundColor: day.level > 0 ? color : undefined,
                    opacity: day.level > 0 ? 0.2 + (day.level * 0.2) : undefined
                }}
                title={day.level === -1 ? "" : `${format(day.date, "MMM d, yyyy")}: ${day.count > 0 ? "Done" : "Missed"}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-between text-[10px] text-muted-foreground font-medium uppercase tracking-wider">
          <span>{format(subDays(startOfToday(), 365), "MMM yyyy")}</span>
          <span>Today</span>
      </div>
    </div>
  );
}
