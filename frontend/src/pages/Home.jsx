
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   ArrowRight, Star, ShieldCheck, Zap, Award, 
//   Package, Users, Factory, Building2, Truck 
// } from 'lucide-react';

// export default function Home() {
//   const brands = ["Schwarzkopf", "Opal Herbals", "Cosmo Herbals", "Raaga Professional", "VLCC", "Vega Beauty", "Lotus Herbals","Berina Professional","Richfeel Naturals","Ayur Herbal"];

//   return (
//     <div className="pt-20 overflow-hidden">
      
//       {/* 1. HERO SECTION - Navy & Crimson Theme */}
//       <section className="relative py-20 lg:py-32 px-6 overflow-hidden">
//         <div className="container mx-auto grid lg:grid-cols-2 items-center gap-12">
//           <div className="z-10">
//             {/* Badge using Crimson Red from your logo */}
//             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/30 text-[#b91c1c] text-[10px] font-black uppercase tracking-widest mb-6 border border-red-100 dark:border-red-900">
//               <Star size={12} fill="currentColor" /> Est. 2000 | No.1 in Mogappair
//             </div>
//             <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-[0.9] mb-6 uppercase">
//               Reliable <br /> <span className="text-[#b91c1c]">Cosmetic Supply.</span>
//             </h1>
//             <p className="text-slate-500 dark:text-slate-400 text-lg mb-10 max-w-lg leading-relaxed font-medium">
//               Surya Polymers: Your premier B2B gateway for authentic salon professional kits and high-performance skin aesthetics.
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <Link to="/products" className="bg-[#1e3a8a] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#b91c1c] transition-all shadow-xl shadow-blue-900/20">
//                 View Inventory <ArrowRight size={18} />
//               </Link>
//               <Link to="/contact" className="px-8 py-4 border-2 border-slate-200 dark:border-slate-800 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
//                 Bulk Quote
//               </Link>
//             </div>
//           </div>
          
//           <div className="relative">
//             {/* Real Image Replacement for Hero */}
//             <div className="w-full aspect-square rounded-[4rem] overflow-hidden relative border-2 border-slate-100 dark:border-slate-800 shadow-2xl">
//                <img 
//                 src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&q=80&w=1000" 
//                 alt="Premium Salon Products"
//                 className="absolute inset-0 w-full h-full object-cover"
//                />
//                <div className="absolute inset-0 bg-gradient-to-tr from-[#1e3a8a]/40 to-transparent"></div>
//                <div className="relative p-12 flex flex-col justify-end h-full">
//                   <div className="space-y-2 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
//                     <div className="h-1 w-20 bg-[#b91c1c] rounded-full"></div>
//                     <div className="text-2xl font-black text-white uppercase italic">Premium Distribution</div>
//                   </div>
//                </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 2. STATS SECTION - Dark Industrial Look */}
//       <section className="bg-[#1e3a8a] py-16">
//         <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
//             {[
//                 { label: "Products in Stock", val: "5000+" },
//                 { label: "Partner Salons", val: "1200+" },
//                 { label: "Years of Trust", val: "26" },
//                 { label: "Cities Covered", val: "15+" }
//             ].map((stat, i) => (
//                 <div key={i} className="text-center border-r border-white/10 last:border-none">
//                     <h4 className="text-white text-4xl font-black mb-1">{stat.val}</h4>
//                     <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
//                 </div>
//             ))}
//         </div>
//       </section>

//       {/* 3. BRAND LOGO CLOUD */}
//       <section className="py-16 border-b border-slate-100 dark:border-slate-800">
//         <div className="container mx-auto px-6 text-center">
//           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12 italic">Direct Distribution Rights For</p>
//           <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
//             {brands.map(brand => (
//               <span key={brand} className="text-xl font-black text-[#1e3a8a] dark:text-slate-300 tracking-tighter uppercase">{brand}</span>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 4. HERITAGE & INFRASTRUCTURE - With Real Industrial Images */}
//       <section className="py-24 bg-slate-50 dark:bg-slate-950">
//         <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//             <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-4 pt-12">
//                     <div className="h-64 rounded-3xl overflow-hidden border border-[#b91c1c]/20">
//                       <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Warehouse"/>
//                     </div>
//                     <div className="h-48 bg-[#1e3a8a] rounded-3xl flex flex-col items-center justify-center text-white p-6 text-center">
//                       <Building2 size={32} className="mb-2 opacity-50"/>
//                       <span className="font-black text-xl uppercase tracking-tighter">SIDCO ESTATE UNIT</span>
//                     </div>
//                 </div>
//                 <div className="space-y-4">
//                     <div className="h-48 rounded-3xl overflow-hidden">
//                       <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Logistics"/>
//                     </div>
//                     <div className="h-64 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
//                       <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Stock"/>
//                     </div>
//                 </div>
//             </div>
//             <div>
//                 <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 leading-none">Located in the heart of <br/> <span className="text-[#1e3a8a]">Industrial Chennai.</span></h2>
//                 <p className="text-slate-600 dark:text-slate-400 mb-8 font-medium">Operating from the SIDCO Industrial Estate in Mogappair, our centralized warehouse ensures lightning-fast logistics to every corner of the city.</p>
//                 <ul className="space-y-4">
//                     {['Government Approved Sidco Unit', 'Temperature Controlled Storage', 'Dedicated QC Team'].map((item, i) => (
//                         <li key={i} className="flex items-center gap-3 font-bold text-sm text-[#1e3a8a] dark:text-blue-400">
//                             <div className="w-2 h-2 bg-[#b91c1c] rounded-full"></div> {item}
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         </div>
//       </section>

