import React from 'react';
import SectionHeading from './SectionHeading';
import GlassCard from './CardComponent/GlassCard';
import { Braces, Layers, Terminal } from 'lucide-react';

const TechStack = () => {
    return (
              <section id="stack" className="py-32 px-6 max-w-7xl mx-auto bg-white/1 rounded-[4rem]">
        <SectionHeading title="Tech Stack" subtitle="Tools & Technologies" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard>
            <Braces className="text-indigo-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-4">Frontend</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'Next.js', 'TypeScript', 'Tailwind', 'JavaScript', 'Framer Motion'].map(s => (
                <span key={s} className="px-3 py-1 rounded-md bg-white/5 text-xs text-indigo-200 border border-white/10">{s}</span>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <Layers className="text-violet-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-4">Backend</h3>
            <div className="flex flex-wrap gap-2">
              {['Node.js', 'Firebase', 'Express ', 'MongoDB'].map(s => (
                <span key={s} className="px-3 py-1 rounded-md bg-white/5 text-xs text-violet-200 border border-white/10">{s}</span>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <Terminal className="text-emerald-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-4">DevOps</h3>
            <div className="flex flex-wrap gap-2">
              {[ 'Vercel', 'Git', ].map(s => (
                <span key={s} className="px-3 py-1 rounded-md bg-white/5 text-xs text-emerald-200 border border-white/10">{s}</span>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>
    );
};

export default TechStack;