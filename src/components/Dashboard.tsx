import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories, getTopicsByCategory, Topic } from "@/data/learningData";
import { CategoryCard } from "@/components/CategoryCard";
import { TopicCard } from "@/components/TopicCard";
import { TopicModal } from "@/components/TopicModal";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowLeft, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export const Dashboard = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const currentTopics = selectedCategory 
    ? getTopicsByCategory(selectedCategory)
    : [];

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedCategoryData = categories.find(c => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Floating decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-20 w-96 h-96 bg-chart-2/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-6 border-b border-border/30 bg-card/30 backdrop-blur-sm">
        <nav className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => selectedCategory ? setSelectedCategory(null) : navigate("/")}
              className="hover:bg-card/50"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <span className="text-lg font-bold text-foreground">EduVerse</span>
            </div>
          </div>
          
          <GlassCard variant="subtle" className="hidden md:flex items-center gap-2 px-4 py-2">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-0 bg-transparent focus-visible:ring-0 w-48 text-sm"
            />
          </GlassCard>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {!selectedCategory ? (
            <>
              {/* Categories View */}
              <div className="mb-12 text-center">
                <h1 className="text-4xl font-bold text-foreground mb-4">
                  Learning Dashboard
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Choose a category to begin your learning journey. Each category contains 
                  carefully curated topics with interactive content.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCategories.map((category, idx) => (
                  <div
                    key={category.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <CategoryCard
                      category={category}
                      onClick={() => setSelectedCategory(category.id)}
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Topics View */}
              <div className="mb-12">
                <GlassCard variant="subtle" className="inline-block px-4 py-2 mb-4">
                  <span className="text-sm font-medium text-primary">
                    {selectedCategoryData?.name}
                  </span>
                </GlassCard>
                <h1 className="text-4xl font-bold text-foreground mb-4">
                  Explore {selectedCategoryData?.name}
                </h1>
                <p className="text-muted-foreground max-w-2xl">
                  {selectedCategoryData?.description}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {currentTopics.map((topic, idx) => (
                  <div
                    key={topic.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <TopicCard
                      topic={topic}
                      onClick={() => setSelectedTopic(topic)}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Topic Modal */}
      <TopicModal
        topic={selectedTopic}
        open={!!selectedTopic}
        onClose={() => setSelectedTopic(null)}
      />
    </div>
  );
};
