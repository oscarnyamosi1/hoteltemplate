import { motion } from "framer-motion";
import { Heart, Leaf, Star, Shield, Award } from "lucide-react";

const TEAM = [
  { name: "Arjun Mehta", title: "Founder & Chairman", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80", bio: "Visionary hotelier who spent 25 years in five-star hospitality before founding Junction hotel & Suites in 2015." },
  { name: "Isabelle Laurent", title: "General Manager", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80", bio: "Former manager of three award-winning European properties, now orchestrating flawless guest experiences." },
  { name: "Henri Laurent", title: "Executive Chef", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80", bio: "Two Michelin stars in Paris before bringing his craft to the tropics. Renowned for ocean-to-table artistry." },
  { name: "Nadia Solis", title: "Director of Wellness", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80", bio: "Certified in Ayurvedic therapies, Nadia leads the most-lauded spa program in kisii." },
];

const VALUES = [
  { icon: Heart, title: "Intimate Luxury", desc: "Small is intentional. With only 38 villas, every guest receives our complete attention." },
  { icon: Leaf, title: "Sustainable Ethos", desc: "Solar-powered, coral-nurturing, waste-zero. Paradise preserved for the next generation." },
  { icon: Star, title: "Craft Over Scale", desc: "Every element — from linen to dining — is handpicked by our team. No shortcuts, ever." },
  { icon: Shield, title: "Absolute Privacy", desc: "Discretion is a cornerstone. Our policies ensure your moments remain your own." },
];

const AWARDS = [
  { year: "2025", title: "Best Overwater Resort, Asia", org: "Travel + Leisure" },
  { year: "2024", title: "Sustainability Excellence Award", org: "Condé Nast Traveller" },
  { year: "2024", title: "#1 Kisii Resort", org: "Tripadvisor Travelers' Choice" },
  { year: "2023", title: "World's Most Romantic Hotel", org: "Harper's Bazaar" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1439130490301-25e322d88054?w=1920&q=90" alt="Junction hotel & Suites Resort" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-background" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Our Story</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Born from a <span className="font-serif italic">Dream</span>
            </h1>
            <p className="text-white/70 max-w-xl mx-auto text-lg">Founded in 2015 by visionary hotelier Arjun Mehta, Junction hotel & Suites was created with one purpose: to offer the most intimate, refined escape kisii has ever known.</p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">The Beginning</p>
            <h2 className="text-3xl font-bold mb-6">A Sanctuary <span className="font-serif italic text-gradient-gold">Beyond Expectation</span></h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Junction hotel & Suites began not as a business plan, but as a love letter to the ocean. Arjun Mehta first arrived on this remote atoll in 2010 and spent five years quietly acquiring and preserving the land, before building Junction hotel & Suites villa by villa, ensuring nothing disturbed the reef below.</p>
              <p>Today, Junction hotel & Suites stands as a testament to what hotel-keeping can be when commerce yields to craft. We welcome no more than 76 guests at any given time. Every interaction, every meal, every moment is orchestrated by a team of 180 who take profound pride in their work.</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="relative h-80 rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80" alt="" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">What We Stand For</p>
          <h2 className="text-4xl font-bold">Our <span className="font-serif italic text-gradient-cyan">Values</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((v, i) => (
            <motion.div key={v.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                <v.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Recognition</p>
          <h2 className="text-4xl font-bold">Awards & <span className="font-serif italic text-gradient-gold">Honours</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {AWARDS.map((a, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="glass rounded-2xl p-5 border border-border text-center">
              <Award size={24} className="text-secondary mx-auto mb-3" />
              <p className="text-secondary font-bold text-sm">{a.year}</p>
              <p className="font-semibold text-sm mt-1 mb-1">{a.title}</p>
              <p className="text-xs text-muted-foreground">{a.org}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Our People</p>
          <h2 className="text-4xl font-bold">Leadership <span className="font-serif italic text-gradient-cyan">Team</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, i) => (
            <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="group glass rounded-3xl overflow-hidden border border-border hover-lift text-center">
              <div className="h-52 overflow-hidden">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-base">{member.name}</h3>
                <p className="text-xs text-primary mt-0.5 mb-2">{member.title}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
