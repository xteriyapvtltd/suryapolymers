// import React from 'react';
// import { 
//   Building2, Users2, Target, History, 
//   Award, ShieldCheck, MapPin, Briefcase 
// } from 'lucide-react';

// export default function About() {
//   const stats = [
//     { label: "Experience", value: "20+ Years", icon: <History size={16} /> },
//     { label: "Clients", value: "500+ B2B", icon: <Users2 size={16} /> },
//     { label: "Location", value: "SIDCO Industrial", icon: <MapPin size={16} /> },
//     { label: "Auth Dealer", value: "Premium Brands", icon: <Award size={16} /> }
//   ];

//   return (
//     <div className="pt-32 pb-20 bg-white dark:bg-slate-950 transition-colors duration-500">
//       <div className="container mx-auto px-6">
        
//         {/* Header Section */}
//         <div className="mb-16 border-l-4 border-[#b91c1c] pl-6 max-w-2xl">
//           <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-2">Corporate Profile</p>
//           <h2 className="text-3xl font-black uppercase tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-none">
//             Our <span className="text-slate-900 dark:text-white">Legacy</span>
//           </h2>
//           <p className="text-slate-500 dark:text-slate-400 text-xs mt-4 leading-relaxed font-medium">
//             Since 2000, Surya Polymers has been a trusted name in SIDCO Industrial Estate for wholesale salon supplies and industrial chemical distribution.
//           </p>
//         </div>

//         {/* Company Image & Intro Section */}
//         <div className="flex flex-col lg:flex-row gap-12 mb-20 items-center">
//           <div className="lg:w-1/2 relative">
//             <div className="rounded-[3rem] overflow-hidden border-8 border-slate-50 dark:border-slate-900 shadow-2xl">
//               <img 
//                 src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
//                 alt="Surya Polymers Office" 
//                 className="w-full h-[400px] object-cover"
//                 onError={(e) => { e.target.src = "https://placehold.co/800x600/1e3a8a/white?text=Surya+Polymers+Industrial+Unit"; }}
//               />
//             </div>
//             {/* Floating Badge */}
//             <div className="absolute -bottom-6 -right-6 bg-[#b91c1c] text-white p-6 rounded-3xl shadow-xl hidden md:block">
//               <p className="text-[10px] font-black uppercase tracking-widest">Established</p>
//               <p className="text-2xl font-black">2000</p>
//             </div>
//           </div>

//           <div className="lg:w-1/2 space-y-6">
//             <h3 className="text-xl font-bold text-[#1e3a8a] dark:text-blue-300 uppercase tracking-tight">
//               A Hub of Quality & Trust in Mugappair
//             </h3>
//             <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
//               Surya Polymers was established in 2004 with keen focus on cosmetics, now handling as a super stockiest and distributer for various skin care and hair care products.
//             </p>
//             <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
//               Our commitment to excellence has made us the preferred partner for 500+ salons across Tamil Nadu. We bridge the gap between global manufacturing standards and local service excellence.
//             </p>
            
//             {/* Stats Grid */}
//             <div className="grid grid-cols-2 gap-4 pt-4">
//               {stats.map((stat, i) => (
//                 <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
//                   <div className="text-[#b91c1c]">{stat.icon}</div>
//                   <div>
//                     <p className="text-slate-900 dark:text-white text-xs font-bold leading-none">{stat.value}</p>
//                     <p className="text-[9px] text-slate-400 uppercase font-black tracking-tighter">{stat.label}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Mission & Vision Sections */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
//           <div className="p-10 rounded-[3rem] bg-[#1e3a8a] text-white relative overflow-hidden group">
//             <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
//               <Target size={120} />
//             </div>
//             <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-4 text-blue-300">Our Mission</h4>
//             <p className="text-xs leading-relaxed opacity-90 font-medium">
//               To empower small and medium-scale salons by providing access to premium, authentic global brands at wholesale prices, ensuring business growth and professional standards.
//             </p>
//           </div>

//           <div className="p-10 rounded-[3rem] bg-slate-900 border border-slate-800 text-white relative overflow-hidden group">
//             <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
//               <Briefcase size={120} />
//             </div>
//             <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-4 text-[#b91c1c]">Our Vision</h4>
//             <p className="text-xs leading-relaxed opacity-90 font-medium">
//               To become the leading B2B distribution network in South India for both cosmetic and industrial chemical sectors, known for integrity and logistics excellence.
//             </p>
//           </div>
//         </div>

