import { Category } from "@/data/learningData";
import { GlassCard } from "@/components/ui/glass-card";
import { Atom, Cpu, Rocket, Landmark, Wrench } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Atom,
  Cpu,
  Rocket,
  Landmark,
  Wrench
};

interface CategoryCardProps {
  category: Category;
  onClick: () => void;
}

export const CategoryCard = ({ category, onClick }: CategoryCardProps) => {
  const Icon = iconMap[category.icon] || Atom;

  return (
    <GlassCard
      hover
      variant="elevated"
      onClick={onClick}
      className={`p-6 group bg-gradient-to-br ${category.color}`}
    >
      <div className="flex flex-col h-full">
        <div className="mb-4 p-3 w-fit rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
          <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {category.name}
        </h3>
        <p className="text-muted-foreground text-sm flex-grow leading-relaxed">
          {category.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            {category.topicCount} topics
          </span>
          <span className="text-primary text-sm font-medium opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
            Explore →
          </span>
        </div>
      </div>
    </GlassCard>
  );
};
