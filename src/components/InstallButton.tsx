import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePWA } from "@/hooks/usePWA";

const InstallButton = () => {
  const { isInstallable, isInstalled, installApp } = usePWA();

  if (isInstalled || !isInstallable) {
    return null;
  }

  return (
    <Button
      onClick={installApp}
      variant="outline"
      size="sm"
      className="flex items-center gap-2 text-xs"
    >
      <Download className="h-3 w-3" />
      ইন্সটল
    </Button>
  );
};

export default InstallButton;