import { useState } from "react";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import PlaylistCard from "@/components/PlaylistCard";
import { subjects } from "@/data/videoData";
import bangla1Img from "@/assets/bangla1.jpg";
import physicsImg from "@/assets/physics.jpg";
import chemistryImg from "@/assets/chemistry.jpg";
import mathImg from "@/assets/math.jpg";
import englishImg from "@/assets/english.jpg";

interface HomeProps {
  onLogout: () => void;
}

// Sample playlist data - in a real app this would come from an API
const PLAYLISTS = [
  { title: "Bangla 1st Paper", thumbnail: bangla1Img },
  { title: "Bangla 2nd Paper", thumbnail: bangla1Img },
  { title: "English 1st Paper", thumbnail: englishImg },
  { title: "English 2nd Paper", thumbnail: englishImg },
  { title: "ICT", thumbnail: "https://i.postimg.cc/qqNpWKr8/ict.jpg" },
  { title: "Physics 1st Paper", thumbnail: physicsImg },
  { title: "Physics 2nd Paper", thumbnail: physicsImg },
  { title: "Chemistry 1st Paper", thumbnail: chemistryImg },
  { title: "Chemistry 2nd Paper", thumbnail: chemistryImg },
  { title: "Biology 1st Paper", thumbnail: "https://i.postimg.cc/BQ4dJQmy/biology1.jpg" },
  { title: "Biology 2nd Paper", thumbnail: "https://i.postimg.cc/GpDvRfCd/biology2.jpg" },
  { title: "Higher Math 1st Paper", thumbnail: mathImg },
  { title: "Higher Math 2nd Paper", thumbnail: mathImg },
  { title: "Statistics 1st Paper", thumbnail: mathImg },
  { title: "Statistics 2nd Paper", thumbnail: mathImg },
  { title: "Economics 1st Paper", thumbnail: "https://i.postimg.cc/L8J5Px0G/eco1.jpg" },
  { title: "Economics 2nd Paper", thumbnail: "https://i.postimg.cc/4xC7rZqN/eco2.jpg" },
  { title: "Civics 1st Paper", thumbnail: "https://i.postimg.cc/W4Xp8Y1b/civics1.jpg" },
  { title: "Civics 2nd Paper", thumbnail: "https://i.postimg.cc/RZkpd4K5/civics2.jpg" },
  { title: "Islamic History 1st Paper", thumbnail: "https://i.postimg.cc/Y9sKjL3z/islamic1.jpg" },
  { title: "Islamic History 2nd Paper", thumbnail: "https://i.postimg.cc/tJ5vQ8Cm/islamic2.jpg" },
  { title: "History 1st Paper", thumbnail: "https://i.postimg.cc/zvK9b2t7/history1.jpg" },
  { title: "History 2nd Paper", thumbnail: "https://i.postimg.cc/X7Nh5WPj/history2.jpg" },
  { title: "Geography 1st Paper", thumbnail: "https://i.postimg.cc/D0X5JqN9/geo1.jpg" },
  { title: "Geography 2nd Paper", thumbnail: "https://i.postimg.cc/5t7HY3Bd/geo2.jpg" },
  { title: "Psychology 1st Paper", thumbnail: "https://i.postimg.cc/kg6Nw8r9/psych1.jpg" },
  { title: "Psychology 2nd Paper", thumbnail: "https://i.postimg.cc/PqT4Nnv7/psych2.jpg" },
  { title: "Logic 1st Paper", thumbnail: "https://i.postimg.cc/8zNb2Pcc/logic1.jpg" },
  { title: "Logic 2nd Paper", thumbnail: "https://i.postimg.cc/BvW3yJj8/logic2.jpg" },
  { title: "Social Work 1st Paper", thumbnail: "https://i.postimg.cc/HWJpzrJ3/social1.jpg" },
  { title: "Social Work 2nd Paper", thumbnail: "https://i.postimg.cc/4N8D0FNG/social2.jpg" },
  { title: "Islamic Studies 1st Paper", thumbnail: "https://i.postimg.cc/G25mKJbq/islam1.jpg" },
  { title: "Islamic Studies 2nd Paper", thumbnail: "https://i.postimg.cc/X7nhq3T2/islam2.jpg" },
  { title: "Agriculture 1st Paper", thumbnail: "https://i.postimg.cc/3x2dzMKg/agri1.jpg" },
  { title: "Agriculture 2nd Paper", thumbnail: "https://i.postimg.cc/LXpBfNn7/agri2.jpg" },
  { title: "Accounting 1st Paper", thumbnail: "https://i.postimg.cc/zXpG9Nqb/acc1.jpg" },
  { title: "Accounting 2nd Paper", thumbnail: "https://i.postimg.cc/TwXPdz1V/acc2.jpg" },
  { title: "Management 1st Paper", thumbnail: "https://i.postimg.cc/NMq6S5Gt/mgmt1.jpg" },
  { title: "Management 2nd Paper", thumbnail: "https://i.postimg.cc/Y0F7y6MB/mgmt2.jpg" },
  { title: "Finance 1st Paper", thumbnail: "https://i.postimg.cc/NjbTW7H8/fin1.jpg" },
  { title: "Finance 2nd Paper", thumbnail: "https://i.postimg.cc/y8Y5tGKX/fin2.jpg" },
  { title: "Marketing 1st Paper", thumbnail: "https://i.postimg.cc/Kv3M9X2Q/mark1.jpg" },
  { title: "Marketing 2nd Paper", thumbnail: "https://i.postimg.cc/vH2cCjzJ/mark2.jpg" },
  { title: "Agricultural 1st Paper", thumbnail: "https://i.postimg.cc/63ZhKNMh/agric1.jpg" },
  { title: "Agricultural 2nd Paper", thumbnail: "https://i.postimg.cc/W3pLh5T4/agric2.jpg" },
];

const Home = ({ onLogout }: HomeProps) => {
  // Reset scroll position when navigating to this page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Generate playlist cards from subjects data
  const playlists = Object.entries(subjects).map(([id, subject]) => ({
    id,
    title: subject.name,
    image: getSubjectImage(id),
    videoCount: subject.videos.length
  }));

  function getSubjectImage(subjectId: string): string {
    if (subjectId.includes('bangla')) return bangla1Img;
    if (subjectId.includes('english')) return englishImg;
    if (subjectId.includes('physics')) return physicsImg;
    if (subjectId.includes('chemistry')) return chemistryImg;
    if (subjectId.includes('math')) return mathImg;
    // Default fallback
    return bangla1Img;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation onLogout={onLogout} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-2">সকল কোর্স</h1>
          <p className="text-muted-foreground">আপনার পছন্দের বিষয় বেছে নিন</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {playlists.map((playlist) => (
            <PlaylistCard
              key={playlist.id}
              title={playlist.title}
              thumbnail={playlist.image}
              videoCount={playlist.videoCount}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;