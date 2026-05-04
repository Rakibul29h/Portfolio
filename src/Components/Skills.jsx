import React from 'react';
import SectionHeading from './SectionHeading';
import { CheckCircle2, Sparkles } from 'lucide-react';
import SkillBar from './SkillBar';

const Skills = () => {
    return (
        <section id="skills" className="py-32 px-6 max-w-7xl mx-auto">
        <SectionHeading title="Skills & Expertise" subtitle="Technical Proficiency" />
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Sparkles className="text-indigo-400" size={24} /> Development
            </h3>
            <SkillBar name="Frontend Architecture" level={90} />
            <SkillBar name="React & Ecosystem" level={80} />
            <SkillBar name="UI Motion & Animations" level={85} />
            <SkillBar name="Performance Optimization" level={90} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <h3 className="text-2xl font-bold mb-4 col-span-full flex items-center gap-3">
              <CheckCircle2 className="text-violet-400" size={24} /> Soft Skills
            </h3>
            {[
              "Technical Mentorship", 
              "UI/UX Research", 
              "Problem Solving",
              "System Design"
            ].map(skill => (
              <div key={skill} className="flex items-center gap-3 p-4 bg-white/2 border border-white/5 rounded-xl">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                <span className="text-sm text-gray-300">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
};

export default Skills;