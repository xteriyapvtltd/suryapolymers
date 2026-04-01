

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ChevronUp } from 'lucide-react';

export default function FloatingActions() {
  const phoneNumber = "+919840166611";
  const whatsappNumber = "919840166611";
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll logic to show/hide the button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 w-full px-6 flex justify-between items-end z-[9999] pointer-events-none">
      
      {/* LEFT SIDE: CALL & SCROLL BUTTONS */}
      <div className="flex flex-col gap-4 pointer-events-auto">
        {/* 1. SCROLL TO TOP BUTTON (New Addition) */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              onClick={scrollToTop}
              initial={{ scale: 0, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0, opacity: 0, y: 20 }}
              whileHover={{ scale: 1.1, backgroundColor: '#000' }}
              whileTap={{ scale: 0.9 }}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-3 rounded-full shadow-2xl flex items-center justify-center border-2 border-white dark:border-slate-900 group"
            >
              <ChevronUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* 2. CALL BUTTON - MOBILE ONLY */}
        <motion.a
          href={`tel:${phoneNumber}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1, y: [0, -5, 0] }}
          transition={{ 
            scale: { duration: 0.5 },
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
          }}
          className="md:hidden bg-blue-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center border-2 border-white relative"
        >
          <Phone size={24} fill="currentColor" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        </motion.a>
      </div>

      {/* RIGHT SIDE: SUPER ANIMATED WHATSAPP BUTTON (Unoda Original Logic) */}
      <div className="ml-auto pointer-events-auto relative flex items-center">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
          className="hidden md:block mr-4 bg-white dark:bg-slate-800 px-4 py-2 rounded-full shadow-xl border border-slate-100 dark:border-slate-700"
        >
          <p className="text-[10px] font-black text-slate-800 dark:text-slate-100 uppercase tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-[#25D366] rounded-full animate-pulse shadow-[0_0_8px_#25D366]" />
            Online - Chat with us
          </p>
        </motion.div>

        <div className="relative group">
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-[ping_2s_infinite] opacity-40" />
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-[ping_3s_infinite] opacity-20" />

          <motion.a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0, y: [0, -10, 0] }}
            transition={{ 
              type: "spring", stiffness: 260, damping: 20,
              y: { repeat: Infinity, duration: 3, ease: "easeInOut" }
            }}
            whileHover={{ scale: 1.15, rotate: 8 }}
            whileTap={{ scale: 0.9 }}
            className="bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_-5px_rgba(37,211,102,0.6)] dark:shadow-[0_0_20px_rgba(37,211,102,0.4)] flex items-center justify-center border-2 border-white relative overflow-hidden"
          >
            <motion.svg 
              viewBox="0 0 24 24" width="32" height="32" fill="currentColor"
              animate={{ rotate: [0, -8, 8, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 2 }}
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </motion.svg>
            <motion.div animate={{ x: [-150, 150] }} transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }} className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-[30deg]" />
          </motion.a>
        </div>
      </div>
    </div>
  );
}