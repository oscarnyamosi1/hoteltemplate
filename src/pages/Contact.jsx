import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, ChevronDown, MessageCircle } from "lucide-react";
import { useSettings, useSendMessage } from "@/hooks/useApi";

const BUILT_IN_FAQS = [
  { q: "What is the check-in and check-out time?", a: "Check-in from 3:00 PM, check-out by 12:00 PM. Early/late arrangements subject to availability." },
  { q: "How do I get to the resort?", a: "By seaplane (25 min from Malé Airport) or luxury speedboat (2 hrs). All transfers arranged by our concierge." },
  { q: "Is the resort suitable for children?", a: "Yes — we welcome families. Our Kids Club operates daily with supervised activities." },
  { q: "What is your cancellation policy?", a: "Free cancellation up to 7 days prior. Within 7 days, a one-night cancellation fee applies." },
  { q: "Is Wi-Fi available?", a: "Complimentary high-speed Wi-Fi throughout the resort, including all villas." },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const { data: settings } = useSettings();

  const sendMsg = useSendMessage({
    onSuccess: () => setSent(true),
  });

  const numbers = settings?.whatsapp_numbers?.split(",").map(n => n.trim()).filter(Boolean) || [];
  const primaryWA = numbers[0]?.replace(/\D/g, "");

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMsg.mutate(form);
  };

  return (
    <div className="min-h-screen bg-background pt-24">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Reach Us</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Get in <span className="font-serif italic text-gradient-cyan">Touch</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Our team is available 24 hours, seven days a week.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Contact info */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Contact Details</h2>
            <div className="space-y-5 mb-8">
              {[
                { icon: MapPin, label: "Address", value: settings?.address || "Kisii Bosongo,Kenya" },
                { icon: Phone, label: "Phone", value: settings?.phone || "+254 795 404 843" },
                { icon: Mail, label: "Email", value: settings?.email || "oscarnyamosi2@gmail.com" },
                { icon: Clock, label: "Concierge Hours", value: "24/7 — always available" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{label}</p>
                    <p className="text-sm text-foreground">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp quick contact */}
            {primaryWA && (
              <a
                href={`https://wa.me/${primaryWA}?text=${encodeURIComponent("Hello, I'd like to enquire about Junction hotel & Suites Hotel.")}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 glass rounded-2xl px-6 py-4 border border-green-500/30 hover:border-green-500/60 transition-colors group mb-8"
              >
                <MessageCircle size={22} className="text-green-400" />
                <div>
                  <p className="text-sm font-medium">Chat on WhatsApp</p>
                  <p className="text-xs text-muted-foreground">Instant response from our team</p>
                </div>
              </a>
            )}

            <div className="relative h-48 rounded-2xl overflow-hidden glass border border-border">
              <img src="https://images.unsplash.com/photo-1587803576040-92e3f3c69ade?w=800&q=80" alt="Location" className="w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center mx-auto mb-2">
                    <MapPin size={18} className="text-primary-foreground" />
                  </div>
                  <p className="text-sm font-medium">North Malé Atoll, Kenya</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
            {sent ? (
              <div className="glass rounded-2xl p-10 text-center border border-border">
                <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-5">
                  <Mail size={24} className="text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">Message Sent</h3>
                <p className="text-muted-foreground">Our concierge team will respond within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-6 text-sm text-primary hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-7 border border-border">
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Name</label>
                    <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required placeholder="Your name"
                      className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/40" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required placeholder="your@email.com"
                      className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/40" />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Subject</label>
                  <input type="text" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} placeholder="Reservation inquiry..."
                    className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/40" />
                </div>
                <div className="mb-6">
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Message</label>
                  <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} required rows={5} placeholder="Tell us how we can assist..."
                    className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground/40 resize-none" />
                </div>
                <button type="submit" disabled={sendMsg.isPending}
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-medium hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-60">
                  {sendMsg.isPending ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div>
          <div className="text-center mb-10">
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Common Questions</p>
            <h2 className="text-3xl font-bold">Frequently Asked <span className="font-serif italic text-gradient-gold">Questions</span></h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-3">
            {BUILT_IN_FAQS.map((faq, i) => (
              <div key={i} className="glass rounded-2xl border border-border overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left">
                  <span className="font-medium text-sm">{faq.q}</span>
                  <ChevronDown size={16} className={`text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-muted-foreground border-t border-border pt-4">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
