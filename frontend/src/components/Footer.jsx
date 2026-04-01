import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12">
        
        {/* Brand Section */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            {/* Logo placeholder - replace src with your actual logo path */}
            <h3 className="text-2xl font-black tracking-tighter text-[#1e3a8a]">
              SURYA <span className="text-[#c23a2b]">POLYMERS</span>
            </h3>
          </div>
          <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-xs">
            Wholesale suppliers of premium cosmetics and salon essentials in Chennai. 
            Quality and Trust since decades.
          </p>
        </div>
        
        {/* Navigation Links */}
        <div className="flex flex-col gap-3 text-sm font-bold uppercase tracking-widest text-slate-400">
          <h4 className="text-[10px] font-black text-slate-900 mb-2 tracking-[0.3em]">Explore</h4>
          <Link to="/" className="hover:text-[#c23a2b] transition-colors">Home</Link>
          <Link to="/products" className="hover:text-[#c23a2b] transition-colors">Products</Link>
          <Link to="/contact" className="hover:text-[#c23a2b] transition-colors">Contact</Link>
        </div>

        {/* Contact/Address Section */}
        <div>
          <h4 className="text-[10px] font-black uppercase text-[#c23a2b] mb-4 tracking-[0.3em]">Visit Our Warehouse</h4>
          <address className="not-italic text-sm font-bold text-slate-800 leading-loose">
            No: D-8 Sidco Industrial Estate,<br />
            Mogappair East, Eri Scheme, Near S.B.I.O.A, School<br />
            Chennai - 600037
          </address>
          <div className="mt-4 flex flex-col gap-1">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Customer Service</p>
            <p className="text-sm font-bold text-[#1e3a8a]">surya_polymers2000@yahoo.co.in</p>
            <p className="text-sm font-bold text-[#1e3a8a]">044-43556251</p>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="text-center mt-12 pt-8 border-t border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
        © {new Date().getFullYear()} Surya Polymers. All rights reserved.
      </div>
    </footer>
  );
}