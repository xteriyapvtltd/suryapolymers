

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, MessageCircle, ArrowRight, Zap, Factory 
} from 'lucide-react';

// --- ASSET IMPORTS (Imports ellam apdiye maintain pannittaen da) ---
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

export default function Products() {
  const [activeBrand, setActiveBrand] = useState("Schwarzkopf");
  const phoneNumber = "919840166611"; 

  const brands = [
    { name: "Schwarzkopf", logo: schwarzkopfLogo },
    { name: "Opal Herbals", logo: opalLogo },
    { name: "Cosmo Herbals", logo: cosmoLogo },
    { name: "Raaga Professional", logo: raagaLogo },
    { name: "VLCC", logo: vlccLogo },
    { name: "Vega Beauty", logo: vegaLogo },
    { name: "Lotus Herbals", logo: lotusLogo },
    { name: "Berina Professional", logo: berinaLogo },
    { name: "Richfeel Naturals", logo: richfeelLogo },
    { name: "Ayur Herbal", logo: ayurLogo }
  ];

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

  const handleWhatsAppEnquiry = (brandName, productName) => {
    const message = `Hello Surya Polymers, I am interested in bulk pricing for: ${brandName} - ${productName}. Please share the wholesale details.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="pt-32 pb-20 bg-white dark:bg-slate-950 transition-colors duration-500 min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-16 border-l-4 border-[#b91c1c] pl-6"
        >
          <p className="text-[10px] font-black text-[#b91c1c] uppercase tracking-[0.4em] mb-2">Inventory Catalog</p>
          <h2 className="text-3xl font-black uppercase tracking-tighter text-[#1e3a8a] dark:text-blue-400 leading-none">
            Wholesale <span className="text-slate-900 dark:text-white">Supply Chain</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-4 max-w-xl leading-relaxed font-medium">
            Authorized Super Stockist for premium salon brands. Select a brand below to explore our professional inventory.
          </p>
        </motion.div>

        {/* Brand Selector Tabs */}
        <div className="flex flex-wrap gap-6 mb-16 overflow-x-auto pb-6 scrollbar-hide cursor-pointer">
  {brands.map((brand) => (
    <motion.button
      key={brand.name}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setActiveBrand(brand.name)}
      className={`flex items-center gap-4 px-8 py-5 rounded-[2rem] font-black text-[12px] uppercase tracking-[0.2em] transition-all whitespace-nowrap cursor-pointer border-2 ${
        activeBrand === brand.name 
        ? "bg-[#1e3a8a] text-white border-[#1e3a8a] shadow-2xl shadow-blue-900/40" 
        : "bg-white dark:bg-slate-900 text-slate-500 border-slate-100 dark:border-slate-800 hover:border-[#b91c1c]/50 hover:text-[#b91c1c]"
      }`}
    >
      {/* Logo circle ippo w-12 h-12 (Munnadi w-8) */}
      <div className="w-12 h-12 rounded-full bg-white p-2 flex items-center justify-center overflow-hidden shadow-sm border border-slate-50">
        <img 
          src={brand.logo} 
          alt={brand.name} 
          className="max-w-full max-h-full object-contain" 
        />
      </div>
      {brand.name}
    </motion.button>
  ))}
</div>

        {/* Product Grid with Animations */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeBrand}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {brandInventory[activeBrand]?.map((item, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group flex flex-col bg-slate-50 dark:bg-slate-900/50 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 hover:border-[#b91c1c] transition-all duration-500 shadow-sm hover:shadow-2xl cursor-pointer"
              >
                {/* Product Image */}
                <div className="h-64 overflow-hidden bg-white relative">
                  <motion.img 
                    src={item.img} 
                    alt={item.name} 
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-contain p-6"
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-2 rounded-xl border border-slate-100">
                    <Package size={16} className="text-[#b91c1c]" />
                  </div>
                </div>
                
                {/* Details */}
                <div className="p-8 flex flex-col flex-1">
                  <h4 className="text-lg font-black text-[#1e3a8a] dark:text-white uppercase tracking-tight mb-2">
                    {item.name}
                  </h4>
                  <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-relaxed mb-8 flex-1">
                    {item.desc}
                  </p>
                  
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWhatsAppEnquiry(activeBrand, item.name);
                    }}
                    className="w-full bg-[#1e3a8a] hover:bg-[#b91c1c] text-white py-4 rounded-2xl font-black text-[9px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all shadow-lg cursor-pointer"
                  >
                    <MessageCircle size={14} /> Check Bulk Pricing <ArrowRight size={12} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Industrial Contact Footer */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-8 md:p-12 rounded-[3rem] bg-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800 relative overflow-hidden group"
        >
           <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:rotate-12 transition-transform duration-700">
              <Factory size={150} />
           </div>
           <div className="text-center md:text-left relative z-10">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b91c1c] mb-2">Direct Super Stockist Enquiry</p>
              <h3 className="text-2xl font-black uppercase tracking-tighter">Ravikumar Jayaraman</h3>
              <p className="text-xs opacity-60 font-medium italic">Authorized Distribution Unit, SIDCO Industrial Estate, Chennai</p>
           </div>
           <div className="flex gap-4 relative z-10">
              <motion.a 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="tel:+919840166611" 
                className="bg-[#b91c1c] px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 no-underline text-white cursor-pointer shadow-lg"
              >
                <Zap size={14} /> Call: 98401 66611
              </motion.a>
           </div>
        </motion.div>

      </div>
    </div>
  );
}