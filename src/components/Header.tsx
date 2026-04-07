import { Moon, Sun, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  dark: boolean;
  onToggleDark: () => void;
  onStartClick: () => void;
}

const Header = ({ dark, onToggleDark, onStartClick }: HeaderProps) => (
  <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
    <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
          <Brain className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="font-display font-bold text-lg text-foreground tracking-tight">
          ProcrastiScore
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
        <a href="#features" className="hover:text-foreground transition-colors">Features</a>
        <a href="#analyzer" className="hover:text-foreground transition-colors">Analyzer</a>
        <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
      </nav>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleDark}
          aria-label="Toggle dark mode"
          className="text-muted-foreground hover:text-foreground"
        >
          {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>
        <Button size="sm" onClick={onStartClick} className="font-display font-semibold hidden sm:inline-flex">
          Get Started
        </Button>
      </div>
    </div>
  </header>
);

export default Header;
