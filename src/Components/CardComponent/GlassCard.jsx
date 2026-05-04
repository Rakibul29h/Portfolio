import React from 'react';

const GlassCard = ({children,className=""}) => {
    return (
       <div className={`p-8 rounded-3xl border border-white/5 bg-white/2 backdrop-blur-md hover:bg-white/2 transition-all duration-300 ${className}`}>
    {children}
  </div>
    );
};

export default GlassCard;