//       {/* 5. WHY CHOOSE SURYA POLYMERS */}
//       <section className="py-24">
//         <div className="container mx-auto px-6">
//           <div className="grid md:grid-cols-3 gap-16">
//             <div className="group space-y-4">
//               <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
//                 <Factory size={28} />
//               </div>
//               <h3 className="text-xl font-black uppercase tracking-tight">Direct from Source</h3>
//               <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">By eliminating middlemen, we provide the most competitive B2B rates for luxury cosmetics.</p>
//             </div>
//             <div className="group space-y-4">
//               <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
//                 <Users size={28} />
//               </div>
//               <h3 className="text-xl font-black uppercase tracking-tight">Business Consulting</h3>
//               <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">We don't just sell; we help you curate the right inventory mix for your salon's clientele.</p>
//             </div>
//             <div className="group space-y-4">
//               <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
//                 <Award size={28} />
//               </div>
//               <h3 className="text-xl font-black uppercase tracking-tight">Originality Check</h3>
//               <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Each product batch is verified for authenticity. We prioritize your brand's reputation.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 6. BUSINESS CARD FOOTER CALL-TO-ACTION */}
//       <section className="py-24 container mx-auto px-6">
//         <div className="bg-[#1e3a8a] rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
//           {/* Background Image with Overlay */}
//           <img 
//             src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1200" 
//             className="absolute inset-0 w-full h-full object-cover opacity-20"
//             alt="Consultation"
//           />
//           <div className="relative z-10">
//             <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 uppercase leading-none">Ready to partner <br /> with Surya?</h2>
//             <p className="text-blue-100 max-w-md mx-auto mb-10 font-medium italic">Contact Ravikumar Jayaraman at our Mogappair East office for wholesale enquiries.</p>
//             <div className="flex flex-col md:flex-row justify-center gap-6">
//               <a href="tel:+919840166611" className="bg-white text-[#1e3a8a] px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all">Call Now</a>
//               <Link to="/contact" className="border-2 border-white/30 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-[#b91c1c] transition-all">Send Email Enquiry</Link>
//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }

// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Star, ArrowRight, Building2, Factory, Users, Award, X } from 'lucide-react';

// // --- ASSET IMPORTS ---
// import ayurLogo from '../assets/brand-logo/ayur-logo1.png';
// import berinaLogo from '../assets/brand-logo/berina-logo.jpeg';
// import cosmoLogo from '../assets/brand-logo/cosmo-logo.png';
// import lotusLogo from '../assets/brand-logo/Lotus-Herbals-logo.png';
// import opalLogo from '../assets/brand-logo/opal-logo.png';
// import raagaLogo from '../assets/brand-logo/raanga-logo.jpg';
// import richfeelLogo from '../assets/brand-logo/richfeel-logo.jpeg';
// import schwarzkopfLogo from '../assets/brand-logo/schwarzkopf-vector-logo.png';
// import vegaLogo from '../assets/brand-logo/vega-logo.webp';
// import vlccLogo from '../assets/brand-logo/vlcc-logo.jpeg';

// import ayurColdCream from '../assets/ayur-herbalcoldcream.jpg';
// import ayurCleaningMilk from '../assets/ayur-herbaldeepcleaningmilk.jpg';
// import ayurHeena from '../assets/ayur-herbalheenapowder.jpg';
// import ayurSoya from '../assets/ayur-herbalmostirisingsoyaprotien.avif';
// import ayurMultani from '../assets/ayur-multanimatti.jpg';
// import berinaColor from '../assets/berina-haircolor.jpg';
// import berinaScalp from '../assets/berina-hairscalp.jpg';
// import berinaSpa from '../assets/berina-hairspa.avif';
// import berinaHeat from '../assets/berina-heatprotectspray.jpg';
// import berinaSilver from '../assets/berina-silverproshampoo.jpg';
// import berinaSpray from '../assets/berina-superfirmholdhairspray.jpg';
// import cosmoAnti from '../assets/cosmo-anti.jpg';
// import cosmoCharcoal from '../assets/cosmo-charcol.jpg';
// import cosmoDiamond from '../assets/cosmo-daimond.webp';
// import cosmoGold from '../assets/cosmo-gold.jpg';
// import cosmoPapaya from '../assets/cosmo-papayafacescrub.jpg';
// import cosmoWhitening from '../assets/cosmo-whitening.jpg';
// import lotusLip from '../assets/lotus-liplush.jpg';
// import lotusPhyto from '../assets/lotus-phytorx.webp';
// import lotusSafeSun from '../assets/lotus-safesun.jpg';
// import lotusSkinWhite from '../assets/lotus-skinwhitening.webp';
// import lotusTeaTree from '../assets/lotus-teatreeface.jpg';
// import lotusWhiteGlow from '../assets/lotus-whiteglowskin.jpg';
// import opalAloe from '../assets/opalherbals-aloevera.jpg';
// import opalFaceKit from '../assets/opalherbals-facekit.jpg';
// import opalScrub from '../assets/opalherbals-facescrub.jpg';
// import opalNourish from '../assets/opalherbals-nourshing.jpg';
// import opalSpf from '../assets/opalherbals-spf50.webp';
// import opalWhite from '../assets/opalherbals-whiteining.jpg';
// import raagaDandruff from '../assets/raaga-antidandruff.jpg';
// import raagaSpa from '../assets/raaga-hairspa.jpg';
// import raagaPro10 from '../assets/raaga-pro10.jpg';
// import raagaStem from '../assets/raaga-stemcells.jpg';
// import raagaWax from '../assets/raaga-wax.avif';
// import richfeelArgan from '../assets/richfeel-arganhairmask.jpg';
// import richfeelBrahmi from '../assets/richfeel-brahmijamborandi.jpg';
// import richfeelCalendula from '../assets/richfeel-calendulaanti-dandruf.jpg';
// import richfeelGold from '../assets/richfeel-luxurygoldfacial.jpg';
// import richfeelWhite from '../assets/richfeel-skinwhiteningfacialkit.jpg';
// import richfeelSun from '../assets/richfeel-sunshinespf30.jpg';
// import schBC from '../assets/schwarzkopf-bc.jpeg';
// import schGlatt from '../assets/schwarzkopf-glatt.jpg';
// import schIgora from '../assets/schwarzkopf-igora.jpg';
// import schOsis from '../assets/schwarzkopf-osis.jpg';
// import schSpa from '../assets/schwarzkopf-spa.jpeg';
// import vega3in1 from '../assets/vega-3inhairstyler.jpg';
// import vegaFaceBrush from '../assets/vega-facialcleaningbrush.jpg';
// import vegaDryer from '../assets/vega-hairdyer.jpg';
// import vegaStraight from '../assets/vega-hairstraightner.jpg';
// import vegaMakeup from '../assets/vega-makeupbrush.jpg';
// import vegaComb from '../assets/vega-paddletailcombs.jpg';
// import vlccAntiTan from '../assets/vlcc-antitan.jpg';
// import vlccFairGlow from '../assets/vlcc-fairglow.webp';
// import vlccGold from '../assets/vlcc-goldbeach.jpg';
// import vlccHenna from '../assets/vlcc-naturalsciencesheena.webp';
// import vlccPapaya from '../assets/vlcc-puppaya.jpg';
// import vlccShape from '../assets/vlcc-shapeup.jpg';

// export default function Home() {
//   const [selectedBrand, setSelectedBrand] = useState(null);

//   const brands = [
//     "Schwarzkopf", "Opal Herbals", "Cosmo Herbals", "Raaga Professional", 
//     "VLCC", "Vega Beauty", "Lotus Herbals", "Berina Professional", 
//     "Richfeel Naturals", "Ayur Herbal"
//   ];

