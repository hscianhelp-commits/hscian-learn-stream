import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import VideoPlayer from "@/components/VideoPlayer";
import VideoList from "@/components/VideoList";
import { subjects } from "@/data/videoData";

interface PlaylistPageProps {
  onLogout: () => void;
}

const PlaylistPage = ({ onLogout }: PlaylistPageProps) => {
  const { subject } = useParams();
  const navigate = useNavigate();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Reset scroll position when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [subject]);

  // Convert URL parameter to subject key (handle Bengali URLs)
  const getSubjectKey = (subjectParam: string) => {
    if (!subjectParam) return null;
    
    // Handle URL encoded Bengali subjects
    const decodedSubject = decodeURIComponent(subjectParam);
    
    // Map Bengali names to English keys
    const subjectMap: Record<string, string> = {
      "বাংলা_১ম_পত্র": "bangla_1st_paper",
      "বাংলা_২য়_পত্র": "bangla_2nd_paper",
      "english_1st_paper": "english_1st_paper",
      "english_2nd_paper": "english_2nd_paper",
      "ict": "ict",
      "পদার্থবিজ্ঞান_১ম_পত্র": "physics_1st_paper",
      "পদার্থবিজ্ঞান_২য়_পত্র": "physics_2nd_paper",
      "রসায়ন_১ম_পত্র": "chemistry_1st_paper",
      "রসায়ন_২য়_পত্র": "chemistry_2nd_paper",
      "জীববিজ্ঞান_১ম_পত্র": "biology_1st_paper",
      "জীববিজ্ঞান_২য়_পত্র": "biology_2nd_paper",
      "উচ্চতর_গণিত_১ম_পত্র": "higher_math_1st_paper",
      "উচ্চতর_গণিত_২য়_পত্র": "higher_math_2nd_paper",
      "পরিসংখ্যান_১ম_পত্র": "statistics_1st_paper",
      "পরিসংখ্যান_২য়_পত্র": "statistics_2nd_paper",
      "অর্থনীতি_১ম_পত্র": "economics_1st_paper",
      "অর্থনীতি_২য়_পত্র": "economics_2nd_paper",
      "পৌরনীতি_১ম_পত্র": "civics_1st_paper",
      "পৌরনীতি_২য়_পত্র": "civics_2nd_paper",
      "হিসাববিজ্ঞান_১ম_পত্র": "accounting_1st_paper",
      "হিসাববিজ্ঞান_২য়_পত্র": "accounting_2nd_paper",
      "ব্যবস্থাপনা_১ম_পত্র": "management_1st_paper",
      "ব্যবস্থাপনা_২য়_পত্র": "management_2nd_paper",
      "ফিন্যান্স_১ম_পত্র": "finance_1st_paper",
      "ফিন্যান্স_২য়_পত্র": "finance_2nd_paper",
      "মার্কেটিং_১ম_পত্র": "marketing_1st_paper",
      "মার্কেটিং_২য়_পত্র": "marketing_2nd_paper"
    };
    
    return subjectMap[decodedSubject] || subjectParam;
  };

  // Get videos from data file
  const subjectKey = subject ? getSubjectKey(subject) : null;
  const subjectData = subjectKey ? subjects[subjectKey] : null;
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
          <div className="flex items-center gap-3 mb-4">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              ব্যাক
            </Button>
          </div>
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