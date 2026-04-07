import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, Zap, BarChart3, Target } from "lucide-react";

interface HeroSectionProps {
  onStartClick: () => void;
}

const features = [
  { icon: Zap, title: "Instant Analysis", desc: "Get your score in seconds" },
  { icon: BarChart3, title: "Track Progress", desc: "Visualize improvement over time" },
  { icon: Target, title: "Actionable Tips", desc: "Personalized suggestions" },
];

const HeroSection = ({ onStartClick }: HeroSectionProps) => (
  <section className="relative overflow-hidden">
    {/* Background decorative elements */}
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
    </div>

    <div className="container max-w-6xl mx-auto px-4 py-20 md:py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 bg-accent text-accent-foreground text-xs font-semibold px-4 py-1.5 rounded-full mb-6"
        >
          <Zap className="w-3.5 h-3.5" />
          Free Productivity Tool
        </motion.div>

        <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground tracking-tight leading-[1.1]">
          How much do you
          <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            procrastinate?
          </span>
        </h1>

        <p className="text-muted-foreground mt-5 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
          Input your daily habits and get an instant procrastination score with personalized tips to boost your productivity.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <Button
            size="lg"
            onClick={onStartClick}
            className="font-display font-semibold text-base h-12 px-8 rounded-xl"
          >
            Analyze Now
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onStartClick}
            className="font-display font-medium text-base h-12 px-8 rounded-xl"
          >
            Learn More
            <ArrowDown className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </motion.div>

      {/* Feature cards */}
      <div id="features" className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20 max-w-3xl mx-auto">
        {features.map((feat, i) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
            className="bg-card border border-border rounded-xl p-5 text-center hover:shadow-lg hover:shadow-primary/5 transition-shadow"
          >
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mx-auto mb-3">
              <feat.icon className="w-5 h-5 text-accent-foreground" />
            </div>
            <h3 className="font-display font-semibold text-sm text-foreground">{feat.title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{feat.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HeroSection;