//         {/* Core Values Section */}
//         <div className="text-center">
//           <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-8">Guided By Principles</p>
//           <div className="flex flex-wrap justify-center gap-12">
//              <div className="flex flex-col items-center">
//                 <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-[#1e3a8a] mb-3"><ShieldCheck size={20}/></div>
//                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Integrity</p>
//              </div>
//              <div className="flex flex-col items-center">
//                 <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-[#1e3a8a] mb-3"><Building2 size={20}/></div>
//                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Authority</p>
//              </div>
//              <div className="flex flex-col items-center">
//                 <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-[#1e3a8a] mb-3"><Users2 size={20}/></div>
//                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Partnership</p>
//              </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }




import React from 'react';
import { 
  Building2, Users2, Target, History, 
  Award, ShieldCheck, MapPin, Briefcase 
} from 'lucide-react';

export default function About() {
  const stats = [
    { label: "Experience", value: "20+ Years", icon: <History size={16} /> },
    { label: "Clients", value: "500+ Salons", icon: <Users2 size={16} /> },
    { label: "Location", value: "SIDCO Industrial", icon: <MapPin size={16} /> },
    { label: "Role", value: "Super Stockist", icon: <Award size={16} /> }
  ];

  return (
    <div className="pt-32 pb-20 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-16 border-l-4 border-[#b91c1c] pl-6 max-w-2xl">
          <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-2">Corporate Profile</p>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-none">
            Our <span className="text-slate-900 dark:text-white">Legacy</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-4 leading-relaxed font-medium">
            Since 2004, Surya Polymers has been a trusted leader in the SIDCO Industrial Estate, specializing as a premier distributor for professional beauty and skincare solutions.
          </p>
        </div>

        {/* Company Image & Intro Section */}
        <div className="flex flex-col lg:flex-row gap-12 mb-20 items-center">
          <div className="lg:w-1/2 relative">
            <div className="rounded-[3rem] overflow-hidden border-8 border-slate-50 dark:border-slate-900 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200" 
                alt="Surya Polymers Office" 
                className="w-full h-[400px] object-cover"
                onError={(e) => { e.target.src = "https://placehold.co/800x600/1e3a8a/white?text=Surya+Polymers+Industrial+Unit"; }}
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#b91c1c] text-white p-6 rounded-3xl shadow-xl hidden md:block">
              <p className="text-[10px] font-black uppercase tracking-widest">Established</p>
              <p className="text-2xl font-black">2004</p>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-6">
            <h3 className="text-xl font-bold text-[#1e3a8a] dark:text-blue-300 uppercase tracking-tight">
              Leading Skincare & Haircare Distribution in Chennai
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Surya Polymers was established in 2004 with keen focus on cosmetics, now handling as a super stockiest and distributer for various skin care and hair care products.
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed">
              Our commitment to excellence has made us the preferred partner for 500+ salons across Tamil Nadu. We bridge the gap between global manufacturing standards and local service excellence.
            </p>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <div className="text-[#b91c1c]">{stat.icon}</div>
                  <div>
                    <p className="text-slate-900 dark:text-white text-xs font-bold leading-none">{stat.value}</p>
                    <p className="text-[9px] text-slate-400 uppercase font-black tracking-tighter">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission & Vision Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="p-10 rounded-[3rem] bg-[#1e3a8a] text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Target size={120} />
            </div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-4 text-blue-300">Our Mission</h4>
            <p className="text-xs leading-relaxed opacity-90 font-medium">
              To empower professional salons by providing access to premium, authentic skincare and hair care brands as a reliable super stockist, ensuring consistent quality and availability.
            </p>
          </div>

          <div className="p-10 rounded-[3rem] bg-slate-900 border border-slate-800 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Briefcase size={120} />
            </div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-4 text-[#b91c1c]">Our Vision</h4>
            <p className="text-xs leading-relaxed opacity-90 font-medium">
              To be the most trusted B2B distribution network in South India for the cosmetic industry, known for our focus on genuine products and logistics excellence.
            </p>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="text-center">
          <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-8">Guided By Principles</p>
          <div className="flex flex-wrap justify-center gap-12">
             <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-[#1e3a8a] mb-3"><ShieldCheck size={20}/></div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Authenticity</p>
             </div>
             <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-[#1e3a8a] mb-3"><Building2 size={20}/></div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Distribution</p>
             </div>
             <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-[#1e3a8a] mb-3"><Users2 size={20}/></div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Partnership</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
}