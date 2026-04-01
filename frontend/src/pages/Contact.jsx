// import React from 'react';
// import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, ArrowUpRight } from 'lucide-react';

// export default function Contact() {
//   const contactInfo = {
//     name: "Surya Polymers",
//     address: "No.D-8, Sidco Industrial Estate, Mugappiar East, Eri Scheme, Chennai - 600 037.",
//     near: "Near S.B.I.O.A School",
//     phone: "+91 98401 66611",
//     landline: "044 - 4355 6251",
//     email: "surya_polymers2000@yahoo.co.in",
//     timing: "Mon - Sat: 10 AM - 7 PM",
//     // Exact Google Maps Directions Link
//     mapUrl: "https://www.google.com/maps/dir//Surya+Polymers,+D-8+Mogappair+East+Eri+Scheme,+Sidco+Industrial+Estate,+Mogappair,+Chennai,+Tamil+Nadu+600037"
//   };

//   return (
//     <div className="pt-32 pb-20 bg-white dark:bg-slate-950 transition-colors duration-500">
//       <div className="container mx-auto px-6">
        
//         {/* Header Section */}
//         <div className="mb-20 border-l-4 border-[#b91c1c] pl-8 max-w-3xl">
//           <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-3">Connect With Us</p>
//           <h2 className="text-4xl font-black uppercase tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-none">
//             Get A <span className="text-slate-900 dark:text-white text-5xl">Bulk Quote.</span>
//           </h2>
//           <p className="text-slate-500 dark:text-slate-400 text-xs mt-6 leading-relaxed font-medium max-w-xl">
//             Looking for a reliable supply partner? Fill out the form below or visit our warehouse in Mugappair for direct wholesale procurement.
//           </p>
//         </div>

//         {/* Grid Container - items-stretch for equal height */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
//           {/* Left Side: Contact Details & Map */}
//           <div className="lg:col-span-5 flex flex-col h-full space-y-6">
            
//             {/* Contact Info Box */}
//             <div className="bg-slate-50 dark:bg-slate-900/50 p-10 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 flex-grow">
//               <div className="space-y-10">
//                 <div className="flex items-start gap-5 group">
//                   <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-[#b91c1c] border border-slate-100 dark:border-slate-800 group-hover:bg-[#1e3a8a] group-hover:text-white transition-all shadow-sm flex-shrink-0">
//                     <MapPin size={24} />
//                   </div>
//                   <div>
//                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Our Warehouse</p>
//                     <p className="text-sm font-bold text-[#1e3a8a] dark:text-white leading-relaxed">
//                       {contactInfo.address} <br/>
//                       <span className="text-[#b91c1c] font-black uppercase text-[10px] tracking-wider">{contactInfo.near}</span>
//                     </p>
//                   </div>
//                 </div>

//                 <div className="space-y-8 pt-2">
//                   <div className="flex items-start gap-5">
//                     <div className="text-[#b91c1c] mt-1"><Phone size={20} /></div>
//                     <div>
//                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Direct Contact</p>
//                       <p className="text-sm font-bold text-[#1e3a8a] dark:text-white">{contactInfo.phone}</p>
//                       <p className="text-xs text-slate-400 font-medium">Landline: {contactInfo.landline}</p>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-5">
//                     <div className="text-[#b91c1c] mt-1"><Mail size={20} /></div>
//                     <div>
//                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Support</p>
//                       <p className="text-sm font-bold text-[#1e3a8a] dark:text-white break-all">{contactInfo.email}</p>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-5">
//                     <div className="text-[#b91c1c] mt-1"><Clock size={20} /></div>
//                     <div>
//                       <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Working Hours</p>
//                       <p className="text-sm font-bold text-[#1e3a8a] dark:text-white">{contactInfo.timing}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Map Box */}
//             <div className="relative group cursor-pointer overflow-hidden rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl h-[300px] flex-shrink-0">
//               <div 
//                 onClick={() => window.open(contactInfo.mapUrl, '_blank')}
//                 className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm"
//               >
//                 <div className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform">
//                   Get Directions <ArrowUpRight size={14} />
//                 </div>
//               </div>
//               <iframe 
//                 title="Surya Polymers Location"
//                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.1303883738543!2d80.18047037586526!3d13.090919912255627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266a3d0911fdf%3A0x17ddc722e659ae38!2sSurya+Polymers!5e0!3m2!1sen!2sin!4v1709462700000!5m2!1sen!2sin" 
//                 width="100%" 
//                 height="100%" 
//                 style={{ border: 0 }} 
//                 allowFullScreen="" 
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 className="grayscale group-hover:grayscale-0 transition-all duration-1000"
//               ></iframe>
//             </div>
//           </div>

