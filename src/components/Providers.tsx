"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import { ChatProvider } from "@/contexts/ChatContext";
import ChatModal from "@/components/ChatModal";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ChatProvider>
        {children}
        <ChatModal />
      </ChatProvider>
    </LanguageProvider>
  );
}
