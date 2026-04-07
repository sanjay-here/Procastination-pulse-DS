import { motion } from "framer-motion";
import { TrendingDown, Moon, BookOpen, ListChecks } from "lucide-react";

interface SuggestionsProps {
  screenTime: number;
  sleepHours: number;
  studyHours: number;
  tasksCompleted: number;
}

const Suggestions = ({ screenTime, sleepHours, studyHours, tasksCompleted }: SuggestionsProps) => {
  const tips = [
    { show: screenTime > 4, icon: TrendingDown, text: "Reduce screen time — try limiting to under 4 hours" },
    { show: sleepHours < 6 || sleepHours > 8, icon: Moon, text: "Aim for 6–8 hours of sleep for optimal performance" },
    { show: studyHours < 3, icon: BookOpen, text: "Increase study hours to at least 3 per day" },
    { show: tasksCompleted < 5, icon: ListChecks, text: "Try completing at least 5 tasks daily" },
  ].filter((t) => t.show);

  if (tips.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="space-y-3"
    >
      <h3 className="font-display font-semibold text-foreground">Suggestions</h3>
      <ul className="space-y-2">
        {tips.map((tip, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1 + i * 0.1 }}
            className="flex items-start gap-3 text-sm text-muted-foreground bg-secondary/50 rounded-lg p-3"
          >
            <tip.icon className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
            {tip.text}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default Suggestions;
