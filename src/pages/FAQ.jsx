import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useFaqs } from "@/hooks/useApi";
import { Link } from "wouter";

const DEFAULT_FAQS = [
  { id: 1, question: "What is the check-in and check-out time?", answer: "Check-in is from 3:00 PM and check-out is by 12:00 PM noon. Early check-in and late check-out can be arranged.", category: "arrival" },
  { id: 2, question: "How do I get to the resort?", answer: "We are accessible by seaplane (25 minutes from Malé International Airport) or luxury speedboat (2 hours). All transfers are arranged by our concierge.", category: "arrival" },
  { id: 3, question: "What is included in the room rate?", answer: "All rooms include daily housekeeping, welcome amenities, Wi-Fi, non-motorised water sports, snorkelling gear, and access to all resort facilities.", category: "amenities" },
  { id: 4, question: "Is the resort suitable for children?", answer: "Yes, we welcome families. Our Kids Club operates daily with supervised activities for ages 4-12. Family suites are available with a separate kids room.", category: "general" },
  { id: 5, question: "What is your cancellation policy?", answer: "Reservations may be cancelled without charge up to 7 days prior to arrival. Within 7 days, a one-night cancellation fee applies.", category: "booking" },
  { id: 6, question: "Are pets allowed?", answer: "We are unable to accommodate pets at this time. Service animals are welcome with prior notification.", category: "general" },
  { id: 7, question: "Do you offer airport transfers?", answer: "Yes — we offer both seaplane and speedboat transfers. Please contact our concierge to arrange collection from Malé International Airport.", category: "arrival" },
  { id: 8, question: "What water sports are available?", answer: "We offer snorkelling, kayaking, paddleboarding, sailing, scuba diving (PADI certified), dolphin watching, and sunset fishing trips.", category: "amenities" },
  { id: 9, question: "Is Wi-Fi available throughout the resort?", answer: "Complimentary high-speed Wi-Fi is available in all villas, restaurants, and public areas.", category: "amenities" },
  { id: 10, question: "Can you arrange special celebrations?", answer: "Absolutely. Our events team specialises in creating bespoke experiences — from private beach dinners to anniversary suites and wedding ceremonies.", category: "special" },
];

const CATEGORIES = ["all", "arrival", "amenities", "booking", "general", "special"];

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: dbFaqs = [] } = useFaqs({ active: "true" });

  const allFaqs = dbFaqs.length > 0 ? dbFaqs : DEFAULT_FAQS;
  const filtered = activeCategory === "all" ? allFaqs : allFaqs.filter(f => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-background pt-24">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Help Centre</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Frequently Asked <span className="font-serif italic text-gradient-cyan">Questions</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to know about your stay at Junction Hotel & Suites.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 pb-24">
        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-full text-sm capitalize transition-all ${
                activeCategory === c
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                  : "glass border border-border text-muted-foreground hover:text-foreground"
              }`}>
              {c}
            </button>
          ))}
        </div>

        {/* FAQ accordion */}
        <div className="space-y-3">
          {filtered.map((faq, i) => (
            <motion.div key={faq.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="glass rounded-2xl border border-border overflow-hidden">
              <button onClick={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-primary/5 transition-colors">
                <span className="font-medium text-sm pr-4">{faq.question}</span>
                <ChevronDown size={16} className={`text-muted-foreground transition-transform shrink-0 ${openFaq === faq.id ? "rotate-180" : ""}`} />
              </button>
              {openFaq === faq.id && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border pt-4">
                  {faq.answer}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 glass-strong rounded-3xl p-8 text-center border border-border">
          <h3 className="font-bold text-xl mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">Our concierge team is available 24/7 to assist you.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-all">
                Contact Us
              </button>
            </Link>
            <Link href="/booking">
              <button className="glass border border-border px-6 py-3 rounded-full text-sm font-medium hover:bg-primary/10 transition-all">
                Make a Reservation
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
