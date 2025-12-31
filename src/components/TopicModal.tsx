import { Topic, getCategoryById } from "@/data/learningData";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Play, BookOpen } from "lucide-react";

interface TopicModalProps {
  topic: Topic | null;
  open: boolean;
  onClose: () => void;
}

export const TopicModal = ({ topic, open, onClose }: TopicModalProps) => {
  if (!topic) return null;

  const category = getCategoryById(topic.categoryId);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-xl border-border/50">
        <div className="relative h-56 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-lg">
          <img
            src={topic.imageUrl}
            alt={topic.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
          {category && (
            <Badge className="absolute top-4 left-4 bg-primary/90 text-primary-foreground">
              {category.name}
            </Badge>
          )}
        </div>
        
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            {topic.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <p className="text-muted-foreground leading-relaxed">
            {topic.description}
          </p>
          
          <div className="p-4 bg-muted/30 rounded-lg border border-border/30">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-primary" />
              <span className="font-medium text-foreground">Content Overview</span>
            </div>
            <p className="text-foreground/80 leading-relaxed">
              {topic.content}
            </p>
          </div>

          {topic.videoUrl && (
            <Button className="w-full gap-2" variant="default">
              <Play className="w-4 h-4" />
              Watch Video Lesson
              <ExternalLink className="w-4 h-4 ml-auto" />
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
