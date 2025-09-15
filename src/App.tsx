import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import LoginPage from "@/components/LoginPage";
import Home from "@/pages/Home";
import PlaylistPage from "@/pages/PlaylistPage";
import NotFound from "@/pages/NotFound";
import ExternalRedirectPrompt from "@/components/ExternalRedirectPrompt";

const queryClient = new QueryClient();

const App = () => {
  const { isAuthenticated, isLoading, login, logout } = useAuth();

  // Register service worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-youtube-red"></div>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <ExternalRedirectPrompt />
        <BrowserRouter>
          {!isAuthenticated ? (
            <LoginPage onLogin={login} />
          ) : (
            <Routes>
              <Route path="/" element={<Home onLogout={logout} />} />
              <Route path="/:subject" element={<PlaylistPage onLogout={logout} />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          )}
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
