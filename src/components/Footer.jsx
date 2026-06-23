import { Link } from "wouter";
import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { useSettings, useSubscribeNewsletter } from "@/hooks/useApi";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { data: settings } = useSettings();

  const subscribe = useSubscribeNewsletter({
    mutation: { onSuccess: () => { setSubscribed(true); setEmail(""); } },
  });

  const logoUrl = settings?.logo_url;
  const companyName = settings?.company_name || "Junction hotel & Suites";
  const companyEmail = settings?.email || "benkizbakers@gmail.com";
  const companyPhone = settings?.phone || "+254 795 404 843";
  const companyAddress = settings?.address || "Bosongo Kisii, Kenya";

  return (
    <footer className="border-t border-border" style={{ backgroundColor: "hsl(var(--background))", filter: "brightness(0.85)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              {logoUrl ? (
                <img src={logoUrl} alt={companyName} className="h-8 w-auto object-contain" />
              ) : (
                <div className="w-8 h-8 rounded-sm bg-primary/20 border border-primary/40 flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">{companyName[0]}</span>
                </div>
              )}
              <div>
                <p className="text-foreground font-semibold text-sm leading-none">{companyName}</p>
                <p className="text-primary text-[10px] tracking-widest uppercase">Hotel & Suites</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              {settings?.tagline || "Where luxury meets quality."}
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <button key={i} className="w-8 h-8 glass rounded-full flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs tracking-widest uppercase text-primary mb-5">Explore</p>
            <div className="flex flex-col gap-3">
              {[
                { href: "/rooms", label: "Rooms & Suites" },
                { href: "/gallery", label: "Gallery" },
                { href: "/offers", label: "Packages & Offers" },
                { href: "/events", label: "Events" },
                { href: "/blog", label: "Blog" },
                { href: "/faq", label: "FAQ" },
                { href: "/about", label: "About Us" },
              ].map(l => (
                <Link key={l.href} href={l.href}>
                  <span className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">{l.label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs tracking-widest uppercase text-primary mb-5">Contact</p>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">{companyAddress}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-primary shrink-0" />
                <p className="text-sm text-muted-foreground">{companyPhone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-primary shrink-0" />
                <p className="text-sm text-muted-foreground">{companyEmail}</p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-xs tracking-widest uppercase text-primary mb-5">Newsletter</p>
            <p className="text-sm text-muted-foreground mb-4">Stay updated with exclusive offers and resort news.</p>
            {subscribed ? (
              <p className="text-sm text-primary">Thank you for subscribing.</p>
            ) : (
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-input border border-border rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                />
                <button
                  onClick={() => email && subscribe.mutate({ data: { email } })}
                  disabled={subscribe.isPending}
                  className="bg-primary text-primary-foreground text-sm font-medium py-2.5 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  {subscribe.isPending ? "Subscribing..." : "Subscribe"}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {companyName} Hotel & Suites. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(l => (
              <span key={l} className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