//   const brandLogos = {
//     "Schwarzkopf": schwarzkopfLogo,
//     "Opal Herbals": opalLogo,
//     "Cosmo Herbals": cosmoLogo,
//     "Raaga Professional": raagaLogo,
//     "VLCC": vlccLogo,
//     "Vega Beauty": vegaLogo,
//     "Lotus Herbals": lotusLogo,
//     "Berina Professional": berinaLogo,
//     "Richfeel Naturals": richfeelLogo,
//     "Ayur Herbal": ayurLogo
//   };

//   const brandInventory = {
//     "Ayur Herbal": [
//       { name: "Skin Toner", desc: "Refreshing herbal toner for all skin types.", img: ayurCleaningMilk },
//       { name: "Deep Cleansing Milk", desc: "Gentle dirt and makeup removal formula.", img: ayurCleaningMilk },
//       { name: "Soya Moisturizer", desc: "Nutrition-rich daily moisturizing lotion.", img: ayurSoya },
//       { name: "Cold Cream", desc: "Intensive protection for dry winter skin.", img: ayurColdCream },
//       { name: "Henna Powder", desc: "Natural conditioning for radiant hair.", img: ayurHeena },
//       { name: "Multani Mitti", desc: "Pure clay pack for deep oil control.", img: ayurMultani }
//     ],
//     "Raaga Professional": [
//       { name: "Liposoluble Wax", desc: "Premium hair removal for smooth skin.", img: raagaWax },
//       { name: "Pro-10 Facial", desc: "Complete 10-step professional facial.", img: raagaPro10 },
//       { name: "Anti-Dandruff", desc: "Effective scalp treatment solution.", img: raagaDandruff },
//       { name: "Argan Spa", desc: "Deep hydration for treated hair.", img: raagaSpa },
//       { name: "Stem Cell Kit", desc: "Advanced anti-ageing skin therapy.", img: raagaStem }
//     ],
//     "VLCC": [
//       { name: "Anti-Tan Kit", desc: "Instant tan removal and brightening.", img: vlccAntiTan },
//       { name: "Gold Bleach", desc: "Luxurious golden glow with moisture.", img: vlccGold },
//       { name: "Papaya Facial", desc: "Natural fruit enzyme deep cleansing.", img: vlccPapaya },
//       { name: "Shape Up Gel", desc: "Herbal body toning and firming gel.", img: vlccShape },
//       { name: "Fair Glow", desc: "Brightening lotion for radiant tone.", img: vlccFairGlow },
//       { name: "Natural Henna", desc: "Botanical hair color and conditioning.", img: vlccHenna }
//     ],
//     "Vega Beauty": [
//         { name: "Hair Dryer", desc: "High-power pro drying tool.", img: vegaDryer },
//         { name: "Straightener", desc: "Smooth ceramic plate styling.", img: vegaStraight },
//         { name: "Makeup Brushes", desc: "Pro set for flawless makeup.", img: vegaMakeup },
//         { name: "Styling Combs", desc: "Anti-static hair management.", img: vegaComb },
//         { name: "3-in-1 Styler", desc: "Multi-functional hair styling.", img: vega3in1 },
//         { name: "Face Brush", desc: "Deep pore facial cleansing.", img: vegaFaceBrush }
//     ],
//     "Lotus Herbals": [
//         { name: "Safe Sun", desc: "Matte gel non-greasy sunscreen.", img: lotusSafeSun },
//         { name: "WhiteGlow", desc: "Skin whitening and brightening gel.", img: lotusWhiteGlow },
//         { name: "Tea Tree", desc: "Oil-control face wash for acne.", img: lotusTeaTree },
//         { name: "PhytoRX", desc: "Professional botanical skin care.", img: lotusPhyto },
//         { name: "Lip Lush", desc: "Hydrating tinted lip therapy.", img: lotusLip },
//         { name: "Skin Whitening", desc: "Instant brightening facial kit.", img: lotusSkinWhite }
//     ],
//     "Berina Professional": [
//         { name: "Hair Color", desc: "Vibrant permanent hair coloring.", img: berinaColor },
//         { name: "Hair Spa", desc: "Repair mask for damaged hair.", img: berinaSpa },
//         { name: "Heat Protect", desc: "Styling shield for hair safety.", img: berinaHeat },
//         { name: "Scalp Revitalizer", desc: "Tonic for healthy hair roots.", img: berinaScalp },
//         { name: "Silver Shampoo", desc: "Anti-yellowing pro shampoo.", img: berinaSilver },
//         { name: "Hair Spray", desc: "Super firm hold styling spray.", img: berinaSpray }
//     ],
//     "Richfeel Naturals": [
//         { name: "Brahmi Oil", desc: "Herbal oil for hair fall control.", img: richfeelBrahmi },
//         { name: "Calendula", desc: "Anti-dandruff scalp protection.", img: richfeelCalendula },
//         { name: "Argan Mask", desc: "Hydrating therapy for dry hair.", img: richfeelArgan },
//         { name: "Gold Facial", desc: "Premium glow skin treatment.", img: richfeelGold },
//         { name: "Whitening Kit", desc: "Targeted dark spot reduction.", img: richfeelWhite },
//         { name: "Sunshield", desc: "UV protection for Indian skin.", img: richfeelSun }
//     ],
//     "Cosmo Herbals": [
//         { name: "Gold Facial", desc: "Luxury radiance facial therapy.", img: cosmoGold },
//         { name: "Diamond Polish", desc: "Exfoliating skin brightening polish.", img: cosmoDiamond },
//         { name: "Anti Acne", desc: "Herbal pimple control formula.", img: cosmoAnti },
//         { name: "Charcoal Mask", desc: "Deep detox pore cleansing.", img: cosmoCharcoal },
//         { name: "Papaya Scrub", desc: "Fruit enzyme skin exfoliation.", img: cosmoPapaya },
//         { name: "Whitening", desc: "Brightening skin tone cream.", img: cosmoWhitening }
//     ],
//     "Schwarzkopf": [
//         { name: "BC Bonacure", desc: "Advanced hair repair therapy.", img: schBC },
//         { name: "Glatt", desc: "Professional hair straightening.", img: schGlatt },
//         { name: "Igora", desc: "Pro-grade permanent hair color.", img: schIgora },
//         { name: "Osis+", desc: "Creative hair styling products.", img: schOsis },
//         { name: "Hair Spa", desc: "Rejuvenating salon treatment.", img: schSpa }
//     ],
//     "Opal Herbals": [
//         { name: "Aloe Vera", desc: "Soothing deep cleansing gel.", img: opalAloe },
//         { name: "Face Kit", desc: "Complete pro salon facial kit.", img: opalFaceKit },
//         { name: "Face Scrub", desc: "Apricot skin polishing scrub.", img: opalScrub },
//         { name: "Nourishing", desc: "Fruit-based skin massage cream.", img: opalNourish },
//         { name: "SPF 50", desc: "High protection herbal sunblock.", img: opalSpf },
//         { name: "Whitening", desc: "Botanical skin brightening mask.", img: opalWhite }
//     ]
//   };

