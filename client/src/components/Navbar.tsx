import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Box, ShoppingBag, Globe, Check } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { AuthModal } from "./AuthModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "es", name: "Español", flag: "🇪🇸" },
];

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [authMode, setAuthMode] = useState<"login" | "register" | null>(null);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="relative flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/20">
              <Box className="w-6 h-6 text-white absolute" />
              <ShoppingBag className="w-3 h-3 text-yellow-300 absolute -bottom-1 -right-1" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">
              Sync<span className="text-blue-600">Master</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection("features")} 
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              {t('nav.features')}
            </button>
            <button 
              onClick={() => scrollToSection("pricing")} 
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              {t('nav.pricing')}
            </button>
            
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="flex items-center gap-2 px-2">
                  <span className="text-lg leading-none">{currentLanguage.flag}</span>
                  <span className="text-sm font-medium uppercase">{currentLanguage.code}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang.code}
                    onClick={() => i18n.changeLanguage(lang.code)}
                    className="flex items-center justify-between gap-8 cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </div>
                    {i18n.language === lang.code && <Check className="w-4 h-4 text-blue-600" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button 
              variant="ghost"
              onClick={() => setAuthMode("login")}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Login
            </Button>

            <Button 
              onClick={() => setAuthMode("register")}
              className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20 transition-all hover:scale-105"
            >
              {t('hero.cta')}
            </Button>
          </div>
        </div>
      </div>
      <AuthModal 
        isOpen={authMode !== null} 
        onClose={() => setAuthMode(null)} 
        mode={authMode || "login"} 
      />
    </nav>
  );
}
