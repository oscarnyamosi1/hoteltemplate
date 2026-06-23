import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "wouter";
import { Calendar, Users, ArrowRight, Star, ChevronDown, Play } from "lucide-react";
import { useGetFeaturedRooms, useListEvents, useListPackages, useListTestimonials } from "@/hooks/useApi";
import RoomCard from "@/components/RoomCard";
import Loader from "@/components/Loader"
import { HERO_IMG,EXPERIENCES,FALLBACK_ROOMS,FALLBACK_PACKAGES,FALLBACK_TESTIMONIALS } from "@/data/staticData";

export default function Home() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, 200]);

  const { data: rooms = [] } = useGetFeaturedRooms();
  const { data: events = [] } = useListEvents();
  const { data: packages = [] } = useListPackages();
  const { data: testimonials = [] } = useListTestimonials();

  const displayRooms = rooms.length > 0 ? rooms.slice(0, 3) : FALLBACK_ROOMS;
  const displayPackages = packages.length > 0 ? packages.slice(0, 3) : FALLBACK_PACKAGES;
  const displayTestimonials = testimonials.length > 0 ? testimonials : FALLBACK_TESTIMONIALS;

  const fmtPrice = (p) => `Ksh ${(typeof p === "number" ? p : parseFloat(p)).toLocaleString()}`;

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      {/* <Loader /> */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 scale-110">
          <img src={HERO_IMG} loading="lazy" alt="Junction hotel & Suites Resort" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
        </motion.div>
        <div className="relative h-full flex flex-col justify-center max-w-7xl mx-auto px-6 pt-24">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <p className="text-primary text-sm tracking-[0.3em] uppercase mb-4">Kenya, Africa</p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6 max-w-3xl">
              Where Luxury<br />
              <span className="text-gradient-cyan font-serif italic">Meets</span> Quality
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
              An intimate sanctuary of overwater villas, world-class dining, and boundless ocean.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/booking">
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5">
                  Reserve Your Stay <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/rooms">
                <button className="flex items-center gap-2 glass px-8 py-3.5 rounded-full text-white font-medium hover:bg-white/10 transition-all">
                  <Play size={14} fill="white" /> Explore Rooms
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="text-white/40">
            <ChevronDown size={20} />
          </motion.div>
        </div>
      </section>

      {/* BOOKING WIDGET */}
      <section className="max-w-5xl mx-auto -mt-16 relative z-10 px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-strong rounded-2xl p-6 shadow-2xl border border-border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            {[
              { label: "Check-in", value: checkIn, setter: setCheckIn, type: "date" },
              { label: "Check-out", value: checkOut, setter: setCheckOut, type: "date" },
            ].map(f => (
              <div key={f.label}>
                <label className="text-xs text-muted-foreground tracking-wider uppercase mb-2 block">{f.label}</label>
                <div className="relative">
                  <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                  <input type={f.type} value={f.value} onChange={e => f.setter(e.target.value)}
                    className="w-full bg-input border border-border rounded-xl pl-9 pr-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/60 transition-colors" />
                </div>
              </div>
            ))}
            <div>
              <label className="text-xs text-muted-foreground tracking-wider uppercase mb-2 block">Guests</label>
              <div className="relative">
                <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <select value={guests} onChange={e => setGuests(Number(e.target.value))}
                  className="w-full bg-input border border-border rounded-xl pl-9 pr-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/60 appearance-none">
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n} className="bg-card">{n} Guest{n>1?"s":""}</option>)}
                </select>
              </div>
            </div>
            <Link href={`/booking?checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`}>
              <button className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/30">
                Check Availability
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* FEATURED ROOMS */}
      <section className="section-padding max-w-7xl mx-auto mt-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Accommodations</p>
            <h2 className="text-4xl font-bold">Featured <span className="font-serif italic text-gradient-gold">Rooms</span></h2>
          </div>
          <Link href="/rooms">
            <button className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors group">
              View All <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </button>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayRooms.map((room, i) => <RoomCard key={room.id} room={room} index={i} />)}
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Curated Moments</p>
          <h2 className="text-4xl font-bold">The <span className="font-serif italic text-gradient-cyan">Experience</span></h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {EXPERIENCES.map((exp, i) => (
            <motion.div key={exp.title} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${exp.span}`}>
              <img src={exp.img} alt={exp.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-white font-semibold text-lg">{exp.title}</h3>
                <p className="text-white/60 text-sm mt-1">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PACKAGES */}
      <section className="section-padding max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Curated Escapes</p>
            <h2 className="text-4xl font-bold">Signature <span className="font-serif italic text-gradient-gold">Packages</span></h2>
          </div>
          <Link href="/offers"><button className="flex items-center gap-2 text-sm text-primary group">All Offers <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></button></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {displayPackages.map((pkg, i) => (
            <motion.div key={pkg.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} className="group relative overflow-hidden rounded-2xl glass border border-border hover-lift">
              <div className="relative h-52 overflow-hidden">
                <img src={pkg.imageUrl || "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80"} alt={pkg.name} loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs glass-dark px-3 py-1 rounded-full text-secondary border border-secondary/30 uppercase">{pkg.category}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-2">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    {pkg.originalPrice && <p className="text-xs text-muted-foreground line-through">{fmtPrice(pkg.originalPrice)}</p>}
                    <p className="text-xl font-bold text-gradient-cyan">{fmtPrice(pkg.price)}</p>
                  </div>
                  <Link href="/booking"><button className="text-sm px-4 py-2 rounded-xl border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all">Book Now</button></Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Guest Stories</p>
          <h2 className="text-4xl font-bold">What Our <span className="font-serif italic text-gradient-cyan">Guests Say</span></h2>
        </div>
        {displayTestimonials.length > 0 && (
          <div>
            <motion.div key={testimonialIdx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              className="glass-strong rounded-3xl p-10 text-center border border-border">
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: displayTestimonials[testimonialIdx].rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-secondary fill-secondary" />
                ))}
              </div>
              <p className="text-xl text-foreground leading-relaxed mb-8 max-w-2xl mx-auto italic font-serif">
                "{displayTestimonials[testimonialIdx].comment}"
              </p>
              <p className="font-semibold">{displayTestimonials[testimonialIdx].guestName}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {displayTestimonials[testimonialIdx].roomType} · {displayTestimonials[testimonialIdx].stayDate}
              </p>
            </motion.div>
            <div className="flex justify-center gap-2 mt-6">
              {displayTestimonials.map((_, i) => (
                <button key={i} onClick={() => setTestimonialIdx(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === testimonialIdx ? "w-8 bg-primary" : "w-1.5 bg-foreground/20"}`} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1600&q=80" alt="" className="w-full h-80 object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40 flex items-center">
              <div className="px-12 max-w-xl">
                <p className="text-primary text-xs tracking-widest uppercase mb-3">Limited Availability</p>
                <h2 className="text-4xl font-bold text-white mb-4">Begin Your <span className="font-serif italic text-gradient-cyan">Journey</span></h2>
                <p className="text-white/70 mb-8">Reserve your escape to paradise. Personal concierge available 24 hours.</p>
                <Link href="/booking">
                  <button className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30">
                    Reserve Now <ArrowRight size={16} />
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