//   return (
//     <div className="pt-20 overflow-hidden bg-white dark:bg-slate-950">
      
//       {/* 1. HERO SECTION */}
//       <section className="relative py-20 lg:py-32 px-6 overflow-hidden">
//         <div className="container mx-auto grid lg:grid-cols-2 items-center gap-12">
//           <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="z-10">
//             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/30 text-[#b91c1c] text-[10px] font-black uppercase tracking-widest mb-6 border border-red-100 dark:border-red-900">
//               <Star size={12} fill="currentColor" /> Est. 2000 | No.1 in Mogappair
//             </div>
//             <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-[0.9] mb-6 uppercase">
//               Reliable <br /> <span className="text-[#b91c1c]">Cosmetic Supply.</span>
//             </h1>
//             <p className="text-slate-500 dark:text-slate-400 text-lg mb-10 max-w-lg leading-relaxed font-medium">
//               Surya Polymers: Your premier B2B gateway for authentic salon professional kits and high-performance skin aesthetics.
//             </p>
//             <div className="flex flex-wrap gap-4">
//               <Link to="/products" className="bg-[#1e3a8a] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#b91c1c] transition-all shadow-xl shadow-blue-900/20">
//                 View Inventory <ArrowRight size={18} />
//               </Link>
//               <Link to="/contact" className="px-8 py-4 border-2 border-slate-200 dark:border-slate-800 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
//                 Bulk Quote
//               </Link>
//             </div>
//           </motion.div>
          
//           <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative">
//             <div className="w-full aspect-square rounded-[4rem] overflow-hidden relative border-2 border-slate-100 dark:border-slate-800 shadow-2xl">
//                <img src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&q=80&w=1000" alt="Premium Salon Products" className="absolute inset-0 w-full h-full object-cover" />
//                <div className="absolute inset-0 bg-gradient-to-tr from-[#1e3a8a]/40 to-transparent"></div>
//                <div className="relative p-12 flex flex-col justify-end h-full">
//                   <div className="space-y-2 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
//                     <div className="h-1 w-20 bg-[#b91c1c] rounded-full"></div>
//                     <div className="text-2xl font-black text-white uppercase italic">Premium Distribution</div>
//                   </div>
//                </div>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       {/* 2. STATS SECTION */}
//       <section className="bg-[#1e3a8a] py-16">
//         <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
//             {[
//                 { label: "Products in Stock", val: "5000+" },
//                 { label: "Partner Salons", val: "1200+" },
//                 { label: "Years of Trust", val: "26" },
//                 { label: "Cities Covered", val: "15+" }
//             ].map((stat, i) => (
//                 <div key={i} className="text-center border-r border-white/10 last:border-none">
//                     <h4 className="text-white text-4xl font-black mb-1">{stat.val}</h4>
//                     <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
//                 </div>
//             ))}
//         </div>
//       </section>

//       {/* 3. BRAND LOGO CLOUD */}
//       <section className="py-16 border-b border-slate-100 dark:border-slate-800">
//         <div className="container mx-auto px-6 text-center">
//           <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12 italic">Direct Distribution Rights For - Click to Enquire</p>
//           <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
//             {brands.map(brand => (
//               <button 
//                 key={brand} 
//                 onClick={() => setSelectedBrand(brand)}
//                 className="group flex flex-col items-center gap-3 transition-all grayscale hover:grayscale-0 cursor-pointer"
//               >
//                 <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center p-3 border border-slate-100 dark:border-slate-800 group-hover:border-[#b91c1c]/30 shadow-sm overflow-hidden bg-white">
//                   <img 
//                     src={brandLogos[brand]} 
//                     alt={brand} 
//                     className="max-w-full max-h-full object-contain"
//                     onError={(e) => {
//                       e.target.src = "https://www.google.com/s2/favicons?domain=google.com&sz=128"; 
//                     }}
//                   />
//                 </div>
//                 <span className="text-[10px] font-black text-[#1e3a8a] dark:text-slate-300 uppercase tracking-widest">{brand}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 4. HERITAGE & INFRASTRUCTURE */}
//       <section className="py-24 bg-slate-50 dark:bg-slate-950">
//         <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
//             <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-4 pt-12">
//                     <div className="h-64 rounded-3xl overflow-hidden border border-[#b91c1c]/20">
//                       <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Warehouse"/>
//                     </div>
//                     <div className="h-48 bg-[#1e3a8a] rounded-3xl flex flex-col items-center justify-center text-white p-6 text-center">
//                       <Building2 size={32} className="mb-2 opacity-50"/>
//                       <span className="font-black text-xl uppercase tracking-tighter">SIDCO ESTATE UNIT</span>
//                     </div>
//                 </div>
//                 <div className="space-y-4">
//                     <div className="h-48 rounded-3xl overflow-hidden">
//                       <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Logistics"/>
//                     </div>
//                     <div className="h-64 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
//                       <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Stock"/>
//                     </div>
//                 </div>
//             </div>
//             <div>
//                 <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 leading-none">Located in the heart of <br/> <span className="text-[#1e3a8a]">Industrial Chennai.</span></h2>
//                 <p className="text-slate-600 dark:text-slate-400 mb-8 font-medium">Operating from the SIDCO Industrial Estate in Mogappair, our centralized warehouse ensures lightning-fast logistics.</p>
//                 <ul className="space-y-4">
//                     {['Government Approved Sidco Unit', 'Temperature Controlled Storage', 'Dedicated QC Team'].map((item, i) => (
//                         <li key={i} className="flex items-center gap-3 font-bold text-sm text-[#1e3a8a] dark:text-blue-400">
//                             <div className="w-2 h-2 bg-[#b91c1c] rounded-full"></div> {item}
//                         </li>
//                     ))}
//                 </ul>
//             </div>
//         </div>
//       </section>

