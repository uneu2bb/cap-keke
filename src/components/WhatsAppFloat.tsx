"use client";

import { MessageCircle } from "lucide-react";
import { storeSettings } from "@/lib/mock-data";

export default function WhatsAppFloat() {
  const message = encodeURIComponent("مرحباً، أود الاستفسار عن قوالب الكيك");
  const url = `https://wa.me/${storeSettings.whatsapp_number}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform whatsapp-float"
      aria-label="تواصل عبر واتساب"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white" fill="white" />
    </a>
  );
}
