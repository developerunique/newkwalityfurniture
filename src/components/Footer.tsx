export default function Footer() {
  return (
    <footer className="bg-brand-cream border-t border-brand-charcoal/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3">
        {/* Location */}
        <div className="p-12 border-b md:border-b-0 md:border-r border-brand-charcoal/5 group">
          <span className="text-[9px] uppercase tracking-[0.3em] opacity-40 block mb-3 font-bold">Location</span>
          <p className="text-xs tracking-tight leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
            Gulnur Building, Near Chinchwad Railway Station <br />
            (Maladhakka), Chinchwad, District-Pune
          </p>
        </div>

        {/* Contact */}
        <div className="p-12 border-b md:border-b-0 md:border-r border-brand-charcoal/5 group">
          <span className="text-[9px] uppercase tracking-[0.3em] opacity-40 block mb-3 font-bold">Connect</span>
          <p className="text-xs tracking-tight leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
            +91 87674 76055 &bull; info@newkwalityfurniture.online
          </p>
          <div className="flex gap-3 mt-4">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-charcoal" />
            <div className="w-1.5 h-1.5 rounded-full border border-brand-charcoal" />
            <div className="w-1.5 h-1.5 rounded-full border border-brand-charcoal" />
          </div>
        </div>

        {/* Info */}
        <div className="p-12 flex flex-col justify-between items-start md:items-end">
          <div className="text-left md:text-right">
             <h4 className="text-[9px] uppercase tracking-[0.3em] opacity-40 mb-3 font-bold">Availability</h4>
             <p className="text-xs tracking-tight opacity-80 italic">Mon - Sat: 10:00 - 20:00</p>
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] opacity-30 mt-8">
            &copy; 2026 New Kwality Furniture &bull; Crafted with Integrity
          </span>
        </div>
      </div>
    </footer>
  );
}
