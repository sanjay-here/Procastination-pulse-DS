import { motion } from "framer-motion";
import { ClipboardList, Calculator, Lightbulb } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Input Your Habits", desc: "Enter daily stats like study hours, screen time, sleep, and tasks completed." },
  { icon: Calculator, title: "Get Your Score", desc: "Our algorithm calculates a procrastination score from 0 to 100 instantly." },
  { icon: Lightbulb, title: "Improve Daily", desc: "Follow personalized suggestions and track your progress over time." },
];

const HowItWorks = () => (
  <section id="how-it-works" className="py-16">
    <div className="container max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">How It Works</h2>
        <p className="text-muted-foreground mt-2 text-sm">Three simple steps to understanding your productivity.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <step.icon className="w-6 h-6 text-primary" />
            </div>
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-[10px] font-bold text-primary bg-accent px-2 py-0.5 rounded-full">
              Step {i + 1}
            </span>
            <h3 className="font-display font-semibold text-foreground mt-1">{step.title}</h3>
            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;
