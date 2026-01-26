import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface BeautifulAppearProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const BeautifulAppear: React.FC<BeautifulAppearProps> = ({ children, delay = 0, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface WordProps {
  children: string;
  progress: any;
  range: [number, number];
}

const Word: React.FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block mr-[0.25em]">
      <motion.span style={{ opacity }} className="text-slate-900">
        {children}
      </motion.span>
    </span>
  );
};

export const ScrollTextSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Track scroll progress of the section within the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start center"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const headline = "Wir entwickeln Markenaktivierungen für Unternehmen, die mehr wollen als Aufmerksamkeit.";
  const words = headline.split(" ");

  return (
    <div className="w-full flex items-center justify-center p-0 md:p-4">
      {/* Sektion auf exakt 100vh begrenzt */}
      <section 
        ref={sectionRef}
        className="w-full h-screen bg-white rounded-none md:rounded-[3.2rem] border-y md:border border-[#d1dbd2] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] overflow-hidden relative flex flex-col justify-between py-10 md:py-16 lg:py-20 px-6 md:px-16 lg:px-24"
      >
        
        {/* Top Content: Rechtsbündig ausgerichtet */}
        <div className="flex flex-col items-end text-right w-full">
          <BeautifulAppear className="flex flex-col items-end">
            <div className="flex flex-row-reverse items-center gap-4 mb-4 md:mb-8">
              <div className="w-8 h-8 md:w-12 md:h-12 bg-[#10b981] rounded-lg md:rounded-xl flex items-center justify-center rotate-12 shadow-xl shadow-emerald-500/20 shrink-0">
                <span className="text-white text-[12px] md:text-[14px] font-black italic">!</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-emerald-600 text-[8px] md:text-[10px] font-black tracking-[0.4em] uppercase">Status Quo</span>
                <div className="h-0.5 w-6 md:w-8 bg-emerald-500/20 mt-1" />
              </div>
            </div>
          </BeautifulAppear>
          
          <div className="max-w-4xl">
            {/* Apple-Style Scroll Reveal Headline */}
            <h2 className="text-[clamp(22px,4vh,64px)] font-black leading-[1] tracking-tighter mb-4 md:mb-8 flex flex-wrap justify-end">
              {words.map((word, i) => {
                const start = i / words.length;
                const end = (i + 1) / words.length;
                return (
                  <Word key={i} progress={smoothProgress} range={[start, end]}>
                    {word}
                  </Word>
                );
              })}
            </h2>
            
            <BeautifulAppear delay={0.4}>
              <p className="text-[clamp(13px,1.5vh,22px)] text-slate-500 font-medium leading-tight tracking-tight max-w-xl ml-auto">
                Wir schaffen Erlebnisse, die Marken aktivieren, Zielgruppen begeistern und datenbasierte Ergebnisse liefern – durch die Kombination aus Gamification, Technik und Software.
              </p>
            </BeautifulAppear>
          </div>
        </div>

        {/* Horizontal Card Grid (Mobile: Snap-To-Center Carousel) */}
        <div className="flex lg:grid lg:grid-cols-4 gap-4 md:gap-6 items-end overflow-x-auto lg:overflow-visible pb-8 lg:pb-0 no-scrollbar mt-auto h-auto max-h-[42vh] md:max-h-[48vh] snap-x snap-mandatory px-4 -mx-6 md:px-0 md:mx-0">
          {[
            { color: 'bg-slate-950', text: 'white', title: 'Marken Identität.', sub: 'Strategie', height: 'h-[32vh] md:h-[40vh] lg:h-[45vh]', content: 'Konzepte für einzigartige Marken.' },
            { color: 'bg-slate-900', text: 'white', title: 'Wachstum.', sub: 'Growth', height: 'h-[25vh] md:h-[32vh] lg:h-[35vh]', img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200' },
            { color: 'bg-slate-100', text: 'white', title: 'Kreativität.', sub: 'Creative', height: 'h-[35vh] md:h-[42vh] lg:h-[48vh]', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200' },
            { color: 'bg-[#f2f6f3]', text: 'slate-900', title: 'Dedicated Team.', sub: 'Powerful', height: 'h-[28vh] md:h-[35vh] lg:h-[38vh]', content: 'Wir sprechen Gaming.', team: true }
          ].map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`flex-shrink-0 w-[80%] md:w-[280px] lg:w-full ${card.height} ${card.color} rounded-[2rem] p-6 md:p-8 flex flex-col justify-between relative overflow-hidden border border-black/5 shadow-lg group snap-center`}
            >
              {card.img && <img src={card.img} className="absolute inset-0 w-full h-full object-cover brightness-75 transition-transform duration-1000 group-hover:scale-105" />}
              {card.img && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />}
              
              <div className="relative z-10">
                <div className={`px-2 py-1 w-fit rounded-full border border-black/5 bg-white/10 backdrop-blur text-[7px] md:text-[9px] font-black uppercase tracking-widest text-${card.text}/60`}>{card.sub}</div>
              </div>
              
              <div className="relative z-10">
                <div className="w-1 h-1 bg-emerald-500 rounded-full mb-3" />
                <h3 className={`text-${card.text} text-[clamp(16px,2vh,28px)] font-black tracking-tighter mb-1 md:mb-3 leading-[1.1]`}>{card.title}</h3>
                {card.content && <p className={`text-${card.text}/40 text-[9px] md:text-xs font-medium line-clamp-1`}>{card.content}</p>}
                {card.team && (
                  <div className="flex -space-x-2 mt-2">
                    {[1, 2, 3].map((j) => (
                      <div key={j} className="w-6 h-6 md:w-10 md:h-10 rounded-full border border-[#f2f6f3] overflow-hidden shadow-lg"><img src={`https://i.pravatar.cc/150?u=${j}`} className="w-full h-full object-cover" /></div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
    </div>
  );
};