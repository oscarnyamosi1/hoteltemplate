import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Sun, Moon, Flame } from "lucide-react";
import { useAuth, DEMO_USERS } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { DEFAULT_SETTINGS } from "@/data/staticData"

const companyName = DEFAULT_SETTINGS?.company_name
const companyIdentity = DEFAULT_SETTINGS?.company_identity
const links = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/gallery", label: "Gallery" },
  { href: "/offers", label: "Offers" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const THEME_ICONS = { dark: Moon, light: Sun, warm: Flame };
const THEME_COLORS = { dark: "text-primary", light: "text-yellow-400", warm: "text-orange-400" };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [location] = useLocation();
  const { user, setUser, isStaff, isAdmin } = useAuth();
  const { theme, cycleTheme, THEME_LABELS } = useTheme();

  const ThemeIcon = THEME_ICONS[theme] || Moon;

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "navbar-glass py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 mr-8 cursor-pointer">
            <div className="w-18 h-18  border-primary/40 flex items-center justify-center font-['Clash_Display'] font-black">
              <img className="rounded-lg" src="https://res.cloudinary.com/dw0l7b86h/image/upload/v1782149267/logo_atn0js.jpg" alt="junction hotel and suites logo" loading="lazy" />
              {/* <span className="text-primary font-bold text-sm">{DEFAULT_SETTINGS.company_initial}</span> */}
            </div>
            <div>
              <p className="text-foreground font-semibold text-[15px] leading-none tracking-wide">{companyName}</p>
              <p className="text-primary text-[11px] tracking-widest uppercase leading-none">{companyIdentity}</p>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex mr-10 items-center gap-6">
          {links.map(l => (
            <Link key={l.href} href={l.href}>
              <span className={`text-lg tracking-wide transition-colors cursor-pointer ${
                location === l.href ? "text-primary" : "text-foreground/70 hover:text-foreground"
              }`}>{l.label}</span>
            </Link>
          ))}
          {isStaff && (
            <Link href="/staff">
              <span className={`text-lg tracking-wide cursor-pointer ${location === "/staff" ? "text-secondary" : "text-secondary/70 hover:text-secondary"}`}>Staff</span>
            </Link>
          )}
          {isAdmin && (
            <>
              <Link href="/admin">
                <span className={`text-lg cursor-pointer ${location === "/admin" ? "text-secondary" : "text-secondary/70 hover:text-secondary"}`}>Admin</span>
              </Link>
              <Link href="/super-admin">
                <span className={`text-lg cursor-pointer ${location === "/super-admin" ? "text-secondary" : "text-secondary/60 hover:text-secondary"}`}>⚙ Super</span>
              </Link>
            </>
          )}
        </div>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Theme toggle */}
          <button
            onClick={cycleTheme}
            title={`Theme: ${THEME_LABELS[theme]?.label} — click to change`}
            className={`w-8 h-8 rounded-full glass flex items-center justify-center transition-colors hover:bg-white/10 ${THEME_COLORS[theme]}`}
          >
            <ThemeIcon size={15} />
          </button>

          {/* Role switcher */}
          <div className="relative">
            <button
              onClick={() => setRoleOpen(!roleOpen)}
              className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full text-lg text-foreground/70 hover:text-foreground transition-colors"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${user?.role === "admin" ? "bg-secondary" : user?.role === "staff" ? "bg-green-400" : "bg-primary"}`} />
              {user?.name}
              <ChevronDown size={12} />
            </button>
            <AnimatePresence>
              {roleOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="absolute right-0 top-full mt-2 glass-strong rounded-xl bg-gray overflow-hidden min-w-[180px] shadow-xl border border-border"
                >
                  <p className="text-lg text-muted-foreground px-4 py-2 border-b border-border">Switch Demo Role</p>
                  {DEMO_USERS.map(u => (
                    <button
                      key={u.id}
                      onClick={() => { setUser(u); setRoleOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-primary/10 flex items-center gap-2 ${user?.id === u.id ? "text-primary" : "text-foreground/70"}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${u.role === "admin" ? "bg-secondary" : u.role === "staff" ? "bg-green-400" : "bg-primary"}`} />
                      {u.name} <span className="text-muted-foreground text-lg">({u.role})</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/booking">
            <button className="bg-primary text-primary-foreground text-sm font-medium px-5 py-2 rounded-full hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/30">
              Book Now
            </button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <div className="lg:hidden flex items-center gap-2">
          <button onClick={cycleTheme} className={`w-8 h-8 rounded-full glass flex items-center justify-center ${THEME_COLORS[theme]}`}>
            <ThemeIcon size={14} />
          </button>
          <button onClick={() => setOpen(!open)} className="text-foreground/70 hover:text-foreground">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden navbar-glass border-t border-border"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {links.map(l => (
                <Link key={l.href} href={l.href}>
                  <span className={`text-sm tracking-wide cursor-pointer ${location === l.href ? "text-primary" : "text-foreground/70"}`}>{l.label}</span>
                </Link>
              ))}
              {isStaff && <Link href="/staff"><span className="text-sm text-secondary/80 cursor-pointer">Staff Portal</span></Link>}
              {isAdmin && <Link href="/admin"><span className="text-sm text-secondary/80 cursor-pointer">Admin Portal</span></Link>}
              {isAdmin && <Link href="/super-admin"><span className="text-sm text-secondary/60 cursor-pointer">⚙ Super Admin</span></Link>}
              <Link href="/booking">
                <button className="mt-2 w-full bg-primary text-primary-foreground text-sm font-medium py-2.5 rounded-full">Book Now</button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
