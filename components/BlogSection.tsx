import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, Calendar, ArrowUpRight } from 'lucide-react';

const posts = [
  { 
    id: 1, 
    category: "Technologie", 
    title: "Die Zukunft der Arena: VR & AR revolutionieren eSports.", 
    date: "12. Okt 2025", 
    readTime: "8 min", 
    image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&q=80&w=1200",
    excerpt: "Virtuelle Welten verschmelzen mit der Realität. Wir blicken hinter die Kulissen der nächsten Generation."
  },
  { 
    id: 2, 
    category: "Marketing", 
    title: "Smarte Lead-Generierung am Messestand.", 
    date: "28. Sep 2025", 
    readTime: "5 min", 
    image: "https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: 3, 
    category: "Events", 
    title: "Hybrid-Events: Online & Offline Brücken.", 
    date: "15. Sep 2025", 
    readTime: "6 min", 
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: 4, 
    category: "Gaming", 
    title: "Warum Mobile Gaming die Branche dominiert.", 
    date: "02. Sep 2025", 
    readTime: "4 min", 
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: 5, 
    category: "Strategie", 
    title: "Content-Recycling: Events nachhaltig ausschlachten.", 
    date: "20. Aug 2025", 
    readTime: "7 min", 
    image: "https://images.unsplash.com/photo-1598550874175-4d0fe4a2c90b?auto=format&fit=crop&q=80&w=600" 
  },
  { 
    id: 6, 
    category: "Production", 
    title: "Streaming-Setups für High-Stakes Turniere.", 
    date: "10. Aug 2025", 
    readTime: "10 min", 
    image: "https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=600" 
  }
];

export const BlogSection: React.FC = () => {
  return (
    <div className="w-full flex items-center justify-center p-0 md:p-4">
      {/* Container auf exakt 100vh begrenzt */}
      <section className="w-full h-screen bg-white rounded-none md:rounded-[3.2rem] border-y md:border border-[#d1dbd2] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.05)] overflow-hidden relative flex flex-col py-6 md:py-12 lg:py-16 px-6 md:px-14 lg:px-20" id="blog">
        
        {/* Header Section */}
        <div className="flex flex-row items-center justify-between mb-6 md:mb-12 gap-8 shrink-0">
          <div className="max-w-2xl">
            <div className="text-emerald-600 font-black tracking-[0.4em] uppercase text-[8px] md:text-[10px] mb-2 md:mb-4">
              Insights
            </div>
            <h2 className="text-[clamp(32px,5vh,96px)] font-black tracking-tighter text-slate-900 leading-[0.85]">
              Blog.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-950 text-white px-5 py-2.5 md:px-8 md:py-4 rounded-xl md:rounded-2xl font-black text-[9px] md:text-xs uppercase tracking-widest shadow-xl flex items-center gap-2 group"
            >
              Alle
              <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 group-hover:rotate-45 transition-transform" />
            </motion.button>
          </div>
        </div>

        {/* Layout: Featured (Top on Mobile) + Horizontal Gallery (Bottom on Mobile) */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-16 flex-1 overflow-hidden">
          
          {/* Featured Article */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 h-[50vh] lg:h-full flex flex-col group cursor-pointer"
          >
            <div className="relative flex-1 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden mb-4 md:mb-6 shadow-2xl bg-slate-100">
              <img 
                src={posts[0].image} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                alt={posts[0].title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70" />
              <div className="absolute top-4 left-4 md:top-6 md:left-6 flex gap-2">
                <div className="px-3 py-1 rounded-full bg-emerald-400 text-[8px] font-black uppercase text-slate-900">
                  Top
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8">
                 <div className="flex items-center gap-2 text-white/60 text-[8px] font-black uppercase tracking-widest mb-2">
                   <span>{posts[0].date}</span>
                   <span className="w-1 h-1 bg-white/20 rounded-full" />
                   <span>{posts[0].readTime}</span>
                 </div>
                 <h3 className="text-white text-[clamp(20px,2.8vh,48px)] font-black tracking-tighter leading-[0.95] line-clamp-2">
                   {posts[0].title}
                 </h3>
              </div>
            </div>
            {/* Desktop Only Excerpt to save space on mobile */}
            <p className="hidden lg:block text-slate-500 text-base font-medium leading-relaxed mb-6 max-w-xl">
              {posts[0].excerpt}
            </p>
          </motion.div>

          {/* Right/Bottom Column: Gallery */}
          <div className="lg:col-span-5 flex flex-col h-full overflow-hidden">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 shrink-0">
              <h4 className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] text-slate-900">Neueste</h4>
              <span className="text-[8px] font-bold text-slate-300">Entdecken</span>
            </div>

            {/* Mobile: Horizontal Gallery / Desktop: Vertical List */}
            <div className="flex-1 overflow-x-auto lg:overflow-y-auto no-scrollbar flex lg:flex-col gap-4 lg:gap-4 pb-4 lg:pb-0 snap-x snap-mandatory px-2 -mx-2 lg:px-0 lg:mx-0">
              {posts.slice(1).map((post, i) => (
                <motion.div 
                  key={post.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="min-w-[75vw] lg:min-w-0 flex flex-row items-center gap-4 p-3 rounded-[1.5rem] md:rounded-[1.8rem] bg-slate-50 lg:bg-transparent lg:hover:bg-slate-50 transition-all border border-slate-100 lg:border-transparent lg:hover:border-slate-100 group cursor-pointer snap-center"
                >
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-xl md:rounded-2xl overflow-hidden shrink-0 shadow-sm">
                    <img 
                      src={post.image} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      alt={post.title} 
                    />
                  </div>
                  <div className="flex flex-col justify-center flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[7px] font-black text-emerald-500 uppercase tracking-widest">{post.category}</span>
                    </div>
                    <h4 className="text-slate-900 text-xs md:text-base font-black tracking-tight leading-tight group-hover:text-emerald-600 transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; } 
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @media (min-width: 1024px) {
          .flex-1.overflow-y-auto::-webkit-scrollbar {
            width: 3px;
          }
          .flex-1.overflow-y-auto::-webkit-scrollbar-track {
            background: transparent;
          }
          .flex-1.overflow-y-auto::-webkit-scrollbar-thumb {
            background: #f1f5f9;
            border-radius: 10px;
          }
        }
      `}</style>
    </div>
  );
};