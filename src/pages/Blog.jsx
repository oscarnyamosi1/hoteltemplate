import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import { useBlogPosts } from "@/hooks/useApi";

import { DEFAULT_SETTINGS } from "@/data/staticData"

const companyName = DEFAULT_SETTINGS?.company_name

const FALLBACK_POSTS = [
  { id: 1, title: "The Art of the Perfect Kisii Sunset", excerpt: "There is a ritual here. Every evening at Junction hotel & Suites, as the sun begins its descent, guests gather at the shoreline. This is what we live for.", imageUrl: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=80", author: "Junction hotel & Suites Team", category: "resort", createdAt: "2026-05-20T00:00:00Z", published: true, featured: true },
  { id: 2, title: "Five Reasons to Visit kisii in June", excerpt: "The wet season gets a bad reputation. We're here to tell you the truth — June at Junction hotel & Suites is one of the most magical times to visit.", imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", author: "Sophie, Concierge", category: "travel", createdAt: "2026-05-10T00:00:00Z", published: true, featured: false },
  { id: 3, title: "Inside Our New Chef's Table Experience", excerpt: "Executive Chef Henri has crafted a new seven-course tasting menu that takes guests on a journey through the Indian Ocean's finest produce.", imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80", author: "Henri Laurent", category: "dining", createdAt: "2026-04-28T00:00:00Z", published: true, featured: true },
  { id: 4, title: "Coral Restoration: Our Commitment to the Reef", excerpt: "For every villa booked, Junction hotel & Suites plants a coral fragment. In 2025, we restored over 2,400 square metres of reef. This is our story.", imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80", author: "Marine Team", category: "sustainability", createdAt: "2026-04-15T00:00:00Z", published: true, featured: false },
];

const CATEGORY_COLORS = {
  resort: "text-primary border-primary/30 bg-primary/10",
  travel: "text-blue-400 border-blue-400/30 bg-blue-400/10",
  dining: "text-secondary border-secondary/30 bg-secondary/10",
  sustainability: "text-green-400 border-green-400/30 bg-green-400/10",
  wellness: "text-purple-400 border-purple-400/30 bg-purple-400/10",
};

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);
  const { data: dbPosts = [] } = useBlogPosts({ published: "true" });

  const posts = dbPosts.length > 0 ? dbPosts : FALLBACK_POSTS;
  const featured = posts.find(p => p.featured);
  const rest = posts.filter(p => !p.featured);

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    } catch { return ""; }
  };

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <button onClick={() => setSelectedPost(null)} className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-8 transition-colors">
            ← Back to Blog
          </button>
          <div className="h-72 rounded-3xl overflow-hidden mb-8">
            <img src={selectedPost.imageUrl || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"} alt={selectedPost.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span className={`text-xs px-2.5 py-1 rounded-full border capitalize ${CATEGORY_COLORS[selectedPost.category] || CATEGORY_COLORS.resort}`}>{selectedPost.category}</span>
            <span className="text-xs text-muted-foreground">{formatDate(selectedPost.createdAt)}</span>
            <span className="text-xs text-muted-foreground">By {selectedPost.author}</span>
          </div>
          <h1 className="text-3xl font-bold mb-6">{selectedPost.title}</h1>
          <div className="prose prose-invert max-w-none text-muted-foreground leading-relaxed">
            <p className="text-lg mb-4">{selectedPost.excerpt}</p>
            <p>{selectedPost.content || selectedPost.excerpt}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=1920&q=80" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary text-xs tracking-[0.3em] uppercase mb-4">Stories & Insights</p>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">The {companyName} <span className="font-serif italic text-gradient-gold">Journal</span></h1>
            <p className="text-muted-foreground max-w-xl mx-auto">Inspiration, guides, and stories from our island sanctuary.</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        {/* Featured post */}
        {featured && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            onClick={() => setSelectedPost(featured)}
            className="group grid lg:grid-cols-2 gap-8 mb-16 glass rounded-3xl overflow-hidden border border-border cursor-pointer hover-lift">
            <div className="h-72 lg:h-auto overflow-hidden">
              <img src={featured.imageUrl || ""} alt={featured.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-xs px-2.5 py-1 rounded-full border capitalize ${CATEGORY_COLORS[featured.category] || CATEGORY_COLORS.resort}`}>{featured.category}</span>
                <span className="text-xs text-primary font-medium">Featured</span>
              </div>
              <h2 className="text-2xl font-bold mb-4">{featured.title}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">{featured.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1"><Calendar size={11} /><span>{formatDate(featured.createdAt)}</span></div>
                  <span>By {featured.author}</span>
                </div>
                <button className="flex items-center gap-2 text-sm text-primary group/btn">
                  Read More <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Post grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedPost(post)}
              className="group glass rounded-2xl overflow-hidden border border-border cursor-pointer hover-lift">
              <div className="h-48 overflow-hidden">
                <img src={post.imageUrl || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80"} alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${CATEGORY_COLORS[post.category] || CATEGORY_COLORS.resort}`}>{post.category}</span>
                  <span className="text-xs text-muted-foreground ml-auto">{formatDate(post.createdAt)}</span>
                </div>
                <h3 className="font-semibold mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">By {post.author}</span>
                  <button className="text-xs text-primary flex items-center gap-1 hover:gap-2 transition-all">
                    Read <ArrowRight size={11} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">No blog posts yet. Check back soon.</p>
          </div>
        )}
      </div>
    </div>
  );
}
