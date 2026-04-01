

// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, Sun, Moon } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useTheme } from '../context/ThemeContext';

// /**
//  * SuryaLogo Component
//  * Recreates the star-shaped logo from the business card using SVG
//  * for infinite scalability and faster load times.
//  */
// const SuryaLogo = () => (
//   <svg width="40" height="40" viewBox="0 0 100 100" className="drop-shadow-sm">
//     {/* Outer Crimson Star Shape */}
//     <path d="M50 5 L62 35 L95 35 L68 55 L78 85 L50 65 L22 85 L32 55 L5 35 L38 35 Z" fill="none" stroke="#b91c1c" strokeWidth="4" />
//     <path d="M50 95 L38 65 L5 65 L32 45 L22 15 L50 35 L78 15 L68 45 L95 65 L62 65 Z" fill="none" stroke="#b91c1c" strokeWidth="4" />
//     {/* Center Circle with SP Initials */}
//     <circle cx="50" cy="50" r="12" fill="none" stroke="#b91c1c" strokeWidth="3" />
//     <text x="50" y="54" fontSize="9" fontWeight="bold" textAnchor="middle" fill="#b91c1c" fontFamily="Arial">SP</text>
//   </svg>
// );

// export default function Navbar() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const { dark, toggleTheme } = useTheme();

//   // Navigation configuration array
//   const navLinks = [
//     { name: 'HOME', path: '/' },
//     { name: 'PRODUCTS', path: '/products' },
   
//     { name: 'ABOUT US', path: '/about' },
//     { name: 'CONTACT US', path: '/contact' },
//   ];

//   return (
//     <nav className="fixed w-full z-[100] bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-3 transition-all duration-500">
//       <div className="max-w-7xl mx-auto flex justify-between items-center">
        
//         {/* Branding Section: Uses Business Card Blue (#1e3a8a) */}
//         <Link to="/" className="flex items-center gap-3 group">
//           <SuryaLogo />
//           <div className="flex flex-col">
//             <span className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400 leading-none tracking-tight">
//               SURYA <span className="text-[#1e3a8a] dark:text-blue-300">POLYMERS</span>
//             </span>
//             <span className="text-[10px] font-semibold text-slate-500 tracking-[2px] uppercase mt-1">
//               Wholesale Cosmetics
//             </span>
//           </div>
//         </Link>

//         {/* Desktop Navigation Links */}
//         <div className="hidden md:flex gap-8 items-center font-bold text-[11px] tracking-widest text-slate-700 dark:text-slate-300">
//           {navLinks.map((link) => (
//             <NavLink key={link.name} to={link.path} label={link.name} />
//           ))}
          
//           {/* Dark Mode Toggle Switch */}
//           <button 
//             onClick={toggleTheme}
//             className="ml-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-[#1e3a8a] dark:text-blue-400 transition-all hover:scale-110 active:scale-95"
//           >
//             {dark ? <Sun size={18} /> : <Moon size={18} />}
//           </button>
//         </div>

//         {/* Mobile View Controls */}
//         <div className="md:hidden flex items-center gap-4">
//           <button onClick={toggleTheme} className="text-[#1e3a8a] dark:text-blue-400">
//             {dark ? <Sun size={20} /> : <Moon size={20} />}
//           </button>
//           <button 
//             className="text-slate-900 dark:text-white focus:outline-none" 
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           >
//             {isMobileMenuOpen ? <X size={28}/> : <Menu size={28}/>}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Sidebar Overlay (Framer Motion Animation) */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div 
//             initial={{ opacity: 0, x: 200 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: 200 }}
//             className="md:hidden fixed inset-y-0 right-0 w-72 bg-white dark:bg-slate-950 shadow-2xl p-8 flex flex-col gap-6 font-bold z-[110]"
//           >
//             <div className="flex justify-between items-center mb-4">
//                <span className="text-[#1e3a8a] text-sm">MENU</span>
//                <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
//             </div>
//             {navLinks.map((link) => (
//               <Link 
//                 key={link.name}
//                 to={link.path} 
//                 onClick={() => setIsMobileMenuOpen(false)} 
//                 className="text-slate-800 dark:text-slate-200 text-lg hover:text-[#1e3a8a] transition-colors py-2 border-b border-slate-50 dark:border-slate-900"
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }

