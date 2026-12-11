"use client";

import { useState, useRef } from "react";
import { Search, MapPin } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";
import AdminPanel from "./AdminPanel";

interface HeaderProps {
  onOpenBranches?: () => void;
  search?: string;
  onSearch?: (v: string) => void;
}

export default function Header({ onOpenBranches, search = "", onSearch }: HeaderProps) {
  const [adminOpen, setAdminOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { settings } = useSettings();
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (clickCount.current >= 5) {
      clickCount.current = 0;
      setAdminOpen(true);
      return;
    }
    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
    }, 1800);
  };

  const storeName = settings.store_name || "ركن الشوكولاتة";

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#004D50]/95 backdrop-blur-md border-b border-[#009B9E]/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 md:h-16">
            <button onClick={handleLogoClick} className="flex items-center gap-2.5 select-none" type="button">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#009B9E] to-[#007A7D] flex items-center justify-center overflow-hidden shadow-lg">
                {settings.logo_url?.startsWith("data:") ? (
                  <img src={settings.logo_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-white font-bold text-sm">RC</span>
                )}
              </div>
              <div className="text-right">
                <h1 className="text-base md:text-lg font-bold text-white leading-tight">{storeName}</h1>
              </div>
            </button>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 rounded-full text-white/80 hover:bg-white/10 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              {onOpenBranches && (
                <button
                  onClick={onOpenBranches}
                  className="p-2.5 rounded-full text-white/80 hover:bg-white/10 transition-colors"
                  title="فروعنا"
                >
                  <MapPin className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {searchOpen && (
            <div className="pb-3">
              <input
                type="text"
                value={search}
                onChange={(e) => onSearch?.(e.target.value)}
                placeholder="ابحث في القائمة..."
                className="w-full rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 px-4 py-2.5 outline-none focus:border-[#009B9E]"
                autoFocus
              />
            </div>
          )}
        </div>
      </header>

      <AdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
}
