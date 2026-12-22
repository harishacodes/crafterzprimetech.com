import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CptAssistantButton } from "@/components/CptAssistantButton";
import { ScrollEnhancements } from "@/components/ScrollEnhancements";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white relative overflow-x-hidden selection:bg-white selection:text-black">
      <ScrollEnhancements />
      <Navbar />
      <main className="flex-1 pt-16 overflow-x-hidden">{children}</main>
      <Footer />
      <CptAssistantButton />
      <WhatsAppButton />
    </div>
  );
}