// /**
//  * NavLink Helper Component
//  * Renders individual links with a Crimson Red underline animation
//  */
// function NavLink({ to, label }) {
//   return (
//     <Link to={to} className="relative group py-1">
//       <span className="group-hover:text-[#1e3a8a] dark:group-hover:text-blue-400 transition-colors duration-300">
//         {label}
//       </span>
//       {/* Animated Underline: Color matches the star in the business card */}
//       <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#b91c1c] group-hover:w-full transition-all duration-300 ease-in-out" />
//     </Link>
//   );
// }





// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react'; // Inga ArrowRight add aayiduchi
// import { motion, AnimatePresence } from 'framer-motion';
// import { useTheme } from '../context/ThemeContext';

// // --- LOGO IMPORT ---
// import suryaLogoFile from '../assets/surya-polymer-logo.svg';

// export default function Navbar() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const { dark, toggleTheme } = useTheme();

//   // Navigation configuration array
//   const navLinks = [
//     { name: 'HOME', path: '/' },
//     { name: 'PRODUCTS', path: '/products' },
//     { name: 'ABOUT US', path: '/about' },
//     { name: 'CONTACT US', path: '/contact' },
//   ];

//   return (
//     <nav className="fixed w-full z-[100] bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-1 transition-all duration-500">
//       <div className="max-w-7xl mx-auto flex justify-between items-center">
        
//         {/* Branding Section: Logo is scaled up for high visibility */}
//         <Link to="/" className="flex items-center gap-4 group cursor-pointer">
//           <motion.img 
//             src={suryaLogoFile} 
//             alt="Surya Polymers Logo" 
//             className="h-20 md:h-24 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
//             initial={{ scale: 0.9, opacity: 0 }}
//             animate={{ scale: 1, opacity: 1 }}
//           />
//           <div className="flex flex-col">
//             {/* Font styled with variant-caps for Small Caps effect */}
//             <span className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400 leading-none tracking-tight" style={{ fontVariant: 'small-caps' }}>
//               Surya <span className="text-[#1e3a8a] dark:text-blue-300">Polymers</span>
//             </span>
//             <span className="text-[10px] font-semibold text-slate-500 tracking-[2px] uppercase mt-1">
//               Wholesale Cosmetics
//             </span>
//           </div>
//         </Link>

//         {/* Desktop Navigation Links */}
//         <div className="hidden md:flex gap-8 items-center font-bold text-[11px] tracking-widest text-slate-700 dark:text-slate-300 pt-2">
//           {navLinks.map((link) => (
//             <NavLink key={link.name} to={link.path} label={link.name} />
//           ))}
          
//           {/* Dark Mode Toggle Switch */}
//           <button 
//             onClick={toggleTheme}
//             className="ml-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-[#1e3a8a] dark:text-blue-400 transition-all hover:scale-110 active:scale-95 cursor-pointer"
//           >
//             {dark ? <Sun size={20} /> : <Moon size={20} />}
//           </button>
//         </div>

//         {/* Mobile View Controls */}
//         <div className="md:hidden flex items-center gap-4">
//           <button onClick={toggleTheme} className="text-[#1e3a8a] dark:text-blue-400 cursor-pointer">
//             {dark ? <Sun size={22} /> : <Moon size={22} />}
//           </button>
//           <button 
//             className="text-slate-900 dark:text-white focus:outline-none cursor-pointer" 
//             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           >
//             {isMobileMenuOpen ? <X size={32}/> : <Menu size={32}/>}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Sidebar Overlay */}
//     {/* Mobile Sidebar Overlay */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <>
//             {/* 1. Backdrop Overlay: Idhu pinnaadi irukkura content-ah dark-ah block pannum */}
//             <motion.div 
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsMobileMenuOpen(false)}
//               className="fixed inset-0 bg-black/80 z-[110] md:hidden" 
//             />

//             {/* 2. Sidebar: Background-ah SOLID-ah mathiruken da */}
//             <motion.div 
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
//               className="md:hidden fixed inset-y-0 right-0 w-[80%] max-w-[320px] shadow-2xl p-8 flex flex-col z-[120] border-l border-slate-200 dark:border-slate-800"
//               style={{ 
//                 backgroundColor: dark ? '#020617' : '#ffffff', // FORCE SOLID COLOR
//                 backgroundImage: 'none' // Remove any gradient or patterns
//               }}
//             >
//               <div className="flex justify-between items-center mb-10">
//                  <span className="text-[#1e3a8a] dark:text-blue-400 text-xs font-black tracking-[0.3em] uppercase">Navigation</span>
//                  <button 
//                   onClick={() => setIsMobileMenuOpen(false)} 
//                   className="cursor-pointer p-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-red-600 transition-colors"
//                  >
//                    <X size={24} />
//                  </button>
//               </div>