//       {/* 5. WHY CHOOSE SURYA POLYMERS */}
//       <section className="py-24">
//         <div className="container mx-auto px-6">
//           <div className="grid md:grid-cols-3 gap-16">
//             <div className="group space-y-4">
//               <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
//                 <Factory size={28} />
//               </div>
//               <h3 className="text-xl font-black uppercase tracking-tight">Direct from Source</h3>
//               <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">By eliminating middlemen, we provide the most competitive B2B rates for luxury cosmetics.</p>
//             </div>
//             <div className="group space-y-4">
//               <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
//                 <Users size={28} />
//               </div>
//               <h3 className="text-xl font-black uppercase tracking-tight">Business Consulting</h3>
//               <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">We help you curate the right inventory mix for your salon's clientele.</p>
//             </div>
//             <div className="group space-y-4">
//               <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
//                 <Award size={28} />
//               </div>
//               <h3 className="text-xl font-black uppercase tracking-tight">Originality Check</h3>
//               <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Each product batch is verified for authenticity. We prioritize your brand's reputation.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 6. BUSINESS CARD FOOTER */}
//       <section className="py-24 container mx-auto px-6">
//         <div className="bg-[#1e3a8a] rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
//           <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Consultation" />
//           <div className="relative z-10">
//             <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 uppercase leading-none">Ready to partner <br /> with Surya?</h2>
//             <p className="text-blue-100 max-w-md mx-auto mb-10 font-medium italic">Contact Ravikumar Jayaraman at our Mogappair East office for wholesale enquiries.</p>
//             <div className="flex flex-col md:flex-row justify-center gap-6">
//               <a href="tel:+919840166611" className="bg-white text-[#1e3a8a] px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all">Call Now</a>
//               <Link to="/contact" className="border-2 border-white/30 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-[#b91c1c] transition-all">Send Email Enquiry</Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 7. DYNAMIC POPUP MODAL - THE ULTIMATE FIXED BUTTON FIX */}
//       <AnimatePresence>
//         {selectedBrand && (
//           <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            
//             {/* Backdrop */}
//             <motion.div 
//               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               onClick={() => setSelectedBrand(null)}
//               className="absolute inset-0 bg-[#1e3a8a]/95 backdrop-blur-xl"
//             />

//             {/* --- THE STICKY CLOSE BUTTON (Fixed to screen, not modal) --- */}
//             <button 
//               onClick={() => setSelectedBrand(null)}
//               className="fixed top-8 right-8 flex items-center gap-3 bg-[#b91c1c] text-white px-8 py-4 rounded-full shadow-[0_10px_30px_rgba(185,28,28,0.5)] hover:bg-black transition-all cursor-pointer z-[2000] border-4 border-white active:scale-90"
//             >
//               <span className="font-black text-sm uppercase tracking-[0.2em]">Close</span>
//               <X size={28} strokeWidth={4} />
//             </button>

//             {/* Modal Content */}
//             <motion.div 
//               initial={{ scale: 0.9, opacity: 0, y: 20 }} 
//               animate={{ scale: 1, opacity: 1, y: 0 }} 
//               exit={{ scale: 0.9, opacity: 0, y: 20 }}
//               className="bg-white dark:bg-slate-900 rounded-[3rem] w-full max-w-5xl p-6 md:p-12 relative shadow-2xl z-10 overflow-hidden"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <div className="mb-8 text-center">
//                 <div className="inline-block px-4 py-1 rounded-full bg-red-50 text-[#b91c1c] text-[10px] font-black uppercase tracking-[0.3em] mb-4">
//                   Surya Polymers Inventory
//                 </div>
//                 <h2 className="text-4xl md:text-5xl font-black text-[#1e3a8a] dark:text-blue-400 uppercase tracking-tighter">
//                   {selectedBrand}
//                 </h2>
//               </div>

//               {/* Products Grid - Optimized for no-scroll on desktop, scroll on mobile */}
//               <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-y-auto max-h-[70vh] md:max-h-none pr-2">
//                 {brandInventory[selectedBrand]?.slice(0, 6).map((product, idx) => (
//                   <motion.div 
//                     key={idx} 
//                     whileHover={{ y: -5 }}
//                     className="bg-slate-50 dark:bg-slate-800/50 rounded-3xl p-4 md:p-6 border border-slate-100 dark:border-slate-800 group transition-all"
//                   >
//                     <div className="h-28 md:h-40 rounded-2xl overflow-hidden mb-4 bg-white flex items-center justify-center shadow-inner">
//                       <img src={product.img} alt={product.name} className="max-w-full max-h-full object-contain p-2" />
//                     </div>
//                     <h4 className="font-black text-[12px] md:text-sm uppercase text-[#1e3a8a] dark:text-blue-200 mb-1 truncate">{product.name}</h4>
//                     <p className="text-[10px] text-slate-500 mb-4 h-8 line-clamp-2 leading-tight">{product.desc}</p>
//                     <Link to="/contact" className="flex items-center justify-between w-full bg-[#1e3a8a] text-white p-3 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-[#b91c1c] transition-colors">
//                       Enquire <ArrowRight size={14} />
//                     </Link>
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }










import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowRight, Building2, Factory, Users, Award, X } from 'lucide-react';

// --- ASSET IMPORTS ---
import ayurLogo from '../assets/brand-logo/ayur-logo1.png';
import berinaLogo from '../assets/brand-logo/berina-logo.jpeg';
import cosmoLogo from '../assets/brand-logo/cosmo-logo.png';
import lotusLogo from '../assets/brand-logo/Lotus-Herbals-logo.png';
import opalLogo from '../assets/brand-logo/opal-logo.png';
import raagaLogo from '../assets/brand-logo/raanga-logo.jpg';
import richfeelLogo from '../assets/brand-logo/richfeel-logo.jpeg';
import schwarzkopfLogo from '../assets/brand-logo/schwarzkopf-vector-logo.png';
import vegaLogo from '../assets/brand-logo/vega-logo.webp';
import vlccLogo from '../assets/brand-logo/vlcc-logo.jpeg';

