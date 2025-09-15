import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";

interface Video {
  id: string;
  title: string;
  embedId: string;
}

interface VideoListProps {
  videos: Video[];
  currentVideoIndex: number;
  onVideoSelect: (index: number) => void;
}

const VideoList = ({ videos, currentVideoIndex, onVideoSelect }: VideoListProps) => {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold text-lg mb-4">Playlist</h3>
      {videos.map((video, index) => (
        <Card 
          key={video.id}
          className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
            index === currentVideoIndex ? 'ring-2 ring-youtube-red bg-youtube-light-gray' : 'hover:bg-muted'
          }`}
          onClick={() => onVideoSelect(index)}
        >
          <CardContent className="p-3">
            <div className="flex items-center gap-3">
              <div className="relative flex-shrink-0">
                <img 
                  src={`https://img.youtube.com/vi/${video.embedId}/mqdefault.jpg`}
                  alt={video.title}
                  className="w-24 h-16 object-cover rounded"
                />
                <div className="absolute inset-0 bg-black/20 rounded flex items-center justify-center">
                  <Play className={`h-4 w-4 ${index === currentVideoIndex ? 'text-youtube-red' : 'text-white'} fill-current`} />
                </div>
                <div className="absolute top-1 left-1 bg-black/80 text-white text-xs px-1 rounded">
                  {index + 1}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className={`text-sm font-medium line-clamp-2 ${
                  index === currentVideoIndex ? 'text-youtube-red' : 'text-foreground'
                }`}>
                  {video.title}
                </h4>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default VideoList;