//           {/* Right Side: Form (Restored Everything) */}
//           <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 p-12 rounded-[4rem] border border-slate-100 dark:border-slate-800 shadow-2xl flex flex-col justify-center">
//             <form className="space-y-8">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 <div className="space-y-3">
//                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Full Name</label>
//                   <input type="text" placeholder="Enter your name" className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" />
//                 </div>
//                 <div className="space-y-3">
//                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Business Entity</label>
//                   <input type="text" placeholder="Salon or Retail Outlet" className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                 <div className="space-y-3">
//                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Mobile Number</label>
//                   <input type="tel" placeholder="+91 00000 00000" className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" />
//                 </div>
//                 <div className="space-y-3">
//                   <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Email Address</label>
//                   <input type="email" placeholder="example@mail.com" className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" />
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Wholesale Requirements</label>
//                 <textarea rows="6" placeholder="List products, quantities, or industrial polymer specifications..." className="w-full bg-white dark:bg-slate-800 border-none rounded-[2.5rem] p-6 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm resize-none"></textarea>
//               </div>

//               <button className="w-full bg-[#1e3a8a] hover:bg-[#b91c1c] text-white py-6 rounded-3xl flex items-center justify-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-xl group">
//                 Submit Requirement <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//               </button>
//             </form>

//             <div className="mt-12 flex items-center gap-6 justify-center opacity-40">
//                <div className="h-[1px] flex-1 bg-slate-300 dark:bg-slate-700"></div>
//                <div className="flex gap-4">
//                   <Instagram size={16} className="hover:text-[#b91c1c] cursor-pointer transition-colors" />
//                   <Facebook size={16} className="hover:text-[#1e3a8a] cursor-pointer transition-colors" />
//                </div>
//                <div className="h-[1px] flex-1 bg-slate-300 dark:bg-slate-700"></div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }



