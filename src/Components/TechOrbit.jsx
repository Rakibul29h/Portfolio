import React from 'react';
import Image from 'next/image';


const TechOrbit = ({ 
  centerImageSrc = "/Assets/Profile Image.png", 
  logoSize = 60
}) => {
  
 
  const orbitItems = [
    { 
      id: 1, 
      name: "Node.js", 
      icon: "/Assets/node.svg", 
      color: "bg-green-50 border-green-200" 
    },

    { 
      id: 2, 
      name: "JavaScript", 
      icon: "/Assets/javascript.svg", 
      color: "bg-yellow-50 border-yellow-200" 
    },
    { 
      id: 3, 
      name: "React", 
      icon: "/Assets/react.svg", 
      color: "bg-blue-50 border-blue-200" 
    },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen  p-10">
      
      {/* Main Container */}
      <div className="relative w-80 h-80 flex items-center justify-center">
        
        {/* 1. The Rotating Circle Curve */}
        <div className="absolute inset-0 animate-spin-slow">
          <svg className="w-full h-full" viewBox="0 0 100 100">
             <path 
               id="curve" 
               d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" 
               fill="none" 
               className="stroke-purple-500/50" 
               strokeWidth="2"
             />
          </svg>
        </div>

        {/* 2. The Floating Nodes */}
        {/* Top Right */}
        <div className="absolute -top-2 right-8 animate-float-up">
           <div className={`p-2 rounded-full shadow-lg border-2 ${orbitItems[0]?.color} flex items-center justify-center`} style={{ width: logoSize, height: logoSize }}>
             <div className="relative w-full h-full">
               <Image 
                 src={orbitItems[0].icon} 
                 alt={orbitItems[0].name} 
                 fill
                 className="object-contain p-1"
               />
             </div>
           </div>
        </div>

        {/* Bottom Right */}
        <div className="absolute bottom-8 -right-2 animate-float-down">
           <div className={`p-2 rounded-full shadow-lg border-2 ${orbitItems[1]?.color} flex items-center justify-center`} style={{ width: logoSize, height: logoSize }}>
             <div className="relative w-full h-full">
               <Image 
                 src={orbitItems[1].icon} 
                 alt={orbitItems[1].name} 
                 fill
                 className="object-contain p-1"
               />
             </div>
           </div>
        </div>

        {/* Bottom Left */}
        <div className="absolute -bottom-2 left-8 animate-float-up">
           <div className={`p-2 rounded-full shadow-lg border-2 ${orbitItems[2].color} flex items-center justify-center`} style={{ width: logoSize, height: logoSize }}>
             <div className="relative w-full h-full">
               <Image 
                 src={orbitItems[2].icon} 
                 alt={orbitItems[2].name} 
                 fill
                 className="object-contain p-1"
               />
             </div>
           </div>
        </div>

   

        {/* 3. Central Image (Next.js Optimized) */}
        <div className="relative z-10 w-48 h-48 rounded-full overflow-hidden border-4 border-white/70 shadow-2xl">
          <Image 
            src={centerImageSrc} 
            alt="Profile" 
            fill
            className="object-cover object-top scale-90 "
            priority
          />
        </div>

      </div>

      {/* Custom Animations for Tailwind */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }

        @keyframes float-up {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-float-up {
          animation: float-up 4s ease-in-out infinite;
        }

        @keyframes float-down {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(12px); }
        }
        .animate-float-down {
          animation: float-down 4s ease-in-out infinite;
          animation-delay: 2s;
        }
      `}</style>

    </div>
  );
};

export default TechOrbit;