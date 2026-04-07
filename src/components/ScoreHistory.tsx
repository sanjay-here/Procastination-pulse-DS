import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from "recharts";

interface ScoreHistoryProps {
  history: number[];
}

const getColor = (score: number) => {
  if (score <= 30) return "hsl(152, 69%, 45%)";
  if (score <= 60) return "hsl(38, 92%, 50%)";
  return "hsl(0, 84%, 60%)";
};

const ScoreHistory = ({ history }: ScoreHistoryProps) => {
  if (history.length === 0) return null;

  const data = history.map((score, i) => ({
    name: `#${i + 1}`,
    score,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      className="space-y-3"
    >
      <h3 className="font-display font-semibold text-foreground">Score History</h3>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "hsl(220, 10%, 45%)" }} axisLine={false} tickLine={false} />
            <Bar dataKey="score" radius={[6, 6, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={getColor(entry.score)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ScoreHistory;
