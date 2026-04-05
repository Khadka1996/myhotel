"use client";

import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { getWhatsAppLink } from "@/lib/whatsapp";

const QUICK_MESSAGE = "Namaste Himalaya Haven, I would like to know more about your rooms and menu.";

export function FloatingWhatsAppButton() {
  const link = getWhatsAppLink(QUICK_MESSAGE);

  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50">
      <Button className="h-12 rounded-full px-5 shadow-lg">
        <MessageCircle className="mr-2 h-5 w-5" />
        WhatsApp
      </Button>
    </a>
  );
}
