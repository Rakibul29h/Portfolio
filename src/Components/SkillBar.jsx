"use client"
import React from 'react';
import { motion } from "motion/react"
const SkillBar = ({name,level}) => {
    return (
          <div className="mb-6">
    <div className="flex justify-between mb-2">
      <span className="text-sm font-medium text-gray-300">{name}</span>
      <span className="text-xs font-mono text-indigo-400">{level}%</span>
    </div>
    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="h-full bg-linear-to-r from-indigo-500 to-violet-500"
      />
    </div>
  </div>
    );
};

export default SkillBar;