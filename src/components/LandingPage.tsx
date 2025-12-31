import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { SEO } from "@/components/SEO";
import { Sparkles, BookOpen, Rocket } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.png";

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <SEO />
      <div className="min-h-screen bg-gradient-to-br from-background via-accent/30 to-background overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-chart-3/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xl font-bold text-foreground">EduVerse</span>
          </div>
          <GlassCard variant="subtle" className="px-4 py-2">
            <span className="text-sm text-muted-foreground">Interactive Learning Portal</span>
          </GlassCard>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-12 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <GlassCard variant="subtle" className="inline-flex items-center gap-2 px-4 py-2">
                <Rocket className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Explore. Learn. Discover.</span>
              </GlassCard>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Your Gateway to
                <span className="block bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
                  Interactive Learning
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Dive into a world of knowledge across Science, Technology, Space, History, and Engineering. 
                Experience education like never before with our beautifully crafted learning modules.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => navigate("/dashboard")}
                className="gap-2 px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <BookOpen className="w-5 h-5" />
                Enter Learning Space
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="gap-2 px-8 py-6 text-lg bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80"
              >
                <Sparkles className="w-5 h-5" />
                View Categories
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {[
                { value: "5", label: "Categories" },
                { value: "20+", label: "Topics" },
                { value: "∞", label: "Knowledge" }
              ].map((stat, idx) => (
                <GlassCard key={idx} variant="subtle" className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-chart-2/20 rounded-3xl blur-2xl" />
            <GlassCard variant="elevated" className="relative p-4">
              <img
                src={heroIllustration}
                alt="EduVerse Learning Illustration"
                className="w-full h-auto rounded-xl"
              />
            </GlassCard>
            
            {/* Floating badges */}
            <GlassCard
              variant="elevated"
              className="absolute -top-4 -right-4 p-3 animate-bounce"
              style={{ animationDuration: "3s" }}
            >
              <span className="text-2xl">🔬</span>
            </GlassCard>
            <GlassCard
              variant="elevated"
              className="absolute -bottom-4 -left-4 p-3 animate-bounce"
              style={{ animationDuration: "2.5s", animationDelay: "0.5s" }}
            >
              <span className="text-2xl">🚀</span>
            </GlassCard>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-border/30">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>EduVerse © 2025 — Interactive Learning Experience Portal</p>
        </div>
      </footer>
    </div>
    </>
  );
};
