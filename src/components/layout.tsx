import { Link, useLocation } from "wouter";
import { LucideHistory, LucideSparkles } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary/20 selection:text-primary-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <img 
              src="/kadakareer-logo.png" 
              alt="KadaKareer" 
              className="h-12 w-auto"
            />
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/quiz"
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location.startsWith("/quiz") ? "text-primary" : "text-muted-foreground"}`}
            >
              <LucideSparkles className="h-4 w-4" />
              Career Quiz
            </Link>
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-primary ${location === "/" || location.startsWith("/?") ? "text-primary" : "text-muted-foreground"}`}
            >
              Roadmap
            </Link>
            <Link
              href="/history"
              className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${location.startsWith("/history") || location.startsWith("/analysis") ? "text-primary" : "text-muted-foreground"}`}
            >
              <LucideHistory className="h-4 w-4" />
              Saved
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>
      
      <footer className="mt-auto py-8 border-t border-border/50">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>KadaKareer Skill Gap Analyzer</p>
          <p className="mt-1 opacity-70">Your future is possible.</p>
        </div>
      </footer>
    </div>
  );
}