import ayurColdCream from '../assets/ayur-herbalcoldcream.jpg';
import ayurCleaningMilk from '../assets/ayur-herbaldeepcleaningmilk.jpg';
import ayurHeena from '../assets/ayur-herbalheenapowder.jpg';
import ayurSoya from '../assets/ayur-herbalmostirisingsoyaprotien.avif';
import ayurMultani from '../assets/ayur-multanimatti.jpg';
import berinaColor from '../assets/berina-haircolor.jpg';
import berinaScalp from '../assets/berina-hairscalp.jpg';
import berinaSpa from '../assets/berina-hairspa.avif';
import berinaHeat from '../assets/berina-heatprotectspray.jpg';
import berinaSilver from '../assets/berina-silverproshampoo.jpg';
import berinaSpray from '../assets/berina-superfirmholdhairspray.jpg';
import cosmoAnti from '../assets/cosmo-anti.jpg';
import cosmoCharcoal from '../assets/cosmo-charcol.jpg';
import cosmoDiamond from '../assets/cosmo-daimond.webp';
import cosmoGold from '../assets/cosmo-gold.jpg';
import cosmoPapaya from '../assets/cosmo-papayafacescrub.jpg';
import cosmoWhitening from '../assets/cosmo-whitening.jpg';
// import lotusLip from '../assets/lotus-liplush.jpg';
// import lotusPhyto from '../assets/lotus-phytorx.webp';
import lotusSafeSun from '../assets/lotus-safesun.jpg';
import lotusSkinWhite from '../assets/lotus-whiteglowgelcream.webp';
import lotusGoldKit from '../assets/lotus-goldkit.webp';
import lotusTeaTree from '../assets/lotus-teatreeface.jpg';
import lotusWhiteGlow from '../assets/lotus-whiteglowskin.jpg';
import opalAloe from '../assets/opalherbals-aloevera.jpg';
import opalFaceKit from '../assets/opalherbals-facekit.jpg';
import opalScrub from '../assets/opalherbals-facescrub.jpg';
import opalNourish from '../assets/opalherbals-nourshing.jpg';
import opalSpf from '../assets/opalherbals-spf50.webp';
import opalWhite from '../assets/opalherbals-whiteining.jpg';
import raagaDandruff from '../assets/raaga-antidandruff.jpg';
import raagaSpa from '../assets/raaga-hairspa.jpg';
import raagaPro10 from '../assets/raaga-pro10.jpg';
import raagaStem from '../assets/raaga-stemcells.jpg';
import raagaWax from '../assets/raaga-wax.avif';
import richfeelArgan from '../assets/richfeel-arganhairmask.jpg';
import richfeelBrahmi from '../assets/richfeel-brahmijamborandi.jpg';
import richfeelCalendula from '../assets/richfeel-calendulaanti-dandruf.jpg';
import richfeelGold from '../assets/richfeel-luxurygoldfacial.jpg';
import richfeelWhite from '../assets/richfeel-skinwhiteningfacialkit.jpg';
import richfeelSun from '../assets/richfeel-sunshinespf30.jpg';
import schBC from '../assets/schwarzkopf-bc.jpeg';
import schGlatt from '../assets/schwarzkopf-glatt2.webp';
import schIgora from '../assets/schwarzkopf-igora.jpg';
import schOsis from '../assets/schwarzkopf-osis.jpg';
import schSpa from '../assets/schwarzkopf-spa.jpeg';
import vega3in1 from '../assets/vega-3inhairstyler.jpg';
import vegaFaceBrush from '../assets/vega-facialcleaningbrush.jpg';
import vegaDryer from '../assets/vega-hairdyer.jpg';
import vegaStraight from '../assets/vega-hairstraightner.jpg';
import vegaMakeup from '../assets/vega-makeupbrush.jpg';
import vegaComb from '../assets/vega-paddletailcombs.jpg';
import vlccAntiTan from '../assets/vlcc-antitan.jpg';
import vlccFairGlow from '../assets/vlcc-fairglow.webp';
import vlccGold from '../assets/vlcc-goldbeach.jpg';
import vlccHenna from '../assets/vlcc-naturalsciencesheena.webp';
import vlccPapaya from '../assets/vlcc-puppaya.jpg';
import vlccShape from '../assets/vlcc-shapeup.jpg';

