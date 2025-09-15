import { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import InstallButton from "./InstallButton";

const SUBJECTS = {
  science: [
    "Bangla 1st Paper", "Bangla 2nd Paper", "English 1st Paper", "English 2nd Paper",
    "ICT", "Physics 1st Paper", "Physics 2nd Paper", "Chemistry 1st Paper", 
    "Chemistry 2nd Paper", "Biology 1st Paper", "Biology 2nd Paper", 
    "Higher Math 1st Paper", "Higher Math 2nd Paper", "Statistics 1st Paper", "Statistics 2nd Paper"
  ],
  humanities: [
    "Bangla 1st Paper", "Bangla 2nd Paper", "English 1st Paper", "English 2nd Paper",
    "ICT", "Economics 1st Paper", "Economics 2nd Paper", "Civics 1st Paper", 
    "Civics 2nd Paper", "Islamic History 1st Paper", "Islamic History 2nd Paper",
    "History 1st Paper", "History 2nd Paper", "Geography 1st Paper", "Geography 2nd Paper",
    "Psychology 1st Paper", "Psychology 2nd Paper", "Logic 1st Paper", "Logic 2nd Paper",
    "Social Work 1st Paper", "Social Work 2nd Paper", "Islamic Studies 1st Paper", 
    "Islamic Studies 2nd Paper", "Agriculture 1st Paper", "Agriculture 2nd Paper"
  ],
  commerce: [
    "Bangla 1st Paper", "Bangla 2nd Paper", "English 1st Paper", "English 2nd Paper",
    "ICT", "Accounting 1st Paper", "Accounting 2nd Paper", "Management 1st Paper", 
    "Management 2nd Paper", "Finance 1st Paper", "Finance 2nd Paper", 
    "Marketing 1st Paper", "Marketing 2nd Paper", "Agricultural 1st Paper", 
    "Agricultural 2nd Paper", "Economics 1st Paper", "Economics 2nd Paper",
    "Statistics 1st Paper", "Statistics 2nd Paper"
  ]
};

interface NavigationProps {
  onLogout: () => void;
}

const Navigation = ({ onLogout }: NavigationProps) => {
  const navigate = useNavigate();

  const handleSubjectClick = (subject: string) => {
    const route = "/" + subject.replace(/ /g, "_").replace(/'/g, "");
    navigate(route);
  };

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 h-14">
        <div 
          className="font-bold text-xl text-youtube-red cursor-pointer"
          onClick={() => navigate("/")}
        >
          HSCian Media
        </div>
        
        <div className="flex items-center gap-2">
          <InstallButton />
          <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>বিজ্ঞান (Science)</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="w-48 max-h-96 overflow-y-auto">
                {SUBJECTS.science.map((subject) => (
                  <DropdownMenuItem 
                    key={subject}
                    onClick={() => handleSubjectClick(subject)}
                    className="cursor-pointer"
                  >
                    {subject}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>মানবিক (Humanities)</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="w-48 max-h-96 overflow-y-auto">
                {SUBJECTS.humanities.map((subject) => (
                  <DropdownMenuItem 
                    key={subject}
                    onClick={() => handleSubjectClick(subject)}
                    className="cursor-pointer"
                  >
                    {subject}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuSub>
              <DropdownMenuSubTrigger>
                <span>বাণিজ্য (Commerce)</span>
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent className="w-48 max-h-96 overflow-y-auto">
                {SUBJECTS.commerce.map((subject) => (
                  <DropdownMenuItem 
                    key={subject}
                    onClick={() => handleSubjectClick(subject)}
                    className="cursor-pointer"
                  >
                    {subject}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuSub>

            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onLogout} className="text-destructive cursor-pointer">
              লগআউট
            </DropdownMenuItem>
          </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;