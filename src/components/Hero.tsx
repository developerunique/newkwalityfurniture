import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 bg-brand-cream overflow-hidden px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 w-full items-center">
        {/* Left Column: Typography */}
        <div className="md:col-span-6 flex flex-col justify-center relative">
          <div className="absolute -left-12 top-0 hidden lg:block">
            <span className="vertical-text text-[10px] uppercase tracking-[0.3em] opacity-40 -rotate-180">
              Crafted Comfort &bull; Designer Choice
            </span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[80px] lg:text-[120px] font-serif leading-[0.85] tracking-tight mb-8">
              Living <br />
              <span className="italic font-light opacity-80">Elegance</span>
            </h1>
            <p className="max-w-md text-sm leading-relaxed opacity-70">
              Discover the intersection of traditional craftsmanship and modern silhouette. 
              Our New Kwality collection redefines the home through solid teak and artisan upholstery.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-8">
              <button className="px-10 py-5 bg-brand-charcoal text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-charcoal/90 transition-all shadow-xl">
                View Catalog
              </button>
              <a href="#collections" className="text-[10px] font-bold uppercase tracking-[0.2em] border-b border-brand-charcoal pb-1 hover:opacity-70 transition-opacity">
                New Arrivals
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Visual Showcase */}
        <div className="md:col-span-6 flex items-center justify-center relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full aspect-[4/5] bg-brand-beige rounded-t-full flex items-center justify-center overflow-hidden shadow-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-muted/50 to-transparent opacity-50"></div>
            
            {/* Visual element - using a real image for better appeal but styled to theme */}
            <img 
              src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1965&auto=format&fit=crop" 
              alt="Designer Chair"
              className="w-[80%] h-[80%] object-contain mix-blend-multiply opacity-90"
              referrerPolicy="no-referrer"
            />

            <div className="absolute bottom-12 left-12">
              <span className="block text-sm font-serif italic text-brand-charcoal">The Heirloom Armchair</span>
              <span className="block text-[10px] uppercase tracking-widest opacity-60 text-brand-charcoal">Natural Walnut / Grey Linen</span>
            </div>
          </motion.div>

          {/* Overlapping element */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-8 -left-8 md:w-56 bg-white p-8 shadow-2xl flex flex-col justify-end border border-brand-charcoal/5"
          >
             <span className="text-sm font-bold text-brand-charcoal">01.</span>
             <span className="text-[10px] font-bold uppercase tracking-widest mt-2 text-brand-charcoal">Curated Materials</span>
             <div className="h-[1px] w-full bg-brand-charcoal/10 my-4"></div>
             <span className="text-[10px] leading-relaxed opacity-60 text-brand-charcoal">
               Sourced from certified sustainable plantations with artisanal oversight.
             </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
