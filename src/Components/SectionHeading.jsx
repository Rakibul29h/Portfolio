"use client"
import React from 'react';
import { motion } from "motion/react"
const SectionHeading = ({title, subtitle}) => {
    return (
       <div className="mb-16">
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
    >
      {title}<span className="text-indigo-500">.</span>
    </motion.h2>
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: '80px' }}
      viewport={{ once: true }}
      className="h-1 bg-indigo-500 mb-4"
    />
    <p className="text-gray-400 font-mono text-sm uppercase tracking-widest">{subtitle}</p>
  </div>
    );
};

export default SectionHeading;