import { motion } from 'motion/react';

const categories = [
  {
    name: 'Living Room',
    count: '150+ Items',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=1974&auto=format&fit=crop',
    span: 'col-span-2'
  },
  {
    name: 'Bedroom',
    count: '80+ Items',
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=2039&auto=format&fit=crop',
    span: 'col-span-1'
  },
  {
    name: 'Dining Space',
    count: '40+ Items',
    image: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=2070&auto=format&fit=crop',
    span: 'col-span-1'
  },
  {
    name: 'Home Office',
    count: '30+ Items',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=2070&auto=format&fit=crop',
    span: 'col-span-2'
  }
];

export default function Categories() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <span className="text-brand-charcoal opacity-40 text-[9px] font-bold tracking-[0.4em] uppercase mb-4 block">Store Directory</span>
          <h2 className="text-5xl md:text-6xl font-serif tracking-tight italic">Shop by <span className="not-italic">Environment</span></h2>
        </div>
        <a href="#" className="text-[10px] uppercase font-bold tracking-[0.2em] border-b border-brand-charcoal pb-1 hover:opacity-70 transition-opacity">
          See All curation
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {categories.map((cat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`group relative overflow-hidden h-[500px] ${idx % 3 === 0 ? 'md:col-span-2' : 'md:col-span-1'} bg-brand-beige`}
          >
            <img 
              src={cat.image} 
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 opacity-90 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-charcoal/10 group-hover:bg-brand-charcoal/0 transition-all duration-700" />
            <div className="absolute top-10 left-10">
              <span className="text-brand-charcoal text-[9px] font-bold tracking-[0.3em] uppercase mb-2 block opacity-60">
                {cat.count}
              </span>
              <h3 className="text-brand-charcoal text-2xl font-serif">
                {cat.name}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
