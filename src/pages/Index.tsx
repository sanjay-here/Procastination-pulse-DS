import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import ScoreForm from "@/components/ScoreForm";
import ScoreGauge from "@/components/ScoreGauge";
import Suggestions from "@/components/Suggestions";
import ScoreHistory from "@/components/ScoreHistory";
import Footer from "@/components/Footer";

interface FormData {
  studyHours: number;
  screenTime: number;
  sleepHours: number;
  socialMedia: number;
  tasksCompleted: number;
}

function calculateScore(data: FormData): number {
  let raw =
    data.screenTime * 3 +
    data.socialMedia * 2.5 -
    data.studyHours * 2 -
    data.tasksCompleted * 2;

  if (data.sleepHours < 6 || data.sleepHours > 8) {
    raw += 10;
  } else {
    raw -= 5;
  }

  const normalized = ((raw + 49) / (141 + 49)) * 100;
  return Math.round(Math.max(0, Math.min(100, normalized)));
}

const Index = () => {
  const [dark, setDark] = useState(false);
  const [result, setResult] = useState<{ score: number; data: FormData } | null>(null);
  const [history, setHistory] = useState<number[]>([]);
  const analyzerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const scrollToAnalyzer = () => {
    analyzerRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCalculate = (data: FormData) => {
    const score = calculateScore(data);
    setResult({ score, data });
    setHistory((prev) => [...prev.slice(-9), score]);
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300 flex flex-col">
      <Header dark={dark} onToggleDark={() => setDark(!dark)} onStartClick={scrollToAnalyzer} />

      <main className="flex-1">
        <HeroSection onStartClick={scrollToAnalyzer} />
        <HowItWorks />

        {/* Analyzer Section */}
        <section id="analyzer" ref={analyzerRef} className="py-16">
          <div className="container max-w-lg mx-auto px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                Analyze Your Day
              </h2>
              <p className="text-muted-foreground mt-2 text-sm">
                Fill in your daily habits to get your procrastination score.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card rounded-2xl shadow-lg shadow-primary/5 border border-border p-6 md:p-8"
            >
              <ScoreForm onCalculate={handleCalculate} />
            </motion.div>

            <AnimatePresence mode="wait">
              {result && (
                <motion.div
                  key={result.score + "-" + history.length}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="mt-8 bg-card rounded-2xl shadow-lg shadow-primary/5 border border-border p-6 md:p-8 space-y-8"
                >
                  <ScoreGauge score={result.score} />
                  <Suggestions
                    screenTime={result.data.screenTime}
                    sleepHours={result.data.sleepHours}
                    studyHours={result.data.studyHours}
                    tasksCompleted={result.data.tasksCompleted}
                  />
                  <ScoreHistory history={history} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
