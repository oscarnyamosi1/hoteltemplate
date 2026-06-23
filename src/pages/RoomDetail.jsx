import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { Users, Maximize, ArrowLeft, Star, CheckCircle } from "lucide-react";
import { useGetRoom } from "@/hooks/useApi";

const FALLBACK = {
  id: 1, name: "Presidential Suite", type: "suite", pricePerNight: 12000, capacity: 4, available: true,
  imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
  images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80","https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80","https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80"],
  amenities: ["Ocean View","Private Pool","24hr Butler","King Bed","Spa Bath","Gourmet Minibar","Outdoor Terrace","Curated Wine Cellar"],
  size: "180m²", description: "The Presidential Suite represents the absolute pinnacle of luxury at Junction hotel & Suites. Offering panoramic ocean views from every room, this suite features a private swimming pool, personal butler service, and an exclusive dining terrace. Curated by our Head of Design, every detail reflects our commitment to creating transformative experiences."
};

export default function RoomDetail() {
  const { id } = useParams();
  const [activeImg, setActiveImg] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const { data: room = FALLBACK } = useGetRoom({ pathParams: { id: Number(id) || 1 } });

  const price = typeof room.pricePerNight === "number" ? room.pricePerNight : parseFloat(room.pricePerNight || "0");
  const allImages = [room.imageUrl, ...(room.images || [])].filter(Boolean);
  if (allImages.length === 0) allImages.push("https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80");

  const nights = checkIn && checkOut ? Math.max(1, Math.floor((new Date(checkOut) - new Date(checkIn)) / 86400000)) : 1;
  const total = price * nights;

  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Link href="/rooms">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-8 transition-colors group">
            <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" /> Back to Rooms
          </button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Main image */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative h-80 md:h-[500px] rounded-3xl overflow-hidden mb-4">
              <img src={allImages[activeImg]} alt={room.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="glass-dark px-3 py-1 rounded-full text-xs text-primary border border-primary/30 uppercase">{room.type}</span>
                {!room.available && <span className="bg-destructive/20 text-destructive px-3 py-1 rounded-full text-xs border border-destructive/30">Unavailable</span>}
              </div>
            </motion.div>
            {/* Thumbnails */}
            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
                {allImages.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)}
                    className={`shrink-0 w-20 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? "border-primary" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Room info */}
            <div className="mt-8">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-3xl font-bold">{room.name}</h1>
                <div className="flex items-center gap-1 text-secondary shrink-0">
                  <Star size={16} fill="currentColor" />
                  <span className="font-semibold">5.0</span>
                </div>
              </div>
              <div className="flex items-center gap-6 mb-6 text-muted-foreground">
                <div className="flex items-center gap-2"><Users size={16} /><span className="text-sm">{room.capacity} guests</span></div>
                {room.size && <div className="flex items-center gap-2"><Maximize size={16} /><span className="text-sm">{room.size}</span></div>}
                <span className="text-sm capitalize">{room.type}</span>
              </div>
              {room.description && <p className="text-muted-foreground leading-relaxed mb-8">{room.description}</p>}

              {/* Amenities */}
              {room.amenities?.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4">Amenities & Features</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {room.amenities.map(a => (
                      <div key={a} className="flex items-center gap-2.5 glass rounded-xl px-3 py-2.5 border border-border">
                        <CheckCircle size={14} className="text-primary shrink-0" />
                        <span className="text-sm text-foreground">{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Booking sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-strong rounded-3xl p-6 border border-border sticky top-28">
              <div className="mb-5">
                <p className="text-xs text-muted-foreground">Starting from</p>
                <p className="text-3xl font-bold text-gradient-cyan">Ksh {price.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">per night</p>
              </div>

              <div className="space-y-3 mb-5">
                {[
                  { label: "Check-in", value: checkIn, setter: setCheckIn, type: "date" },
                  { label: "Check-out", value: checkOut, setter: setCheckOut, type: "date" },
                ].map(f => (
                  <div key={f.label}>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">{f.label}</label>
                    <input type={f.type} value={f.value} onChange={e => f.setter(e.target.value)}
                      className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 transition-colors" />
                  </div>
                ))}
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1 block">Guests</label>
                  <select value={guests} onChange={e => setGuests(Number(e.target.value))}
                    className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 appearance-none">
                    {Array.from({ length: room.capacity }, (_, i) => i + 1).map(n => (
                      <option key={n} value={n} className="bg-card">{n} Guest{n > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
              </div>

              {checkIn && checkOut && (
                <div className="glass rounded-xl p-4 mb-5 border border-border">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Ksh {price.toLocaleString()} × {nights} night{nights > 1 ? "s" : ""}</span>
                    <span>Ksh {(price * nights).toLocaleString()}</span>
                  </div>
                  <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold">
                    <span>Total</span>
                    <span className="text-primary">Ksh {total.toLocaleString()}</span>
                  </div>
                </div>
              )}

              <Link href={`/booking?roomId=${room.id}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}>
                <button disabled={!room.available}
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-40 disabled:cursor-not-allowed">
                  {room.available ? "Book This Room" : "Currently Unavailable"}
                </button>
              </Link>

              <p className="text-center text-xs text-muted-foreground mt-3">Free cancellation · 7 days prior</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
