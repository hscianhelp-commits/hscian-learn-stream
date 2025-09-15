import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  // Hardcoded credentials
  const VALID_CREDENTIALS = {
    userId: "hscian",
    password: "media2024"
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (userId === VALID_CREDENTIALS.userId && password === VALID_CREDENTIALS.password) {
      onLogin();
      toast({
        title: "লগইন সফল!",
        description: "HSCian Media তে স্বাগতম",
      });
    } else {
      toast({
        variant: "destructive",
        title: "লগইন ব্যর্থ!",
        description: "সঠিক User ID এবং Password দিন",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-youtube-red">
            HSCian Media
          </CardTitle>
          <CardDescription>
            আপনার একাউন্টে প্রবেশ করুন
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="userId">User ID</Label>
              <Input
                id="userId"
                type="text"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                placeholder="আপনার User ID লিখুন"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="আপনার Password লিখুন"
                required
              />
            </div>
            <Button type="submit" className="w-full bg-youtube-red hover:bg-youtube-red/90">
              প্রবেশ করুন
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            <p>Demo credentials:</p>
            <p>User ID: hscian</p>
            <p>Password: media2024</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;