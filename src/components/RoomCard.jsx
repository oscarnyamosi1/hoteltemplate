import { motion } from "framer-motion";
import { Link } from "wouter";
import { Users, Maximize, Star, ArrowRight } from "lucide-react";

const FALLBACK_IMAGES = {
  suite: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  deluxe: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  villa: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80",
  family: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
  standard: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&q=80",
};

export default function RoomCard({ room, index = 0 }) {
  const img = room.imageUrl || FALLBACK_IMAGES[room.type] || FALLBACK_IMAGES.standard;
  const price = typeof room.pricePerNight === "number" ? room.pricePerNight : parseFloat(room.pricePerNight);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl glass border border-border hover-lift"
    >
      <div className="relative h-64 overflow-hidden">
        <img src={img} alt={room.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full glass-dark text-primary border border-primary/30 uppercase tracking-wide">{room.type}</span>
          {!room.available && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-destructive/20 text-destructive border border-destructive/30">Unavailable</span>
          )}
        </div>
        <div className="absolute bottom-4 right-4">
          <p className="text-xs text-white/60 text-right">from</p>
          <p className="text-2xl font-bold text-white">Ksh {price.toLocaleString()}</p>
          <p className="text-xs text-white/60 text-right">per night</p>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground mb-1">{room.name}</h3>
        {room.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{room.description}</p>
        )}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Users size={14} />
            <span className="text-xs">{room.capacity} guests</span>
          </div>
          {room.size && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Maximize size={14} />
              <span className="text-xs">{room.size}</span>
            </div>
          )}
          <div className="flex items-center gap-1 text-secondary ml-auto">
            <Star size={12} fill="currentColor" />
            <span className="text-xs">5.0</span>
          </div>
        </div>
        {room.amenities?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {room.amenities.slice(0, 3).map(a => (
              <span key={a} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-muted-foreground border border-primary/20">{a}</span>
            ))}
            {room.amenities.length > 3 && (
              <span className="text-xs px-2 py-0.5 rounded-full glass text-muted-foreground">+{room.amenities.length - 3}</span>
            )}
          </div>
        )}
        <Link href={`/rooms/${room.id}`}>
          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-primary/30 text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300 group/btn">
            View Room
            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
          </button>
        </Link>
      </div>
    </motion.div>
  );
}
