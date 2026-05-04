import React from "react";
import Particlebackground from "./Particlebackground";
import Image from "next/image";
import FindOut from "./FindOut";
import TechOrbit from "./TechOrbit";

const HomeSection = () => {
  return (
    <section
      id="home"
      className="w-full min-h-[70vh] relative bg-black overflow-hidden"
    >
      <Particlebackground></Particlebackground>

      <div
        className="absolute -top-12 -left-32 w-[70vw] sm:w-[500vw] md:w-[40vw] h-[70vh] sm:h-[50vh] md:h-[40vh] max-w-125 max-h-125 rounded-full
            bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
            "
      ></div>
      <div
        className="absolute bottom-0 right-32 w-[70vw] sm:w-[500vw] md:w-[40vw] h-[70vh] sm:h-[50vh] md:h-[40vh] max-w-125 max-h-125 rounded-full
            bg-linear-to-r from-[#302b63] via-[#00bf8f] to-[#1cd8d2] opacity-30 sm:opacity-20 md:opacity-10 blur-[100px] sm:blur-[130px] md:blur-[150px]
            animate-pulse
            "
      ></div>

      <div className="max-w-7xl mx-auto  px-6 md:px-10 flex flex-col-reverse md:flex-row items-center md:justify-center md:items-center min-h-[80vh] gap-10">
        <div className=" flex-1 w-full pb-20 md:pb-0  md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#1cd8d2] to-[#302b63] drop-shadow-lg">
            Hello I'm
          </h1>
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold">
            Rakibul Islam
          </h1>
          <p className="mt-6 text-lg sm:text-xl md:text-2xl text-gray-300">
            I turn complex ideas into seamless, high-impact web experiences —
            building modern, scalable, and lightning-fast applications that make
            a difference.
          </p>
          <div className="md:-my-30 md:py-40 flex flex-col items-center">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Find with me
            </h3>
            <FindOut></FindOut>
          </div>

        </div>
        <div className="relative mx-auto flex items-center justify-center flex-1 w-full md:w-1/2">
          <div className="relative  z-10 glass-card rounded-3xl overflow-hidden  md:p-4">
       
            <TechOrbit></TechOrbit>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 blur-[80px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
