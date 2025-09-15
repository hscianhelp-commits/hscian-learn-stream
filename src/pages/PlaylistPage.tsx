import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import VideoPlayer from "@/components/VideoPlayer";
import VideoList from "@/components/VideoList";
import { subjects } from "@/data/videoData";

interface PlaylistPageProps {
  onLogout: () => void;
}

const PlaylistPage = ({ onLogout }: PlaylistPageProps) => {
  const { subject } = useParams();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Reset scroll position when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [subject]);

  // Get videos from data file
  const subjectData = subject ? subjects[subject] : null;
  const videos = subjectData?.videos || [];
  const subjectName = subjectData?.name || "";

  const handleVideoChange = (index: number) => {
    setCurrentVideoIndex(index);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onLogout={onLogout} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">{subjectName}</h1>
          <p className="text-muted-foreground">সর্বমোট {videos.length}টি ভিডিও</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Player - Takes 2/3 width on desktop */}
          <div className="lg:col-span-2">
            <VideoPlayer 
              videos={videos}
              currentVideoIndex={currentVideoIndex}
              onVideoChange={handleVideoChange}
            />
          </div>
          
          {/* Video List - Takes 1/3 width on desktop */}
          <div className="lg:col-span-1">
            <VideoList 
              videos={videos}
              currentVideoIndex={currentVideoIndex}
              onVideoSelect={handleVideoChange}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default PlaylistPage;