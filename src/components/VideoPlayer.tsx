import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Video {
  id: string;
  title: string;
  embedId: string;
}

interface VideoPlayerProps {
  videos: Video[];
  currentVideoIndex: number;
  onVideoChange: (index: number) => void;
}

const VideoPlayer = ({ videos, currentVideoIndex, onVideoChange }: VideoPlayerProps) => {
  const currentVideo = videos?.[currentVideoIndex];

  const nextVideo = () => {
    if (currentVideoIndex < videos.length - 1) {
      onVideoChange(currentVideoIndex + 1);
    }
  };

  const prevVideo = () => {
    if (currentVideoIndex > 0) {
      onVideoChange(currentVideoIndex - 1);
    }
  };

  // Show loading if no video or videos array is empty
  if (!videos || videos.length === 0 || !currentVideo) {
    return (
      <div className="w-full">
        <div className="aspect-video w-full bg-muted rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
            <p className="text-muted-foreground">ভিডিও লোড হচ্ছে...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Video Player */}
      <div className="relative w-full">
        <div className="aspect-video w-full bg-black rounded-lg overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${currentVideo.embedId}?autoplay=1&modestbranding=1&rel=0&showinfo=0&controls=1&disablekb=1&fs=1&iv_load_policy=3&cc_load_policy=0&start=0&end=0`}
            title={currentVideo.title}
            className="w-full h-full"
            allowFullScreen
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            style={{
              border: 'none',
              outline: 'none'
            }}
          />
        </div>
        
        {/* Navigation Controls */}
        <div className="flex justify-between items-center mt-4">
          <Button 
            variant="outline" 
            onClick={prevVideo}
            disabled={currentVideoIndex === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            পূর্ববর্তী
          </Button>
          
          <span className="text-sm text-muted-foreground">
            {currentVideoIndex + 1} / {videos.length}
          </span>
          
          <Button 
            variant="outline" 
            onClick={nextVideo}
            disabled={currentVideoIndex === videos.length - 1}
            className="flex items-center gap-2"
          >
            পরবর্তী
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Current Video Title */}
      <div className="mt-4 p-4 bg-muted rounded-lg">
        <h2 className="text-lg font-semibold">{currentVideo?.title}</h2>
      </div>
    </div>
  );
};

export default VideoPlayer;