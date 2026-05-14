import { motion } from 'motion/react';

const products = [
  {
    name: "Classic Leather Sofa",
    category: "Living Room",
    price: "₹85,000",
    image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?q=80&w=2122&auto=format&fit=crop"
  },
  {
    name: "Oak Dining Table",
    category: "Dining",
    price: "₹45,000",
    image: "https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?q=80&w=1919&auto=format&fit=crop"
  },
  {
    name: "Minimalist Bed Frame",
    category: "Bedroom",
    price: "₹62,000",
    image: "https://images.unsplash.com/photo-1505693419148-4030a90182be?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Marble Coffee Table",
    category: "Living Room",
    price: "₹28,000",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=2069&auto=format&fit=crop"
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-32 bg-brand-cream" id="collections">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-brand-charcoal opacity-40 text-[9px] font-bold tracking-[0.4em] uppercase mb-4 block">Selected Works</span>
            <h2 className="text-5xl md:text-6xl font-serif tracking-tight">Featured <span className="italic font-light">Pieces</span></h2>
          </div>
          <p className="max-w-xs text-brand-charcoal/60 leading-relaxed text-[11px] uppercase tracking-widest">
            Handpicked designs that define modern living. Crafted with precision, designed for longevity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
          {products.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-8 bg-brand-beige shadow-sm">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-charcoal/0 group-hover:bg-brand-charcoal/10 transition-colors duration-500" />
                <button className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-brand-charcoal px-6 py-3 opacity-0 group-hover:opacity-100 transition-all duration-500 text-[10px] uppercase font-bold tracking-widest shadow-2xl translate-y-4 group-hover:translate-y-0">
                  Quick View
                </button>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-serif mb-1 group-hover:italic transition-all">{item.name}</h3>
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-brand-charcoal/40">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm font-medium tracking-tight whitespace-nowrap">{item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