//               <nav className="flex flex-col">
//                 {navLinks.map((link) => (
//                   <Link 
//                     key={link.name}
//                     to={link.path} 
//                     onClick={() => setIsMobileMenuOpen(false)} 
//                     className="text-slate-900 dark:text-slate-100 text-lg font-bold hover:text-[#1e3a8a] dark:hover:text-blue-400 transition-all py-5 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between group cursor-pointer"
//                   >
//                     {link.name}
//                     <ArrowRight size={18} className="opacity-40 group-hover:opacity-100 transition-opacity" />
//                   </Link>
//                 ))}
//               </nav>

//               {/* Mobile Sidebar Footer */}
//               <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-900">
//                 <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
//                   <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Dark Mode</span>
//                   <button 
//                     onClick={toggleTheme} 
//                     className="p-3 rounded-xl bg-white dark:bg-slate-800 text-[#1e3a8a] dark:text-blue-400 shadow-sm"
//                   >
//                     {dark ? <Sun size={20} /> : <Moon size={20} />}
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }

// /**
//  * NavLink Helper Component
//  */
// function NavLink({ to, label }) {
//   return (
//     <Link to={to} className="relative group py-2 cursor-pointer">
//       <span className="group-hover:text-[#1e3a8a] dark:group-hover:text-blue-400 transition-colors duration-300">
//         {label}
//       </span>
//       <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#b91c1c] group-hover:w-full transition-all duration-300 ease-in-out" />
//     </Link>
//   );
// }




// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useTheme } from '../context/ThemeContext';

// import suryaLogoFile from '../assets/surya-polymer-logo.svg';

// export default function Navbar() {
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const { dark, toggleTheme } = useTheme();

//   const navLinks = [
//     { name: 'HOME', path: '/' },
//     { name: 'PRODUCTS', path: '/products' },
//     { name: 'ABOUT US', path: '/about' },
//     { name: 'CONTACT US', path: '/contact' },
//   ];

//   return (
//     <nav className="fixed w-full z-[100] bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-6 py-1">
//       <div className="max-w-7xl mx-auto flex justify-between items-center">
        
//         <Link to="/" className="flex items-center gap-4 group cursor-pointer">
//           <motion.img 
//             src={suryaLogoFile} 
//             alt="Surya Polymers Logo" 
//             className="h-20 md:h-24 w-auto object-contain"
//           />
//           <div className="flex flex-col">
//             <span className="text-2xl font-bold text-[#1e3a8a] dark:text-blue-400" style={{ fontVariant: 'small-caps' }}>
//               Surya <span className="text-[#1e3a8a] dark:text-blue-300">Polymers</span>
//             </span>
//           </div>
//         </Link>

//         {/* Desktop Nav */}
//         <div className="hidden md:flex gap-8 items-center font-bold text-[11px] tracking-widest text-slate-700 dark:text-slate-300 pt-2">
//           {navLinks.map((link) => (
//             <NavLink key={link.name} to={link.path} label={link.name} />
//           ))}
//           <button onClick={toggleTheme} className="ml-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
//             {dark ? <Sun size={20} /> : <Moon size={20} />}
//           </button>
//         </div>

//         {/* Mobile Toggle */}
//         <div className="md:hidden flex items-center gap-4">
//           <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-900 dark:text-white z-[150]">
//             {isMobileMenuOpen ? <X size={32}/> : <Menu size={32}/>}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Sidebar */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <>
//             {/* Dark Overlay */}
//             <motion.div 
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setIsMobileMenuOpen(false)}
//               className="fixed inset-0 bg-black/90 z-[130] md:hidden"
//             />

