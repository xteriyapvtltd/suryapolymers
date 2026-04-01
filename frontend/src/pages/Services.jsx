import React from 'react';
import { 
  Truck, ShieldCheck, Zap, CheckCircle2, 
  FlaskConical, Globe, Award, Headphones 
} from 'lucide-react';

// Make sure "export default" is at the start to avoid SyntaxError
export default function Services() {
  const services = [
    { 
      title: "Wholesale Distribution", 
      desc: "Authorized bulk supply to premium salons and retail outlets across Tamil Nadu with GST compliance.", 
      icon: <Truck size={20} />,
      tag: "B2B Supply"
    },
    { 
      title: "Quality Assurance", 
      desc: "Every batch is verified for authenticity and shelf-life, ensuring 100% genuine international brands.", 
      icon: <ShieldCheck size={20} />,
      tag: "Certified"
    },
    { 
      title: "SIDCO Logistics", 
      desc: "Strategic dispatch from Mugappair SIDCO unit for same-day delivery within Chennai areas.", 
      icon: <Zap size={20} />,
      tag: "Fast Track"
    },
    { 
      title: "Custom Formulation", 
      desc: "Consultancy for specialized chemical compounds and polymers based on industrial requirements.", 
      icon: <FlaskConical size={20} />,
      tag: "Industrial"
    },
    { 
      title: "Brand Sourcing", 
      desc: "Direct tie-ups with global cosmetic giants like L'Oreal, Lotus, and Shahnaz Husain.", 
      icon: <Globe size={20} />,
      tag: "Global Reach"
    },
    { 
      title: "Business Consulting", 
      desc: "Helping new salon entrepreneurs select the right inventory within their specific wholesale budgets.", 
      icon: <Award size={20} />,
      tag: "Expertise"
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="container mx-auto px-6">
        
        {/* Header Section - Professional Small Fonts */}
        <div className="mb-20 border-l-4 border-[#b91c1c] pl-6 max-w-2xl">
          <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-2">Our Capabilities</p>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-none">
            Strategic <span className="text-slate-900 dark:text-white">Services</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-4 leading-relaxed font-medium">
            Operating from SIDCO Industrial Estate. We provide end-to-end support for the salon professional and industrial polymer sectors.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="group p-8 rounded-[2.5rem] bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-[#b91c1c] transition-all duration-500 cursor-pointer hover:shadow-2xl relative overflow-hidden"
            >
              {/* Background Accent Decorative */}
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#1e3a8a]/5 rounded-full group-hover:bg-[#b91c1c]/10 transition-colors"></div>

              <div className="mb-6 inline-flex p-3 rounded-2xl bg-white dark:bg-slate-800 text-[#1e3a8a] group-hover:text-[#b91c1c] shadow-sm transition-colors duration-500">
                {service.icon}
              </div>

              <p className="text-[9px] font-black text-[#b91c1c] uppercase tracking-widest mb-2 opacity-70">
                {service.tag}
              </p>
              
              <h3 className="text-lg font-bold mb-3 text-[#1e3a8a] dark:text-blue-300 uppercase tracking-tight">
                {service.title}
              </h3>
              
              <p className="text-slate-500 dark:text-slate-400 text-[11px] font-medium leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Support Banner */}
        <div className="mt-20 p-8 rounded-[3rem] bg-slate-900 dark:bg-[#1e3a8a] text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 shadow-xl">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-[#b91c1c] flex items-center justify-center animate-pulse">
              <Headphones size={20} />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase tracking-widest">Priority B2B Support</h4>
              <p className="text-[10px] text-slate-400">Direct enquiry for bulk wholesale quotes and SIDCO stock availability.</p>
            </div>
          </div>
          <button 
            onClick={() => window.open('https://wa.me/919840166611', '_blank')}
            className="whitespace-nowrap bg-white text-slate-900 px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#b91c1c] hover:text-white transition-all cursor-pointer"
          >
            Partner With Us
          </button>
        </div>
      </div>
    </div>
  );
}