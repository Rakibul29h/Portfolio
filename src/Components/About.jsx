"use client";
import React from "react";
import SectionHeading from "./SectionHeading";
import { User } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

const About = () => {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl bg-linear-to-br from-gray-600 to-violet-700 relative overflow-hidden group">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            {/* Replace with your image */}
            <div className="absolute inset-0 flex items-center justify-center text-white/10 italic">
              <Image
                className="object-cover object-top rounded-xl"
                src={"/Assets/Profile Image.png"}
                alt="My Profile Image"
                fill
                sizes="(max-width: 640px) 160px,
             (max-width: 768px) 224px,
             288px"
              ></Image>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-500 rounded-2xl flex items-center justify-center shadow-2xl">
            <div className="text-center">
              <div className="text-3xl font-bold">01+</div>
              <div className="text-[10px] uppercase tracking-widest opacity-80">
                Years Exp
              </div>
            </div>
          </div>
        </motion.div>

        <div>
          <SectionHeading title="About Me" subtitle="My Journey" />
          <p className="text-gray-400 text-lg mb-6">
            I'm a developer who bridges the gap between design and engineering.
            My focus is on writing clean, efficient code while maintaining a
            strict eye for aesthetic details.
          </p>
          <p className="text-gray-400 text-lg mb-8">
            I work with MongoDB, Express.js, React, and Node.js to develop
            full-stack solutions, from designing responsive user interfaces to
            building secure and efficient backend systems. I enjoy turning ideas
            into real-world applications and continuously refining my
            development workflow. Alongside development, I actively strengthen
            my problem-solving skills and core computer science fundamentals to
            write better, more optimized code. I’m always learning, building,
            and pushing myself to grow as a developer and contribute to
            meaningful projects.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border border-white/5 bg-white/2 rounded-2xl">
              <h4 className="text-indigo-400 font-bold mb-1 font-mono">
                Performance
              </h4>
              <p className="text-xs text-gray-500 uppercase">
                Core Web Vitals Obsessed
              </p>
            </div>
            <div className="p-4 border border-white/5 bg-white/2rounded-2xl">
              <h4 className="text-violet-400 font-bold mb-1 font-mono">
                UI/UX
              </h4>
              <p className="text-xs text-gray-500 uppercase">
                Pixel Perfect Design
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
