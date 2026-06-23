import { motion } from "framer-motion";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useListPackages } from "@/hooks/useApi";

const FALLBACK = [
  { id: 1, name: "Honeymoon Escape", category: "romance", price: 380000, originalPrice: 480000, imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80", inclusions: ["Special Villa 3 nights","Couples Spa","Private Candlelit Dinner","Champagne on Arrival","Sunset Cruise"], duration: "3 nights", featured: true, description: "The ultimate romantic gateway, curated for two." },
  { id: 2, name: "Wellness Retreat", category: "wellness", price: 220000, originalPrice: 290000, imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80", inclusions: ["Deluxe Room 5 nights","Daily Spa Treatment","Yoga at Sunrise","Holistic Nutrition Menu"], duration: "5 nights", featured: true, description: "Restore mind, body and soul by the ocean." },
  { id: 3, name: "Family Paradise", category: "family", price: 280000, originalPrice: 360000, imageUrl: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", inclusions: ["Family Suite 4 nights","Kids Club Access","Water Sports Pack","Cultural Excursion"], duration: "4 nights", featured: true, description: "Create unforgettable memories together." },
  { id: 4, name: "Explorer's Week", category: "adventure", price: 310000, originalPrice: 400000, imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80", inclusions: ["Garden Suite 7 nights","Diving Certification","Fishing Trips","Island Hopping"], duration: "7 nights", featured: false, description: "Discover kisii like never before." },
  { id: 5, name: "Gourmet Journey", category: "dining", price: 150000, originalPrice: 190000, imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", inclusions: ["Overwater Suite 3 nights","Chef's Table Experience","Wine Pairing Dinner","Cooking Class"], duration: "3 nights", featured: false, description: "A celebration of world-class cuisine." },
  { id: 6, name: "Island Weekender", category: "getaway", price: 95000, originalPrice: 120000, imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", inclusions: ["Standard Room 2 nights","Full Breakfast Daily","Snorkelling Pack","Beach Cabana"], duration: "2 nights", featured: false, description: "A perfect short escape to paradise." },
];

const CATEGORY_COLORS = {
  romance: "text-pink-400 bg-pink-400/10 border-pink-400/30",
  wellness: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  family: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  adventure: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  dining: "text-secondary bg-secondary/10 border-secondary/30",
  getaway: "text-primary bg-primary/10 border-primary/30",
};

export default function Offers() {
  const { data: apiPackages = [] } = useListPackages();
  const packages = apiPackages.length > 0 ? apiPackages : FALLBACK;
  const featured = packages.filter(p => p.featured);
  const standard = packages.filter(p => !p.featured);
  const fmtPrice = (p) => `Ksh ${(typeof p === "number" ? p : parseFloat(p)).toLocaleString()}`;
  const pct = (orig, price) => orig ? Math.round((1 - price / orig) * 100) : 0;

  return (
    <div className="min-h-screen bg-background pt-24">
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Curated Escapes</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Packages & <span className="font-serif italic text-gradient-gold">Offers</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Discover our signature experiences, crafted for every occasion.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {featured.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-primary rounded-full" />
              <h2 className="text-2xl font-bold">Signature Packages</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featured.map((pkg, i) => (
                <motion.div key={pkg.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group relative glass rounded-3xl overflow-hidden border border-border hover-lift">
                  {pkg.originalPrice && pct(pkg.originalPrice, pkg.price) > 0 && (
                    <div className="absolute top-4 right-4 z-10 bg-secondary text-secondary-foreground text-xs font-bold px-2.5 py-1 rounded-full">
                      -{pct(pkg.originalPrice, pkg.price)}%
                    </div>
                  )}
                  <div className="h-52 overflow-hidden">
                    <img src={pkg.imageUrl || ""} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 h-52 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full border capitalize ${CATEGORY_COLORS[pkg.category] || CATEGORY_COLORS.getaway}`}>{pkg.category}</span>
                      <span className="text-xs text-muted-foreground">{pkg.duration}</span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{pkg.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{pkg.description}</p>
                    <div className="space-y-2 mb-6">
                      {(Array.isArray(pkg.inclusions) ? pkg.inclusions : []).slice(0, 4).map(inc => (
                        <div key={inc} className="flex items-center gap-2">
                          <CheckCircle size={13} className="text-primary shrink-0" />
                          <span className="text-xs text-muted-foreground">{inc}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        {pkg.originalPrice && <p className="text-xs text-muted-foreground line-through">{fmtPrice(pkg.originalPrice)}</p>}
                        <p className="text-xl font-bold text-gradient-cyan">{fmtPrice(pkg.price)}</p>
                      </div>
                      <Link href="/booking">
                        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-all">
                          Book <ArrowRight size={13} />
                        </button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {standard.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-6 bg-secondary rounded-full" />
              <h2 className="text-2xl font-bold">More Experiences</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {standard.map((pkg, i) => (
                <motion.div key={pkg.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group glass rounded-2xl overflow-hidden border border-border hover-lift">
                  <div className="h-40 overflow-hidden">
                    <img src={pkg.imageUrl || ""} alt={pkg.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${CATEGORY_COLORS[pkg.category] || CATEGORY_COLORS.getaway}`}>{pkg.category}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{pkg.duration}</span>
                    </div>
                    <h3 className="font-semibold mb-1">{pkg.name}</h3>
                    <p className="text-xs text-muted-foreground mb-4">{pkg.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        {pkg.originalPrice && <p className="text-xs text-muted-foreground line-through">{fmtPrice(pkg.originalPrice)}</p>}
                        <p className="font-bold text-gradient-cyan">{fmtPrice(pkg.price)}</p>
                      </div>
                      <Link href="/booking">
                        <button className="text-xs border border-primary/30 text-primary px-3 py-1.5 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all">Book</button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
