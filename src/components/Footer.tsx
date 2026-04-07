import { Brain, Github, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card/50 mt-20">
    <div className="container max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">ProcrastiScore</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Understand your productivity patterns. Build better habits, one score at a time.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm text-foreground">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#features" className="hover:text-foreground transition-colors">Features</a></li>
            <li><a href="#analyzer" className="hover:text-foreground transition-colors">Analyzer</a></li>
            <li><a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-display font-semibold text-sm text-foreground">Connect</h4>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border mt-8 pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ProcrastiScore. Built to fight procrastination.
      </div>
    </div>
  </footer>
);

export default Footer;