import React, { useState } from 'react';
import axios from 'axios';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  // 1. Form State
  const [formData, setFormData] = useState({
    fullName: '',
    businessEntity: '',
    mobile: '',
    email: '',
    details: ''
  });

  // 2. Status State
  const [status, setStatus] = useState('idle'); 

  const contactInfo = {
    name: "Surya Polymers",
    address: "No.D-8, Sidco Industrial Estate, Mugappiar East, Eri Scheme, Chennai - 600 037.",
    near: "Near S.B.I.O.A School",
    phone: "+91 98401 66611",
    landline: "044 - 4355 6251",
    email: "surya_polymers2000@yahoo.co.in",
    timing: "Mon - Sat: 10 AM - 7 PM",
    mapUrl: "https://www.google.com/maps?q=No.D-8,Sidco+Industrial+Estate,Mugappiar+East,Chennai" 
  };

  // 3. Handle Submit logic
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      /** * Laravel API-ku 'Accept: application/json' romba mukkiyam.
       * 'category' field-ah Laravel Controller-ku yetha maari anupuran.
       */
      const response = await axios.post('/api/contact', {
        fullName: formData.fullName,
        category: formData.businessEntity, // businessEntity matches Laravel's 'category'
        email: formData.email,
        details: `Mobile: ${formData.mobile} | Requirements: ${formData.details}`
      }, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        setStatus('success');
        setFormData({ fullName: '', businessEntity: '', mobile: '', email: '', details: '' });
        // Return to idle after success
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      // Error vantha loading stop aagi AlertCircle kaatum
      console.error("Backend Error:", error.response ? error.response.data : "Network Error");
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="pt-32 pb-20 bg-white dark:bg-slate-950 transition-colors duration-500">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-20 border-l-4 border-[#b91c1c] pl-8 max-w-3xl">
          <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-3">Connect With Us</p>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-none">
            Get A <span className="text-slate-900 dark:text-white text-5xl">Bulk Quote.</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-6 leading-relaxed font-medium max-w-xl">
            Looking for a reliable supply partner? Fill out the form below or visit our warehouse in Mugappair for direct wholesale procurement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: Contact Details & Map */}
          <div className="lg:col-span-5 flex flex-col h-full space-y-6">
            <div className="bg-slate-50 dark:bg-slate-900/50 p-10 rounded-[3.5rem] border border-slate-100 dark:border-slate-800 flex-grow">
              <div className="space-y-10">
                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center text-[#b91c1c] border border-slate-100 dark:border-slate-800 group-hover:bg-[#1e3a8a] group-hover:text-white transition-all shadow-sm flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Our Warehouse</p>
                    <p className="text-sm font-bold text-[#1e3a8a] dark:text-white leading-relaxed">
                      {contactInfo.address} <br/>
                      <span className="text-[#b91c1c] font-black uppercase text-[10px] tracking-wider">{contactInfo.near}</span>
                    </p>
                  </div>
                </div>

                <div className="space-y-8 pt-2">
                  <div className="flex items-start gap-5">
                    <div className="text-[#b91c1c] mt-1"><Phone size={20} /></div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Direct Contact</p>
                      <p className="text-sm font-bold text-[#1e3a8a] dark:text-white">{contactInfo.phone}</p>
                      <p className="text-xs text-slate-400 font-medium">Landline: {contactInfo.landline}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="text-[#b91c1c] mt-1"><Mail size={20} /></div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Email Support</p>
                      <p className="text-sm font-bold text-[#1e3a8a] dark:text-white break-all">{contactInfo.email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Integration */}
            <div className="relative group cursor-pointer overflow-hidden rounded-[3.5rem] border border-slate-100 dark:border-slate-800 shadow-xl h-[300px] flex-shrink-0">
  <div 
    onClick={() => window.open("https://www.google.com/maps/dir//Surya+Polymers+D-8+Mogappair+East+Eri+Scheme+Sidco+Industrial+Estate+Chennai+Tamil+Nadu+600037/", '_blank')}
    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm"
  >
    <div className="bg-white text-slate-900 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform">
      Get Directions <ArrowUpRight size={14} />
    </div>
  </div>
  <iframe 
    title="Surya Polymers Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.1364234473855!2d80.18663857507851!3d13.090506387236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52640165996f25%3A0xc02146e273f0807b!2sSurya%20Polymers!5e0!3m2!1sen!2sin!4v1709545678901!5m2!1sen!2sin" 
    width="100%" 
    height="100%" 
    style={{ border: 0 }} 
    allowFullScreen="" 
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="grayscale group-hover:grayscale-0 transition-all duration-1000"
  ></iframe>
</div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 p-12 rounded-[4rem] border border-slate-100 dark:border-slate-800 shadow-2xl">
            
            {status === 'success' && (
              <div className="mb-8 p-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-3xl flex items-center gap-4 animate-in fade-in zoom-in duration-300">
                <CheckCircle2 className="text-green-500" size={30} />
                <div>
                  <p className="text-sm font-black text-green-800 dark:text-green-400 uppercase tracking-wider">Inquiry Transmitted!</p>
                  <p className="text-[10px] text-green-600 font-bold">Surya Polymers team will contact you shortly.</p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="mb-8 p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-3xl flex items-center gap-4 animate-in fade-in zoom-in duration-300">
                <AlertCircle className="text-red-500" size={30} />
                <div>
                  <p className="text-sm font-black text-red-800 dark:text-red-400 uppercase tracking-wider">Transmission Failed</p>
                  <p className="text-[10px] text-red-600 font-bold">Please check your connection or server settings.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="Enter your name" 
                    className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Business Entity</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.businessEntity}
                    onChange={(e) => setFormData({...formData, businessEntity: e.target.value})}
                    placeholder="Cosmetics" 
                    className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Mobile Number</label>
                  <input 
                    required 
                    type="tel" 
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    placeholder="+91 00000 00000" 
                    className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="example@mail.com" 
                    className="w-full bg-white dark:bg-slate-800 border-none rounded-3xl p-5 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm" 
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2">Wholesale Requirements</label>
                <textarea 
                  required 
                  rows="6" 
                  value={formData.details}
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                  placeholder="List products, quantities..." 
                  className="w-full bg-white dark:bg-slate-800 border-none rounded-[2.5rem] p-6 text-xs font-bold focus:ring-2 focus:ring-[#b91c1c] outline-none transition-all shadow-sm resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className={`w-full py-6 rounded-3xl flex items-center justify-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] transition-all shadow-xl group ${status === 'loading' ? 'bg-slate-400 cursor-not-allowed' : 'bg-[#1e3a8a] hover:bg-[#b91c1c] text-white'}`}
              >
                {status === 'loading' ? 'Processing...' : 'Submit Requirement'} 
                <Send size={16} className={status === 'loading' ? '' : "group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

