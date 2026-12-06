"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { Menu, X, ShoppingBag, Heart, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";
import AdminPanel from "./AdminPanel";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const { totalItems } = useCart();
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

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/products", label: "القوالب" },
    { href: "/customize", label: "صمم قالبك" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gold-light/30 shadow-soft">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            <button
              onClick={handleLogoClick}
              className="flex items-center gap-2 group cursor-pointer select-none"
              title="Rukn Al Chocolate Cake"
              type="button"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-white font-bold text-lg shadow-gold group-hover:scale-105 transition-transform">
                RC
              </div>
              <div className="hidden sm:block text-right">
                <h1 className="text-lg md:text-xl font-bold text-dark leading-tight">
                  Rukn Al Chocolate
                </h1>
                <p className="text-xs text-muted">Luxury Custom Cakes</p>
              </div>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 rounded-full text-dark/80 hover:text-gold hover:bg-pink-soft/50 font-medium transition-all duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 md:gap-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 rounded-full hover:bg-cream-dark transition-colors"
                aria-label="بحث"
              >
                <Search className="w-5 h-5 text-dark" />
              </button>

              <Link
                href="/cart"
                className="p-2.5 rounded-full hover:bg-cream-dark transition-colors relative"
                aria-label="السلة"
              >
                <ShoppingBag className="w-5 h-5 text-dark" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -left-0.5 w-5 h-5 bg-gold text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2.5 rounded-full hover:bg-cream-dark transition-colors"
                aria-label="القائمة"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحث عن قالب كيك..."
                  className="input-luxury pr-12"
                  autoFocus
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              </div>
            </div>
          )}

          {isOpen && (
            <nav className="lg:hidden pb-4 border-t border-gold-light/20 pt-4">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-3 rounded-2xl text-dark font-medium hover:bg-pink-soft transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      <AdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
    </>
  );
}
