import { motion } from 'motion/react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-12 h-24 flex items-center justify-between">
        <div className="flex flex-col cursor-pointer pt-2" onClick={() => window.location.href = '/'}>
          <span className="text-xl font-serif tracking-tighter leading-none">NEW</span>
          <span className="text-xl font-serif tracking-tighter leading-none font-bold">KWALITY</span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold opacity-40 mt-1">Furniture</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-12 text-[10px] uppercase tracking-[0.2em] font-semibold opacity-70">
          <a href="#" className="hover:opacity-100 transition-opacity">Collection</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Living</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Bedroom</a>
          <a href="#" className="hover:opacity-100 transition-opacity">Dining</a>
          <a href="#" className="hover:opacity-100 transition-opacity">About</a>
        </div>

        <div className="flex items-center gap-6">
          <div className="w-12 h-12 rounded-full border border-brand-charcoal/10 flex items-center justify-center text-[10px] uppercase tracking-tighter cursor-pointer hover:bg-brand-charcoal hover:text-white transition-all" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={14} /> : 'Menu'}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-brand-cream border-b border-brand-charcoal/5 px-6 py-8 flex flex-col gap-6"
        >
          <a href="#" className="text-lg font-serif font-medium">Collection</a>
          <a href="#" className="text-lg font-serif font-medium">Living</a>
          <a href="#" className="text-lg font-serif font-medium">Bedroom</a>
          <a href="#" className="text-lg font-serif font-medium">Dining</a>
          <a href="#" className="text-lg font-serif font-medium">About</a>
        </motion.div>
      )}
    </nav>
  );
}
