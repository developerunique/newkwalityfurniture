/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-charcoal selection:text-brand-cream">
      <Navbar />
      <Hero />
      
      <main>
        {/* Quality Assurance Section */}
        <section className="py-32 bg-brand-charcoal text-brand-cream overflow-hidden px-12">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 border-y border-white/10 py-16">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-white text-4xl italic font-serif">Original <br /> Craft</h3>
              <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-[0.3em] font-bold">
                Each piece inherits a legacy of master artisans.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-white text-4xl italic font-serif">Pure <br /> Materials</h3>
              <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-[0.3em] font-bold">
                Solid hardwoods and premium textiles only.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-6"
            >
              <h3 className="text-white text-4xl italic font-serif">Lifetime <br /> Assurance</h3>
              <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-[0.3em] font-bold">
                Furniture built to outlive the trends of today.
              </p>
            </motion.div>
          </div>
        </section>

        <Categories />
        <FeaturedProducts />

        {/* Brand Promise Section */}
        <section className="py-40 bg-brand-cream border-y border-brand-charcoal/5 px-12 overflow-hidden">
          <div className="max-w-5xl mx-auto text-center relative">
            <div className="absolute top-0 left-0 w-32 h-32 border-l border-t border-brand-charcoal/10" />
            <div className="absolute bottom-0 right-0 w-32 h-32 border-r border-b border-brand-charcoal/10" />
            
            <div className="py-20">
              <span className="text-brand-charcoal opacity-40 text-[9px] font-bold tracking-[0.5em] uppercase mb-12 block">The Manifesto</span>
              <h2 className="text-5xl md:text-[80px] font-serif leading-[1.1] tracking-tighter mb-16 px-4">
                Architecture for <br />
                <span className="italic font-light opacity-80">Interior Souls.</span>
              </h2>
              <p className="text-brand-charcoal/60 leading-relaxed max-w-xl mx-auto text-sm uppercase tracking-widest font-medium mb-16">
                We define the standard of premium living in Pune. Not just furniture, but a sensory experience of home.
              </p>
              <button className="text-[10px] font-bold tracking-[0.3em] uppercase border-b-2 border-brand-charcoal pb-2 hover:opacity-50 transition-opacity">
                Our Heritage
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
