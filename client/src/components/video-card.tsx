import { Play, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { Video } from "@shared/schema";

interface VideoCardProps {
  video: Video;
  onPlay?: (video: Video) => void;
}

export default function VideoCard({ video, onPlay }: VideoCardProps) {
  return (
    <Card className="flex-none w-80 bg-white rounded-xl shadow-md card-hover border border-gray-200">
      <div className="relative">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title}
          className="w-full h-48 object-cover rounded-t-xl"
          loading="lazy"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
          {video.duration}
        </div>
      </div>
      
      <CardContent className="p-6">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{video.performer}</p>
        <div className="flex items-center text-sm text-gray-500">
          <Eye className="w-4 h-4 mr-1" />
          <span>{video.views.toLocaleString()} переглядів</span>
        </div>
      </CardContent>
      
      <CardFooter className="px-6 pb-6">
        <Button 
          onClick={() => onPlay?.(video)}
          className="w-full bg-purple-600 text-white hover:bg-purple-700 transition-colors"
        >
          <Play className="w-4 h-4 mr-2" />
          Переглянути
        </Button>
      </CardFooter>
    </Card>
  );
}
