import { Star, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Score } from "@shared/schema";

interface ScoreCardProps {
  score: Score;
  onView?: (score: Score) => void;
  onDownload?: (score: Score) => void;
}

export default function ScoreCard({ score, onView, onDownload }: ScoreCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "text-green-600 bg-green-50";
      case "intermediate":
        return "text-yellow-600 bg-yellow-50";
      case "advanced":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "Початковий";
      case "intermediate":
        return "Середній";
      case "advanced":
        return "Складний";
      default:
        return difficulty;
    }
  };

  return (
    <Card className="flex-none w-72 bg-white rounded-xl shadow-md card-hover border border-gray-200">
      <div className="relative">
        <img 
          src={score.imageUrl} 
          alt={`${score.title} партитура`}
          className="w-full h-40 object-cover rounded-t-xl"
          loading="lazy"
        />
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(score.difficulty)}`}>
          {getDifficultyLabel(score.difficulty)}
        </div>
      </div>
      
      <CardContent className="p-6">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{score.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{score.composer}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span className="font-medium">{score.voicing}</span>
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" />
              <span>{score.rating}/5</span>
            </div>
            <div className="flex items-center">
              <Eye className="w-4 h-4 text-gray-400 mr-1" />
              <span>{score.views.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="px-6 pb-6">
        <div className="flex space-x-2 w-full">
          <Button 
            onClick={() => onView?.(score)}
            className="flex-1 bg-purple-600 text-white hover:bg-purple-700 transition-colors"
          >
            Переглянути
          </Button>
          <Button 
            onClick={() => onDownload?.(score)}
            variant="outline"
            size="sm"
            className="px-4 border-gray-300 hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
