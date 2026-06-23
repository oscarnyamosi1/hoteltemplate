import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Settings, FileText, HelpCircle, MessageCircle, BedDouble, Shield, AlertCircle, Save, Plus, Trash2, Edit, Eye, EyeOff, MessageSquare, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { useSettings, useUpdateSettings, useBlogPosts, useCreatePost, useUpdatePost, useDeletePost, useFaqs, useCreateFaq, useUpdateFaq, useDeleteFaq, useContactMessages, useMarkMessageRead, useDeleteMessage, useListRooms, useUpdateRoom } from "@/hooks/useApi";

const TABS = [
  { id: "settings", label: "Settings", icon: Settings },
  { id: "blog", label: "Blog", icon: FileText },
  { id: "faq", label: "FAQ", icon: HelpCircle },
  { id: "messages", label: "Messages", icon: MessageCircle },
  { id: "rooms", label: "Rooms", icon: BedDouble },
];

export default function SuperAdmin() {
  const { isAdmin } = useAuth();
  const [tab, setTab] = useState("settings");

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center max-w-md px-6">
          <AlertCircle size={40} className="text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Super Admin Access Only</h2>
          <p className="text-muted-foreground mb-6">Switch to admin role using the role selector in the navbar.</p>
          <Link href="/"><button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl">Return Home</button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="max-w-7xl mx-auto px-6 py-8 pb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-secondary/20 border border-secondary/40 flex items-center justify-center">
            <Shield size={18} className="text-secondary" />
          </div>
          <div>
            <p className="text-secondary text-xs tracking-widest uppercase">Management Console</p>
            <h1 className="text-3xl font-bold">Super Admin</h1>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-8">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all ${
                tab === t.id ? "bg-secondary text-secondary-foreground shadow-lg shadow-secondary/30" : "glass border border-border text-muted-foreground hover:text-foreground"
              }`}>
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        {tab === "settings" && <SettingsTab />}
        {tab === "blog" && <BlogTab />}
        {tab === "faq" && <FaqTab />}
        {tab === "messages" && <MessagesTab />}
        {tab === "rooms" && <RoomsTab />}
      </div>
    </div>
  );
}

function SettingsTab() {
  const { data: settings = {} } = useSettings();
  const updateSettings = useUpdateSettings();
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (settings && Object.keys(settings).length > 0) {
      setForm(settings);
    }
  }, [settings]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const save = () => {
    updateSettings.mutate(form, {
      onSuccess: () => { setSaved(true); setTimeout(() => setSaved(false), 2000); },
    });
  };

  const fields = [
    { key: "company_name", label: "Company Name", type: "text", placeholder: "Junction Hotel & Suites" },
    { key: "tagline", label: "Tagline", type: "text", placeholder: "Where Luxury Meets Standard" },
    { key: "email", label: "Business Email", type: "email", placeholder: "oscarnyamosi2@gmail.com" },
    { key: "phone", label: "Phone Number", type: "text", placeholder: "+254 800 000 000" },
    { key: "address", label: "Address", type: "text", placeholder: "Kisii Bosongo, Kenya" },
    { key: "whatsapp_numbers", label: "WhatsApp Numbers (comma-separated)", type: "text", placeholder: "+254795404843, +254707091550" },
    { key: "logo_url", label: "Logo Image URL", type: "url", placeholder: "https://example.com/logo.png" },
    { key: "facebook_url", label: "Facebook URL", type: "url", placeholder: "https://facebook.com/junctionhotelresort" },
    { key: "instagram_url", label: "Instagram URL", type: "url", placeholder: "https://instagram.com/junctionhotelresort" },
    { key: "twitter_url", label: "Twitter / X URL", type: "url", placeholder: "https://x.com/junctionhotelresort" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Company Settings</h2>
        <button onClick={save} disabled={updateSettings.isPending}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${saved ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-secondary text-secondary-foreground hover:bg-secondary/90"}`}>
          <Save size={14} /> {saved ? "Saved!" : updateSettings.isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {fields.map(f => (
          <div key={f.key} className={f.key === "address" || f.key === "whatsapp_numbers" ? "md:col-span-2" : ""}>
            <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">{f.label}</label>
            <input type={f.type} value={form[f.key] || ""} onChange={e => set(f.key, e.target.value)} placeholder={f.placeholder}
              className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-secondary/50 transition-colors placeholder:text-muted-foreground/40" />
          </div>
        ))}
      </div>

      {form.logo_url && (
        <div className="mt-6 p-4 glass rounded-2xl border border-border">
          <p className="text-xs text-muted-foreground mb-3">Logo Preview</p>
          <img src={form.logo_url} alt="Logo" className="h-16 object-contain" onError={e => e.target.style.display = "none"} />
        </div>
      )}

      {form.whatsapp_numbers && (
        <div className="mt-4 p-4 glass rounded-2xl border border-border">
          <p className="text-xs text-muted-foreground mb-2">Configured WhatsApp Numbers (forwarding targets)</p>
          <div className="flex flex-wrap gap-2">
            {form.whatsapp_numbers.split(",").map(n => n.trim()).filter(Boolean).map(n => (
              <span key={n} className="text-xs bg-green-500/10 text-green-400 border border-green-500/30 px-3 py-1 rounded-full">{n}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function BlogTab() {
  const { data: posts = [] } = useBlogPosts();
  const createPost = useCreatePost();
  const deletePost = useDeletePost();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", excerpt: "", content: "", imageUrl: "", category: "resort", published: false, featured: false });
  const [showForm, setShowForm] = useState(false);

  const resetForm = () => { setForm({ title: "", excerpt: "", content: "", imageUrl: "", category: "resort", published: false, featured: false }); setEditing(null); setShowForm(false); };

  const submit = () => {
    if (!form.title || !form.content) return;
    createPost.mutate(form, { onSuccess: resetForm });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Blog Management</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-xl text-sm hover:bg-secondary/90 transition-all">
          <Plus size={14} /> New Post
        </button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 border border-secondary/30 mb-6">
          <h3 className="font-semibold mb-4">{editing ? "Edit Post" : "New Blog Post"}</h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            {[
              { key: "title", label: "Title", type: "text", col: 2 },
              { key: "excerpt", label: "Excerpt / Summary", type: "text", col: 2 },
              { key: "imageUrl", label: "Cover Image URL", type: "url", col: 1 },
              { key: "category", label: "Category", type: "select", options: ["resort","travel","dining","wellness","sustainability","adventure"], col: 1 },
            ].map(f => (
              <div key={f.key} className={f.col === 2 ? "md:col-span-2" : ""}>
                <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">{f.label}</label>
                {f.type === "select" ? (
                  <select value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})}
                    className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-secondary/50 appearance-none">
                    {f.options.map(o => <option key={o} value={o} className="bg-card capitalize">{o}</option>)}
                  </select>
                ) : (
                  <input type={f.type} value={form[f.key]} onChange={e => setForm({...form, [f.key]: e.target.value})} placeholder={f.label}
                    className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-secondary/50 transition-colors placeholder:text-muted-foreground/40" />
                )}
              </div>
            ))}
            <div className="md:col-span-2">
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Content</label>
              <textarea value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows={6} placeholder="Write your post content here..."
                className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-secondary/50 resize-none transition-colors placeholder:text-muted-foreground/40" />
            </div>
          </div>
          <div className="flex items-center gap-6 mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={e => setForm({...form, published: e.target.checked})} className="accent-secondary" />
              <span className="text-sm">Publish immediately</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={e => setForm({...form, featured: e.target.checked})} className="accent-secondary" />
              <span className="text-sm">Mark as Featured</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button onClick={resetForm} className="glass border border-border px-4 py-2 rounded-xl text-sm">Cancel</button>
            <button onClick={submit} disabled={!form.title || !form.content || createPost.isPending}
              className="bg-secondary text-secondary-foreground px-5 py-2 rounded-xl text-sm font-medium hover:bg-secondary/90 transition-all disabled:opacity-50">
              {createPost.isPending ? "Publishing..." : "Publish Post"}
            </button>
          </div>
        </motion.div>
      )}

      <div className="space-y-3">
        {posts.length === 0 && <p className="text-muted-foreground text-center py-12">No blog posts yet. Create your first post above.</p>}
        {posts.map(post => (
          <div key={post.id} className="glass rounded-2xl p-5 border border-border flex gap-4">
            {post.imageUrl && <img src={post.imageUrl} alt="" className="w-20 h-16 object-cover rounded-xl shrink-0" />}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${post.published ? "text-green-400 bg-green-400/10 border-green-400/30" : "text-muted-foreground bg-muted/40 border-border"}`}>
                      {post.published ? "Published" : "Draft"}
                    </span>
                    {post.featured && <span className="text-xs text-secondary">★ Featured</span>}
                    <span className="text-xs text-muted-foreground capitalize">{post.category}</span>
                  </div>
                  <p className="font-semibold">{post.title}</p>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{post.excerpt}</p>
                </div>
                <button onClick={() => deletePost.mutate({ id: post.id })}
                  className="text-muted-foreground hover:text-destructive transition-colors shrink-0">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqTab() {
  const { data: faqs = [] } = useFaqs();
  const createFaq = useCreateFaq();
  const deleteFaq = useDeleteFaq();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ question: "", answer: "", category: "general", active: true });

  const resetForm = () => { setForm({ question: "", answer: "", category: "general", active: true }); setShowForm(false); };

  const submit = () => {
    if (!form.question || !form.answer) return;
    createFaq.mutate(form, { onSuccess: resetForm });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">FAQ Management</h2>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-xl text-sm hover:bg-secondary/90 transition-all">
          <Plus size={14} /> Add FAQ
        </button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 border border-secondary/30 mb-6">
          <h3 className="font-semibold mb-4">Add New FAQ</h3>
          <div className="space-y-4 mb-4">
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Question</label>
              <input type="text" value={form.question} onChange={e => setForm({...form, question: e.target.value})} placeholder="What is the check-in time?"
                className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-secondary/50 transition-colors placeholder:text-muted-foreground/40" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Answer</label>
              <textarea value={form.answer} onChange={e => setForm({...form, answer: e.target.value})} rows={4} placeholder="Check-in is from 3:00 PM..."
                className="w-full bg-input border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-secondary/50 resize-none transition-colors placeholder:text-muted-foreground/40" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">Category</label>
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                className="w-full bg-input border border-border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-secondary/50 appearance-none">
                {["general","arrival","amenities","booking","special"].map(c => <option key={c} value={c} className="bg-card capitalize">{c}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={resetForm} className="glass border border-border px-4 py-2 rounded-xl text-sm">Cancel</button>
            <button onClick={submit} disabled={!form.question || !form.answer || createFaq.isPending}
              className="bg-secondary text-secondary-foreground px-5 py-2 rounded-xl text-sm font-medium hover:bg-secondary/90 transition-all disabled:opacity-50">
              {createFaq.isPending ? "Adding..." : "Add FAQ"}
            </button>
          </div>
        </motion.div>
      )}

      <div className="space-y-3">
        {faqs.length === 0 && <p className="text-muted-foreground text-center py-12">No FAQs yet. FAQs you add will appear on the public /faq page.</p>}
        {faqs.map(faq => (
          <div key={faq.id} className="glass rounded-2xl p-5 border border-border">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-muted-foreground capitalize bg-muted/40 border border-border px-2 py-0.5 rounded-full">{faq.category}</span>
                  {faq.active && <span className="text-xs text-green-400">Active</span>}
                </div>
                <p className="font-medium mb-1">{faq.question}</p>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
              <button onClick={() => deleteFaq.mutate({ id: faq.id })} className="text-muted-foreground hover:text-destructive transition-colors shrink-0">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MessagesTab() {
  const { data: settings = {} } = useSettings();
  const { data: messages = [] } = useContactMessages();
  const markRead = useMarkMessageRead();
  const deleteMsg = useDeleteMessage();

  const waNumbers = settings.whatsapp_numbers?.split(",").map(n => n.trim().replace(/\D/g,"")).filter(Boolean) || [];

  const buildWaUrl = (msg, number) => {
    const text = `*New Guest Message — Junction hotel & Suites Hotel*\n\nFrom: ${msg.name}\nEmail: ${msg.email}\nSubject: ${msg.subject || "General Enquiry"}\n\nMessage:\n${msg.message}`;
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Customer Messages</h2>
        {waNumbers.length > 0 ? (
          <div className="flex items-center gap-2 text-xs text-green-400">
            <div className="w-2 h-2 rounded-full bg-green-400" />
            {waNumbers.length} WhatsApp number{waNumbers.length > 1 ? "s" : ""} configured
          </div>
        ) : (
          <div className="text-xs text-muted-foreground">No WhatsApp numbers configured — add them in Settings</div>
        )}
      </div>

      {messages.length === 0 && (
        <div className="text-center py-16 text-muted-foreground">
          <MessageSquare size={32} className="mx-auto mb-3 opacity-30" />
          <p>No messages yet. Messages from the Contact page will appear here.</p>
        </div>
      )}

      <div className="space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`glass rounded-2xl p-5 border transition-colors ${msg.read ? "border-border opacity-70" : "border-primary/30"}`}>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {!msg.read && <span className="w-2 h-2 rounded-full bg-primary" />}
                  <p className="font-semibold">{msg.name}</p>
                  <span className="text-xs text-muted-foreground">{msg.email}</span>
                </div>
                {msg.subject && <p className="text-sm text-primary mb-1">{msg.subject}</p>}
                <p className="text-sm text-muted-foreground leading-relaxed">{msg.message}</p>
                <p className="text-xs text-muted-foreground mt-2">{msg.createdAt ? new Date(msg.createdAt).toLocaleString() : ""}</p>
              </div>
              <button onClick={() => deleteMsg.mutate({ id: msg.id })} className="text-muted-foreground hover:text-destructive transition-colors shrink-0">
                <Trash2 size={14} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
              {!msg.read && (
                <button onClick={() => markRead.mutate({ id: msg.id })}
                  className="text-xs glass border border-border px-3 py-1.5 rounded-xl hover:bg-primary/10 transition-all">
                  Mark as Read
                </button>
              )}
              {waNumbers.map(num => (
                <a key={num} href={buildWaUrl(msg, num)} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 border border-green-500/30 px-3 py-1.5 rounded-xl hover:bg-green-500/20 transition-all">
                  <ExternalLink size={11} /> Forward to +{num.slice(-6)}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RoomsTab() {
  const { data: apiRooms = [] } = useListRooms();
  const updateRoom = useUpdateRoom();

  const FALLBACK = [
    { id: 1, name: "Presidential Suite", type: "suite", pricePerNight: 12000, capacity: 4, available: true },
    { id: 2, name: "Special Villa", type: "villa", pricePerNight: 24000, capacity: 6, available: true },
    { id: 3, name: "Deluxe in the Saburb", type: "deluxe", pricePerNight: 65000, capacity: 2, available: true },
    { id: 4, name: "Garden Deluxe", type: "deluxe", pricePerNight: 42000, capacity: 2, available: false },
    { id: 5, name: "Family Beach Villa", type: "family", pricePerNight: 150000, capacity: 6, available: true },
    { id: 6, name: "Lagoon Bungalow", type: "standard", pricePerNight: 32000, capacity: 2, available: true },
  ];
  const rooms = apiRooms.length > 0 ? apiRooms : FALLBACK;

  const toggleAvailability = (room) => {
    updateRoom.mutate({ pathParams: { id: room.id }, data: { available: !room.available } });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold">Room Availability Override</h2>
        <p className="text-sm text-muted-foreground mt-1">Manually override room availability, overriding the automatic booking system.</p>
      </div>
      <div className="space-y-3">
        {rooms.map(room => {
          const price = typeof room.pricePerNight === "number" ? room.pricePerNight : parseFloat(room.pricePerNight || 0);
          return (
            <div key={room.id} className="glass rounded-2xl p-5 border border-border flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold">{room.name}</p>
                <p className="text-xs text-muted-foreground capitalize mt-0.5">{room.type} · {room.capacity} guests · Ksh {price.toLocaleString()}/night</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-xs px-2.5 py-1 rounded-full border ${room.available ? "text-green-400 bg-green-400/10 border-green-400/30" : "text-red-400 bg-red-400/10 border-red-400/30"}`}>
                  {room.available ? "Available" : "Unavailable"}
                </span>
                <button onClick={() => toggleAvailability(room)}
                  className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border transition-all ${
                    room.available
                      ? "border-red-400/30 text-red-400 hover:bg-red-400/10"
                      : "border-green-400/30 text-green-400 hover:bg-green-400/10"
                  }`}>
                  {room.available ? <EyeOff size={12} /> : <Eye size={12} />}
                  {room.available ? "Set Unavailable" : "Set Available"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
