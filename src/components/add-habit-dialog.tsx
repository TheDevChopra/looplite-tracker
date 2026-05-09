"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface AddHabitDialogProps {
  onAdd: (habit: { title: string; description: string; color: string }) => void;
  trigger?: React.ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const COLORS = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Emerald", value: "#10b981" },
  { name: "Black", value: "#000000" },
];

export function AddHabitDialog({ onAdd, trigger, open: controlledOpen, onOpenChange: setControlledOpen }: AddHabitDialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;
  const setOpen = setControlledOpen !== undefined ? setControlledOpen : setUncontrolledOpen;
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(COLORS[0].value);
  const [errors, setErrors] = useState<{ title?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) {
        setErrors({ title: "Title is required" });
        return;
    }
    onAdd({ title, description, color });
    toast.success(`Habit "${title}" created!`);
    setTitle("");
    setDescription("");
    setColor(COLORS[0].value);
    setErrors({});
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        trigger || (
            <Button variant="outline" className="rounded-full gap-2 premium-shadow">
                <Plus className="h-4 w-4" />
                New Habit
            </Button>
        )
      } />
      <DialogContent className="sm:max-w-[425px] rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold tracking-tight">Add New Habit</DialogTitle>
          <DialogDescription>
            Build consistency by adding a small daily task.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Title</Label>
            <Input
              id="title"
              placeholder="e.g. Read 10 pages"
              value={title}
              onChange={(e) => {
                  setTitle(e.target.value);
                  if (e.target.value) setErrors({});
              }}
              className={cn("rounded-2xl h-12", errors.title && "border-destructive focus-visible:ring-destructive/20")}
              autoFocus
            />
            {errors.title && <p className="text-xs text-destructive font-medium">{errors.title}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Description (Optional)</Label>
            <Input
              id="description"
              placeholder="Why is this important?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-2xl h-12"
            />
          </div>
          <div className="space-y-3">
            <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Accent Color</Label>
            <div className="flex gap-3">
              {COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  aria-label={`Select ${c.name} color`}
                  onClick={() => setColor(c.value)}
                  className={cn(
                    "h-8 w-8 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    color === c.value ? "ring-2 ring-black ring-offset-2 dark:ring-white dark:ring-offset-black scale-110" : "opacity-70 hover:opacity-100 hover:scale-105"
                  )}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </div>
          </div>
          <DialogFooter className="pt-4">
            <Button type="submit" className="w-full h-12 rounded-2xl text-base font-semibold">Create Habit</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
