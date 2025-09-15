import { useState, useEffect } from 'react';

export const useExternalRedirect = () => {
  const [showRedirectPrompt, setShowRedirectPrompt] = useState(false);

  useEffect(() => {
    // Detect if opened from external app
    const detectExternalApp = () => {
      const referrer = document.referrer;
      const userAgent = navigator.userAgent;
      
      // Check if opened from Facebook, Messenger, WhatsApp, Instagram, etc.
      const externalApps = [
        'facebook.com',
        'messenger.com', 
        'web.whatsapp.com',
        'instagram.com',
        'twitter.com',
        't.co'
      ];

      const isFromExternalApp = externalApps.some(app => 
        referrer.includes(app) || 
        userAgent.includes('FBAN') || // Facebook App
        userAgent.includes('FBAV') || // Facebook App
        userAgent.includes('Instagram') ||
        userAgent.includes('WhatsApp')
      );

      // Also check if it's in-app browser
      const isInAppBrowser = 
        userAgent.includes('FBAN') ||
        userAgent.includes('FBAV') ||
        userAgent.includes('Instagram') ||
        userAgent.includes('WhatsApp') ||
        userAgent.includes('Messenger');

      if (isFromExternalApp || isInAppBrowser) {
        setShowRedirectPrompt(true);
      }
    };

    detectExternalApp();
  }, []);

  const openInBrowser = () => {
    const currentUrl = window.location.href;
    
    // Try to open in Chrome specifically
    const chromeUrl = `googlechrome://${currentUrl}`;
    const fallbackUrl = currentUrl;
    
    // Create a hidden link to trigger opening
    const link = document.createElement('a');
    link.href = chromeUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Fallback to regular URL
    setTimeout(() => {
      window.open(fallbackUrl, '_blank');
    }, 1000);
    
    setShowRedirectPrompt(false);
  };

  const dismissPrompt = () => {
    setShowRedirectPrompt(false);
  };

  return {
    showRedirectPrompt,
    openInBrowser,
    dismissPrompt
  };
};