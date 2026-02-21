import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { AuthModal } from "./AuthModal";

export function Hero() {
  const { t } = useTranslation();
  const [showAuth, setShowAuth] = useState(false);
  
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl mix-blend-multiply opacity-70 animate-blob" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-yellow-100/50 rounded-full blur-3xl mix-blend-multiply opacity-70 animate-blob animation-delay-2000" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-medium text-sm mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Now supporting Ozon Real-time API v3
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-8" dangerouslySetInnerHTML={{ __html: t('hero.title').replace('IKEA Catalog', '<span class="text-blue-600">IKEA Catalog</span>').replace('Ozon', '<span class="text-blue-500">Ozon</span>') }} />
            
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                onClick={() => setShowAuth(true)}
                className="w-full sm:w-auto h-14 px-8 text-lg bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-xl shadow-blue-600/20 transition-all hover:-translate-y-1"
              >
                {t('hero.cta')} <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto h-14 px-8 text-lg border-2 hover:bg-slate-50 rounded-xl"
              >
                {t('hero.secondaryCta')}
              </Button>
            </div>
            
            <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} mode="register" />

            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Auto-sync every 5 mins</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>14-day free trial</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dashboard Preview Image */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-200/60 bg-white">
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none z-10" />
            {/* dashboard analytics interface */}
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=2400&q=80&auto=format&fit=crop" 
              alt="Dashboard Interface" 
              className="w-full h-auto"
            />
          </div>
          
          {/* Floating badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 -top-12 md:right-12 md:-top-16 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center gap-3 z-20"
          >
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
              ✓
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Status</div>
              <div className="text-sm font-bold text-slate-900">Sync Complete</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