//             {/* Sidebar Menu - SOLID Background */}
//             <motion.div 
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ type: 'tween', duration: 0.3 }}
//               className="md:hidden fixed inset-y-0 right-0 w-[85%] bg-white dark:bg-slate-950 shadow-2xl p-10 flex flex-col z-[140]"
//               style={{ backgroundColor: dark ? '#020617' : '#ffffff' }}
//             >
//               <div className="flex justify-between items-center mb-10">
//                  <span className="text-[#1e3a8a] dark:text-blue-400 font-black tracking-widest">NAVIGATION</span>
//                  <X size={28} onClick={() => setIsMobileMenuOpen(false)} className="cursor-pointer text-slate-500" />
//               </div>

//               <div className="flex flex-col gap-4">
//                 {navLinks.map((link) => (
//                   <Link 
//                     key={link.name}
//                     to={link.path} 
//                     onClick={() => setIsMobileMenuOpen(false)} 
//                     className="text-slate-900 dark:text-slate-100 text-2xl font-bold py-6 border-b border-slate-100 dark:border-slate-900 flex justify-between items-center"
//                   >
//                     {link.name}
//                     <ArrowRight size={20} />
//                   </Link>
//                 ))}
//               </div>

//               <div className="mt-auto">
//                 <button onClick={toggleTheme} className="w-full p-5 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-between">
//                   <span className="font-bold text-slate-600 dark:text-slate-400">Switch Theme</span>
//                   {dark ? <Sun size={24} /> : <Moon size={24} />}
//                 </button>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }

// function NavLink({ to, label }) {
//   return (
//     <Link to={to} className="relative group py-2">
//       <span className="group-hover:text-[#1e3a8a] dark:group-hover:text-blue-400 transition-colors">{label}</span>
//       <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#b91c1c] group-hover:w-full transition-all" />
//     </Link>
//   );
// }





import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

import suryaLogoFile from '../assets/surya-polymer-logo.svg';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { dark, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PRODUCTS', path: '/products' },
    { name: 'ABOUT US', path: '/about' },
    { name: 'CONTACT US', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-[100] bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-6 py-1">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        <Link to="/" className="flex items-center gap-4 group cursor-pointer">
          <motion.img 
            src={suryaLogoFile} 
            alt="Surya Polymers Logo" 
            className="h-16 md:h-20 w-auto object-contain" // Font small aaka logo-vum light-ah resize panniruken
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-[#1e3a8a] dark:text-blue-400 leading-tight" style={{ fontVariant: 'small-caps' }}>
              Surya <span className="text-[#1e3a8a] dark:text-blue-300">Polymers</span>
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center font-bold text-[10px] tracking-widest text-slate-700 dark:text-slate-300 pt-2">
          {navLinks.map((link) => (
            <NavLink key={link.name} to={link.path} label={link.name} />
          ))}
          <button onClick={toggleTheme} className="ml-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-900">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* Mobile Toggle - FIX: Menu open-ah irukkum pothu intha button-ah hide panniruken */}
        <div className="md:hidden flex items-center gap-4">
          {!isMobileMenuOpen && (
            <button onClick={() => setIsMobileMenuOpen(true)} className="text-slate-900 dark:text-white">
              <Menu size={28}/>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 z-[130] md:hidden"
            />

            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="md:hidden fixed inset-y-0 right-0 w-[80%] bg-white dark:bg-slate-950 shadow-2xl p-8 flex flex-col z-[140]"
              style={{ backgroundColor: dark ? '#020617' : '#ffffff' }}
            >
              <div className="flex justify-between items-center mb-8">
                 <span className="text-[#1e3a8a] dark:text-blue-400 font-black text-xs tracking-widest uppercase">Navigation</span>
                 {/* Only one X icon here */}
                 <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
                   <X size={24} className="cursor-pointer text-slate-500" />
                 </button>
              </div>

              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name}
                    to={link.path} 
                    onClick={() => setIsMobileMenuOpen(false)} 
                    className="text-slate-900 dark:text-slate-100 text-lg font-bold py-5 border-b border-slate-100 dark:border-slate-900 flex justify-between items-center transition-all"
                  >
                    {link.name}
                    <ArrowRight size={18} className="text-slate-400" />
                  </Link>
                ))}
              </div>

              <div className="mt-auto">
                <button onClick={toggleTheme} className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-tighter">Theme</span>
                  {dark ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

function NavLink({ to, label }) {
  return (
    <Link to={to} className="relative group py-2">
      <span className="group-hover:text-[#1e3a8a] dark:group-hover:text-blue-400 transition-colors">{label}</span>
      <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#b91c1c] group-hover:w-full transition-all" />
    </Link>
  );
}