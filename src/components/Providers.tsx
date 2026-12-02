"use client";

import { LanguageProvider } from "@/contexts/LanguageContext";
import { ChatProvider } from "@/contexts/ChatContext";
import ChatModal from "@/components/ChatModal";
import type { Locale } from "@/i18n/config";

export default function Providers({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <LanguageProvider locale={locale}>
      <ChatProvider>
        {children}
        <ChatModal />
      </ChatProvider>
    </LanguageProvider>
  );
}
