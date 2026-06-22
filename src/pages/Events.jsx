import { motion } from "framer-motion";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useListEvents } from "@/hooks/useApi";

const FALLBACK = [
  { id: 1, title: "Kisii Sunset Gala", date: "2026-07-15", location: "Beach Terrace", capacity: 80, description: "An elegant evening of fine dining, live music and dancing beneath the stars.", imageUrl: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=800&q=80", featured: true, category: "gala" },
  { id: 2, title: "Full Moon Yoga Retreat", date: "2026-07-21", location: "Overwater Platform", capacity: 20, description: "A guided sunrise yoga session with expert instructors as the full moon sets over the ocean.", imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80", featured: false, category: "wellness" },
  { id: 3, title: "Chef's Table: Ocean to Table", date: "2026-08-05", location: "The Reef Restaurant", capacity: 12, description: "An exclusive 7-course tasting menu prepared by Executive Chef Henri Laurent, paired with sommelier-curated wines.", imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", featured: true, category: "dining" },
  { id: 4, title: "Coral Reef Dive Experience", date: "2026-08-12", location: "North Reef", capacity: 10, description: "PADI-guided dive through our private coral restoration zone with our resident marine biologist.", imageUrl: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80", featured: false, category: "adventure" },
  { id: 5, title: "Kisii Cultural Evening", date: "2026-08-20", location: "Cultural Pavilion", capacity: 60, description: "Traditional Bodu Beru drumming, Kisii storytelling and an authentic island feast.", imageUrl: "https://images.unsplash.com/photo-1555921015-5532091f6026?w=800&q=80", featured: false, category: "culture" },
];

const CATEGORY_COLORS = {
  gala: "text-secondary bg-secondary/10 border-secondary/30",
  wellness: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  dining: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  adventure: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  culture: "text-purple-400 bg-purple-400/10 border-purple-400/30",
};

export default function Events() {
  const { data: apiEvents = [] } = useListEvents();
  const events = apiEvents.length > 0 ? apiEvents : FALLBACK;
  const featured = events.filter(e => e.featured);
  const upcoming = events.filter(e => !e.featured);

  const fmtDate = (d) => { try { return new Date(d).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }); } catch { return d; } };

  return (
    <div className="min-h-screen bg-background pt-24">
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Upcoming</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Events & <span className="font-serif italic text-gradient-cyan">Experiences</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Immerse yourself in curated events designed to enchant and inspire.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {featured.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold mb-8">Featured Events</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featured.map((event, i) => (
                <motion.div key={event.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group relative glass rounded-3xl overflow-hidden border border-border hover-lift">
                  <div className="h-64 overflow-hidden">
                    <img src={event.imageUrl || ""} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 h-64 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full border capitalize ${CATEGORY_COLORS[event.category] || CATEGORY_COLORS.gala}`}>{event.category}</span>
                      <span className="text-xs font-medium text-primary">Featured</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{event.description}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5"><Calendar size={12} className="text-primary" />{fmtDate(event.date)}</div>
                      <div className="flex items-center gap-1.5"><MapPin size={12} className="text-primary" />{event.location}</div>
                      <div className="flex items-center gap-1.5"><Users size={12} className="text-primary" />Capacity: {event.capacity}</div>
                    </div>
                    <Link href="/contact">
                      <button className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-all">
                        Reserve Spot <ArrowRight size={13} />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold mb-8">All Upcoming Events</h2>
          <div className="space-y-4">
            {upcoming.map((event, i) => (
              <motion.div key={event.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="group glass rounded-2xl p-5 border border-border hover:border-primary/30 transition-colors">
                <div className="flex gap-5">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                    <img src={event.imageUrl || ""} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${CATEGORY_COLORS[event.category] || CATEGORY_COLORS.gala}`}>{event.category}</span>
                        </div>
                        <h3 className="font-semibold mb-1">{event.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                      </div>
                      <Link href="/contact">
                        <button className="shrink-0 text-xs border border-primary/30 text-primary px-3 py-1.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all">
                          Book
                        </button>
                      </Link>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5"><Calendar size={11} className="text-primary" />{fmtDate(event.date)}</div>
                      <div className="flex items-center gap-1.5"><MapPin size={11} className="text-primary" />{event.location}</div>
                      <div className="flex items-center gap-1.5"><Users size={11} className="text-primary" />{event.capacity} guests</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
