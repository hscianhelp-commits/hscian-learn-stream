import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Play } from "lucide-react";

interface PlaylistCardProps {
  title: string;
  thumbnail: string;
  videoCount?: number;
}

const PlaylistCard = ({ title, thumbnail, videoCount = 10 }: PlaylistCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    const route = "/" + title.replace(/ /g, "_").replace(/'/g, "");
    navigate(route);
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02] group"
      onClick={handleClick}
    >
      <CardContent className="p-0">
        <div className="relative">
          <img 
            src={thumbnail} 
            alt={title}
            className="w-full aspect-video object-cover rounded-t-lg"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-200 rounded-t-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="bg-black/70 rounded-full p-3">
              <Play className="h-6 w-6 text-white fill-white" />
            </div>
          </div>
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {videoCount} videos
          </div>
        </div>
        <div className="p-3">
          <h3 className="font-medium text-sm line-clamp-2 text-foreground group-hover:text-youtube-red transition-colors">
            {title}
          </h3>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlaylistCard;