import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import { useListRooms } from "@/hooks/useApi";
import RoomCard from "@/components/RoomCard";

import { FALLBACK_ROOMS,ROOM_TYPES } from "@/data/staticData";


export default function Rooms() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [maxPrice, setMaxPrice] = useState(300000);
  const [minCap, setMinCap] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const { data: apiRooms = [] } = useListRooms();
  const rooms = apiRooms.length > 0 ? apiRooms : FALLBACK_ROOMS;

  const filtered = rooms.filter(r => {
    const price = typeof r.pricePerNight === "number" ? r.pricePerNight : parseFloat(r.pricePerNight);
    return (
      (type === "all" || r.type === type) &&
      price <= maxPrice &&
      r.capacity >= minCap &&
      (search === "" || r.name.toLowerCase().includes(search.toLowerCase()) || r.type.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-background pt-24">
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero.png" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Accommodations</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Rooms & <span className="font-serif italic text-gradient-cyan">Suites</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Choose from our curated selection of overwater villas and ocean suites.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {/* Filters */}
        <div className="glass rounded-2xl p-5 mb-8 border border-border">
          <div className="flex gap-4 flex-wrap items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search rooms..."
                className="w-full bg-input border border-border rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 placeholder:text-muted-foreground/40" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {ROOM_TYPES.map(t => (
                <button key={t} onClick={() => setType(t)}
                  className={`px-3 py-1.5 rounded-full text-xs capitalize transition-all ${type === t ? "bg-primary text-primary-foreground" : "glass border border-border text-muted-foreground hover:text-foreground"}`}>
                  {t}
                </button>
              ))}
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs glass border border-border transition-colors ${showFilters ? "text-primary border-primary/40" : "text-muted-foreground"}`}>
              <SlidersHorizontal size={12} /> Filters
            </button>
          </div>
          {showFilters && (
            <div className="grid md:grid-cols-2 gap-6 mt-5 pt-5 border-t border-border">
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Max Price: Ksh {maxPrice.toLocaleString()}</label>
                <input type="range" min={20000} max={300000} step={5000} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-primary" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Min Guests: {minCap}</label>
                <input type="range" min={1} max={8} value={minCap} onChange={e => setMinCap(Number(e.target.value))}
                  className="w-full accent-primary" />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center mb-6">
          <p className="text-sm text-muted-foreground">{filtered.length} room{filtered.length !== 1 ? "s" : ""} found</p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((room, i) => <RoomCard key={room.id} room={room} index={i} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">No rooms match your criteria.</p>
            <button onClick={() => { setSearch(""); setType("all"); setMaxPrice(300000); setMinCap(1); }}
              className="text-sm text-primary hover:underline">Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
