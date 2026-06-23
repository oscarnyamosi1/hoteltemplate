import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useListGallery } from "@/hooks/useApi";

const FALLBACK = [
  { id: 1, title: "Presidential Suite", category: "rooms", imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80" },
  { id: 2, title: "Infinity Pool", category: "amenities", imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80" },
  { id: 3, title: "Fine Dining", category: "dining", imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80" },
  { id: 4, title: "Private Beach", category: "resort", imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80" },
  { id: 5, title: "Special Villa", category: "rooms", imageUrl: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&q=80" },
  { id: 6, title: "Spa Treatment", category: "amenities", imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80" },
  { id: 7, title: "Water Sports", category: "activities", imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80" },
  { id: 8, title: "Sunset Bar", category: "dining", imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80" },
  { id: 9, title: "Overwater Bungalow", category: "rooms", imageUrl: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=1200&q=80" },
  { id: 10, title: "Coral Reef", category: "activities", imageUrl: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200&q=80" },
  { id: 11, title: "Aerial View", category: "resort", imageUrl: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1200&q=80" },
  { id: 12, title: "Night Sky", category: "resort", imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80" },
];

const CATEGORIES = ["all", "rooms", "dining", "amenities", "activities", "resort"];

export default function Gallery() {
  const [category, setCategory] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  const { data: apiItems = [] } = useListGallery();
  const items = apiItems.length > 0 ? apiItems : FALLBACK;

  const filtered = category === "all" ? items : items.filter(i => i.category === category);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prev = () => setLightbox((lightbox - 1 + filtered.length) % filtered.length);
  const next = () => setLightbox((lightbox + 1) % filtered.length);

  return (
    <div className="min-h-screen bg-background pt-24">
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Visual Journey</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">The <span className="font-serif italic text-gradient-gold">Gallery</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Experience the beauty of Junction hotel & Suites through our lens.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition-all ${category === c ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "glass border border-border text-muted-foreground hover:text-foreground"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filtered.map((item, i) => (
            <motion.div key={item.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl break-inside-avoid"
              onClick={() => openLightbox(i)}>
              <img src={item.imageUrl} alt={item.title} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 p-4">
                <ZoomIn size={24} className="text-white mb-2" />
                <p className="text-white text-sm font-medium text-center">{item.title}</p>
              </div>
              <div className="absolute bottom-3 left-3">
                <span className="glass-dark text-white text-xs px-2 py-0.5 rounded-full capitalize">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-white/70 hover:text-white z-10">
              <X size={28} />
            </button>
            <button onClick={prev} className="absolute left-6 text-white/70 hover:text-white z-10">
              <ChevronLeft size={36} />
            </button>
            <button onClick={next} className="absolute right-16 text-white/70 hover:text-white z-10">
              <ChevronRight size={36} />
            </button>
            <motion.div key={lightbox} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="max-w-5xl max-h-[85vh] w-full">
              <img src={filtered[lightbox]?.imageUrl} alt={filtered[lightbox]?.title}
                className="w-full h-full object-contain rounded-xl" />
              <p className="text-white/80 text-center mt-4 text-sm">{filtered[lightbox]?.title}</p>
              <p className="text-white/40 text-center text-xs">{lightbox + 1} / {filtered.length}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