export default function Home() {
  const [selectedBrand, setSelectedBrand] = useState(null);

  const brands = [
    "Schwarzkopf", "Opal Herbals", "Cosmo Herbals", "Raaga Professional", 
    "VLCC", "Vega Beauty", "Lotus Herbals", "Berina Professional", 
    "Richfeel Naturals", "Ayur Herbal"
  ];

  const brandLogos = {
    "Schwarzkopf": schwarzkopfLogo,
    "Opal Herbals": opalLogo,
    "Cosmo Herbals": cosmoLogo,
    "Raaga Professional": raagaLogo,
    "VLCC": vlccLogo,
    "Vega Beauty": vegaLogo,
    "Lotus Herbals": lotusLogo,
    "Berina Professional": berinaLogo,
    "Richfeel Naturals": richfeelLogo,
    "Ayur Herbal": ayurLogo
  };

  const brandInventory = {
    "Ayur Herbal": [
      { name: "Skin Toner", desc: "Refreshing herbal toner for all skin types.", img: ayurCleaningMilk },
      { name: "Deep Cleansing Milk", desc: "Gentle dirt and makeup removal formula.", img: ayurCleaningMilk },
      { name: "Soya Moisturizer", desc: "Nutrition-rich daily moisturizing lotion.", img: ayurSoya },
      { name: "Cold Cream", desc: "Intensive protection for dry winter skin.", img: ayurColdCream },
      { name: "Henna Powder", desc: "Natural conditioning for radiant hair.", img: ayurHeena },
      { name: "Multani Mitti", desc: "Pure clay pack for deep oil control.", img: ayurMultani }
    ],
    "Raaga Professional": [
      { name: "Liposoluble Wax", desc: "Premium hair removal for smooth skin.", img: raagaWax },
      { name: "Pro-10 Facial", desc: "Complete 10-step professional facial.", img: raagaPro10 },
      { name: "Anti-Dandruff", desc: "Effective scalp treatment solution.", img: raagaDandruff },
      { name: "Argan Spa", desc: "Deep hydration for treated hair.", img: raagaSpa },
      { name: "Stem Cell Kit", desc: "Advanced anti-ageing skin therapy.", img: raagaStem }
    ],
    "VLCC": [
      { name: "Anti-Tan Kit", desc: "Instant tan removal and brightening.", img: vlccAntiTan },
      { name: "Gold Bleach", desc: "Luxurious golden glow with moisture.", img: vlccGold },
      { name: "Papaya Facial", desc: "Natural fruit enzyme deep cleansing.", img: vlccPapaya },
      { name: "Shape Up Gel", desc: "Herbal body toning and firming gel.", img: vlccShape },
      { name: "Fair Glow", desc: "Brightening lotion for radiant tone.", img: vlccFairGlow },
      { name: "Natural Henna", desc: "Botanical hair color and conditioning.", img: vlccHenna }
    ],
    "Vega Beauty": [
        { name: "Hair Dryer", desc: "High-power pro drying tool.", img: vegaDryer },
        { name: "Straightener", desc: "Smooth ceramic plate styling.", img: vegaStraight },
        { name: "Makeup Brushes", desc: "Pro set for flawless makeup.", img: vegaMakeup },
        { name: "Styling Combs", desc: "Anti-static hair management.", img: vegaComb },
        { name: "3-in-1 Styler", desc: "Multi-functional hair styling.", img: vega3in1 },
        { name: "Face Brush", desc: "Deep pore facial cleansing.", img: vegaFaceBrush }
    ],
    "Lotus Herbals": [
        { name: "Safe Sun", desc: "Matte gel non-greasy sunscreen.", img: lotusSafeSun },
        { name: "WhiteGlow", desc: "Skin whitening and brightening gel.", img: lotusWhiteGlow },
        { name: "Tea Tree", desc: "Oil-control face wash for acne.", img: lotusTeaTree },
        { name: "Gold Kit", desc: "Premium botanical facial kit for a deep-cleansed.", img: lotusGoldKit },
        { name: "White Glow Gel", desc: "Hydrating tinted lip therapy that repairs dry lips with a smooth, glossy finish.", img: lotusSkinWhite },
        
    ],
    "Berina Professional": [
        { name: "Hair Color", desc: "Vibrant permanent hair coloring.", img: berinaColor },
        { name: "Hair Spa", desc: "Repair mask for damaged hair.", img: berinaSpa },
        { name: "Heat Protect", desc: "Styling shield for hair safety.", img: berinaHeat },
        { name: "Scalp Revitalizer", desc: "Tonic for healthy hair roots.", img: berinaScalp },
        { name: "Silver Shampoo", desc: "Anti-yellowing pro shampoo.", img: berinaSilver },
        { name: "Hair Spray", desc: "Super firm hold styling spray.", img: berinaSpray }
    ],
    "Richfeel Naturals": [
        { name: "Brahmi Oil", desc: "Herbal oil for hair fall control.", img: richfeelBrahmi },
        { name: "Calendula", desc: "Anti-dandruff scalp protection.", img: richfeelCalendula },
        { name: "Argan Mask", desc: "Hydrating therapy for dry hair.", img: richfeelArgan },
        { name: "Gold Facial", desc: "Premium glow skin treatment.", img: richfeelGold },
        { name: "Whitening Kit", desc: "Targeted dark spot reduction.", img: richfeelWhite },
        { name: "Sunshield", desc: "UV protection for Indian skin.", img: richfeelSun }
    ],
    "Cosmo Herbals": [
        { name: "Gold Facial", desc: "Luxury radiance facial therapy.", img: cosmoGold },
        { name: "Diamond Polish", desc: "Exfoliating skin brightening polish.", img: cosmoDiamond },
        { name: "Anti Acne", desc: "Herbal pimple control formula.", img: cosmoAnti },
        { name: "Charcoal Mask", desc: "Deep detox pore cleansing.", img: cosmoCharcoal },
        { name: "Papaya Scrub", desc: "Fruit enzyme skin exfoliation.", img: cosmoPapaya },
        { name: "Whitening", desc: "Brightening skin tone cream.", img: cosmoWhitening }
    ],
    "Schwarzkopf": [
        { name: "BC Bonacure", desc: "Advanced hair repair therapy.", img: schBC },
        { name: "Glatt", desc: "Professional hair straightening.", img: schGlatt },
        { name: "Igora", desc: "Pro-grade permanent hair color.", img: schIgora },
        { name: "Osis+", desc: "Creative hair styling products.", img: schOsis },
        { name: "Hair Spa", desc: "Rejuvenating salon treatment.", img: schSpa }
    ],
    "Opal Herbals": [
        { name: "Aloe Vera", desc: "Soothing deep cleansing gel.", img: opalAloe },
        { name: "Face Kit", desc: "Complete pro salon facial kit.", img: opalFaceKit },
        { name: "Face Scrub", desc: "Apricot skin polishing scrub.", img: opalScrub },
        { name: "Nourishing", desc: "Fruit-based skin massage cream.", img: opalNourish },
        { name: "SPF 50", desc: "High protection herbal sunblock.", img: opalSpf },
        { name: "Whitening", desc: "Botanical skin brightening mask.", img: opalWhite }
    ]
  };

  return (
    <div className="pt-20 overflow-hidden bg-white dark:bg-slate-950">
      
      {/* 1. HERO SECTION */}
      <section className="relative py-20 lg:py-32 px-6 overflow-hidden">
        <div className="container mx-auto grid lg:grid-cols-2 items-center gap-12">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/30 text-[#b91c1c] text-[10px] font-black uppercase tracking-widest mb-6 border border-red-100 dark:border-red-900">
              <Star size={12} fill="currentColor" /> Est. 2000 | No.1 in Mogappair
            </div>
            <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-[0.9] mb-6 uppercase">
              Reliable <br /> <span className="text-[#b91c1c]">Cosmetic Supply.</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg mb-10 max-w-lg leading-relaxed font-medium">
              Surya Polymers: Your premier B2B gateway for authentic salon professional kits and high-performance skin aesthetics.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/products" className="bg-[#1e3a8a] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#b91c1c] transition-all shadow-xl shadow-blue-900/20">
                View Inventory <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="px-8 py-4 border-2 border-slate-200 dark:border-slate-800 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                Bulk Quote
              </Link>
            </div>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative">
            <div className="w-full aspect-square rounded-[4rem] overflow-hidden relative border-2 border-slate-100 dark:border-slate-800 shadow-2xl">
               <img src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&q=80&w=1000" alt="Premium Salon Products" className="absolute inset-0 w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-tr from-[#1e3a8a]/40 to-transparent"></div>
               <div className="relative p-12 flex flex-col justify-end h-full">
                  <div className="space-y-2 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
                    <div className="h-1 w-20 bg-[#b91c1c] rounded-full"></div>
                    <div className="text-2xl font-black text-white uppercase italic">Premium Distribution</div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="bg-[#1e3a8a] py-16">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
                { label: "Products in Stock", val: "5000+" },
                { label: "Partner Salons", val: "1200+" },
                { label: "Years of Trust", val: "26" },
                { label: "Cities Covered", val: "15+" }
            ].map((stat, i) => (
                <div key={i} className="text-center border-r border-white/10 last:border-none">
                    <h4 className="text-white text-4xl font-black mb-1">{stat.val}</h4>
                    <p className="text-blue-200 text-[10px] font-bold uppercase tracking-widest">{stat.label}</p>
                </div>
            ))}
        </div>
      </section>

    {/* 3. BRAND LOGO CLOUD */}
  <section className="py-20 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
    <div className="container mx-auto px-4 text-center">
      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-16 italic">
        Direct Distribution Rights For - Click to Enquire
      </p>
      
      {/* max-w-7xl kuduthuruken, so nalla viddharaa perusa varum */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 md:gap-10 justify-items-center">
        {brands.map(brand => (
          <button 
            key={brand} 
            onClick={() => setSelectedBrand(brand)}
            className="group flex flex-col items-center gap-4 transition-all grayscale hover:grayscale-0 cursor-pointer"
          >
            {/* Box size ippo perusu: w-32 h-32 md:w-44 md:h-44 */}
            <div className="w-32 h-32 md:w-44 md:h-44 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center p-6 border-2 border-slate-100 dark:border-slate-800 group-hover:border-[#b91c1c]/40 shadow-md group-hover:shadow-xl transition-all duration-300 overflow-hidden">
              <img 
                src={brandLogos[brand]} 
                alt={brand} 
                className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = "https://www.google.com/s2/favicons?domain=google.com&sz=128"; 
                }}
              />
            </div>
            {/* Font size and weight-ah konjam increase panniruken */}
            <span className="text-[12px] font-black text-[#1e3a8a] dark:text-slate-200 uppercase tracking-[0.2em] text-center group-hover:text-[#b91c1c] transition-colors">
              {brand}
            </span>
          </button>
        ))}
      </div>
    </div>
  </section>

      {/* 4. HERITAGE & INFRASTRUCTURE */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                    <div className="h-64 rounded-3xl overflow-hidden border border-[#b91c1c]/20">
                      <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Warehouse"/>
                    </div>
                    <div className="h-48 bg-[#1e3a8a] rounded-3xl flex flex-col items-center justify-center text-white p-6 text-center">
                      <Building2 size={32} className="mb-2 opacity-50"/>
                      <span className="font-black text-xl uppercase tracking-tighter">SIDCO ESTATE UNIT</span>
                    </div>
                </div>
                <div className="space-y-4">
                    <div className="h-48 rounded-3xl overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Logistics"/>
                    </div>
                    <div className="h-64 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800">
                      <img src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover" alt="Stock"/>
                    </div>
                </div>
            </div>
            <div>
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 leading-none">Located in the heart of <br/> <span className="text-[#1e3a8a]">Industrial Chennai.</span></h2>
                <p className="text-slate-600 dark:text-slate-400 mb-8 font-medium">Operating from the SIDCO Industrial Estate in Mogappair, our centralized warehouse ensures lightning-fast logistics.</p>
                <ul className="space-y-4">
                    {['Government Approved Sidco Unit', 'Temperature Controlled Storage', 'Dedicated QC Team'].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 font-bold text-sm text-[#1e3a8a] dark:text-blue-400">
                            <div className="w-2 h-2 bg-[#b91c1c] rounded-full"></div> {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE SURYA POLYMERS */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="group space-y-4">
              <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
                <Factory size={28} />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight">Direct from Source</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">By eliminating middlemen, we provide the most competitive B2B rates for luxury cosmetics.</p>
            </div>
            <div className="group space-y-4">
              <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
                <Users size={28} />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight">Business Consulting</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">We help you curate the right inventory mix for your salon's clientele.</p>
            </div>
            <div className="group space-y-4">
              <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl text-[#b91c1c] border border-red-50 group-hover:bg-[#b91c1c] group-hover:text-white transition-all">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight">Originality Check</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">Each product batch is verified for authenticity. We prioritize your brand's reputation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BUSINESS CARD FOOTER */}
      <section className="py-24 container mx-auto px-6">
        <div className="bg-[#1e3a8a] rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-2xl">
          <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Consultation" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8 uppercase leading-none">Ready to partner <br /> with Surya?</h2>
            <p className="text-blue-100 max-w-md mx-auto mb-10 font-medium italic">Contact Ravikumar Jayaraman at our Mogappair East office for wholesale enquiries.</p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <a href="tel:+919840166611" className="bg-white text-[#1e3a8a] px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all">Call Now</a>
              <Link to="/contact" className="border-2 border-white/30 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-[#b91c1c] transition-all">Send Email Enquiry</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DYNAMIC POPUP MODAL - THE FINAL LAYER FIX */}
      <AnimatePresence>
        {selectedBrand && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            
            {/* Backdrop with higher blur */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedBrand(null)}
              className="absolute inset-0 bg-[#000]/90 backdrop-blur-2xl"
            />

            {/* Modal Content - Forced Z-index above EVERYTHING */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 30 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="bg-white dark:bg-slate-900 rounded-[3rem] w-full max-w-6xl p-6 md:p-14 relative shadow-[0_0_100px_rgba(0,0,0,0.8)] z-[1001] overflow-hidden border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* --- CLOSE BUTTON: INSIDE MODAL, ABSOLUTE POSITION --- */}
              <button 
                onClick={() => setSelectedBrand(null)}
                className="absolute top-6 right-6 md:top-10 md:right-10 flex items-center gap-2 bg-[#b91c1c] text-white px-6 py-4 rounded-full shadow-2xl hover:bg-black transition-all cursor-pointer z-[1005] active:scale-95"
              >
                <span className="font-black text-[10px] uppercase tracking-widest">Close</span>
                <X size={24} strokeWidth={4} />
              </button>
              
              <div className="mb-12 text-center md:text-left">
                <div className="inline-block px-4 py-1 rounded-full bg-red-50 text-[#b91c1c] text-[10px] font-black uppercase tracking-[0.3em] mb-4">
                  Surya Polymers | Distribution
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-[#1e3a8a] dark:text-blue-400 uppercase tracking-tighter">
                  {selectedBrand}
                </h2>
              </div>

              {/* Grid with its own scroll context to prevent overall page scroll issues */}
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 overflow-y-auto max-h-[60vh] md:max-h-[50vh] pr-4 custom-scrollbar">
                {brandInventory[selectedBrand]?.map((product, idx) => (
                  <motion.div 
                    key={idx} 
                    className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl p-4 md:p-8 border border-slate-100 dark:border-slate-800 group transition-all"
                  >
                    <div className="h-32 md:h-48 rounded-2xl overflow-hidden mb-6 bg-white flex items-center justify-center shadow-sm">
                      <img src={product.img} alt={product.name} className="max-w-full max-h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <h4 className="font-black text-sm md:text-base uppercase text-[#1e3a8a] dark:text-blue-200 mb-2 truncate">{product.name}</h4>
                    <p className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400 mb-6 h-10 line-clamp-2 leading-relaxed italic">{product.desc}</p>
                    <Link to="/contact" className="flex items-center justify-between w-full bg-[#1e3a8a] text-white p-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#b91c1c] transition-all">
                      Check Stock <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}