import { Topic } from "@/data/learningData";
import { GlassCard } from "@/components/ui/glass-card";
import { Play } from "lucide-react";

interface TopicCardProps {
  topic: Topic;
  onClick: () => void;
}

export const TopicCard = ({ topic, onClick }: TopicCardProps) => {
  return (
    <GlassCard
      hover
      variant="default"
      onClick={onClick}
      className="overflow-hidden group"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={topic.imageUrl}
          alt={topic.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        {topic.videoUrl && (
          <div className="absolute top-3 right-3 p-2 bg-primary/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Play className="w-4 h-4 text-primary-foreground" />
          </div>
        )}
      </div>
      <div className="p-5">
        <h4 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
          {topic.title}
        </h4>
        <p className="text-muted-foreground text-sm line-clamp-2">
          {topic.description}
        </p>
      </div>
    </GlassCard>
  );
};
