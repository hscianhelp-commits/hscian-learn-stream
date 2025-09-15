import { ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useExternalRedirect } from "@/hooks/useExternalRedirect";

const ExternalRedirectPrompt = () => {
  const { showRedirectPrompt, openInBrowser, dismissPrompt } = useExternalRedirect();

  if (!showRedirectPrompt) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-sm mx-auto">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold">সেরা অভিজ্ঞতার জন্য</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={dismissPrompt}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <p className="text-muted-foreground mb-6">
            সেরা অভিজ্ঞতার জন্য Chrome-এ খুলুন।
          </p>
          
          <Button
            onClick={openInBrowser}
            className="w-full flex items-center gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            🔗 Open in Chrome
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ExternalRedirectPrompt;