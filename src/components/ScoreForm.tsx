import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen, Monitor, Moon, Smartphone, CheckSquare } from "lucide-react";

interface FormData {
  studyHours: number;
  screenTime: number;
  sleepHours: number;
  socialMedia: number;
  tasksCompleted: number;
}

interface ScoreFormProps {
  onCalculate: (data: FormData) => void;
}

const fields = [
  { key: "studyHours" as const, label: "Study Hours", icon: BookOpen, max: 24 },
  { key: "screenTime" as const, label: "Screen Time", icon: Monitor, max: 24 },
  { key: "sleepHours" as const, label: "Sleep Hours", icon: Moon, max: 24 },
  { key: "socialMedia" as const, label: "Social Media", icon: Smartphone, max: 24 },
  { key: "tasksCompleted" as const, label: "Tasks Completed", icon: CheckSquare, max: 20 },
];

const ScoreForm = ({ onCalculate }: ScoreFormProps) => {
  const [data, setData] = useState<FormData>({
    studyHours: 0,
    screenTime: 0,
    sleepHours: 7,
    socialMedia: 0,
    tasksCompleted: 0,
  });

  const handleChange = (key: keyof FormData, value: string) => {
    const num = Math.max(0, Number(value));
    const field = fields.find((f) => f.key === key);
    setData((prev) => ({ ...prev, [key]: Math.min(num, field?.max ?? 24) }));
  };

  return (
    <div className="space-y-5">
      {fields.map(({ key, label, icon: Icon, max }) => (
        <div key={key} className="space-y-1.5">
          <Label htmlFor={key} className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Icon className="w-4 h-4 text-muted-foreground" />
            {label}
            <span className="text-xs text-muted-foreground ml-auto">0–{max}</span>
          </Label>
          <Input
            id={key}
            type="number"
            min={0}
            max={max}
            value={data[key]}
            onChange={(e) => handleChange(key, e.target.value)}
            className="bg-secondary/50 border-border focus:ring-2 focus:ring-primary/30"
          />
        </div>
      ))}
      <Button
        onClick={() => onCalculate(data)}
        className="w-full mt-4 font-display font-semibold text-base h-12"
        size="lg"
      >
        Calculate Score
      </Button>
    </div>
  );
};

export default ScoreForm;
