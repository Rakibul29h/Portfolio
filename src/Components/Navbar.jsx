"use client";
import { Menu, X } from "lucide-react";
import React, { useEffect, useEffectEvent, useState } from "react";
import Logo from "./logo/Logo";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Nav links configuration
  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Tech Stack", href: "#stack", id: "stack" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    
    { name: "Contact Us", href: "#contact", id: "contact" },
  ];

  // Handle scroll for navbar appearance changes
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for active section highlighting
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // Trigger when section is in middle of screen
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    // Observe all sections
    navLinks.forEach((link) => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* --- GLOSSY NAVBAR --- */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 py-4 ${
          isScrolled ? "mt-0" : "mt-4"
        }`}
      >
        <div
          className={`max-w-360 mx-auto rounded-2xl border border-white/10 transition-all duration-500 ${
            isScrolled
              ? "bg-slate-900/60 backdrop-blur-xl shadow-2xl py-3 px-6"
              : "bg-white/5 backdrop-blur-md py-4 px-8"
          }`}
          style={{
            boxShadow: isScrolled ? "0 8px 32px 0 rgba(0, 0, 0, 0.4)" : "none",
            backgroundImage:
              "linear-gradient(to bottom right, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
          }}
        >
          <div className="flex items-center justify-between">
            <Logo size={60}></Logo>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    activeSection === link.id
                      ? "text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-purple-500 transition-all ${
                      activeSection === link.id
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              ))}
              {/* <a
                href="#contact"
                className="bg-white/10 hover:bg-white text-white hover:text-slate-950 border border-white/20 px-5 py-2 rounded-xl text-sm font-semibold transition-all backdrop-blur-sm"
              >
                Contact Now
              </a> */}
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-slate-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu (Glossy Overlay) */}
        <div
          className={`md:hidden absolute top-full left-4 right-4 mt-2 transition-all duration-300 origin-top ${
            mobileMenuOpen
              ? "scale-y-100 opacity-100"
              : "scale-y-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="bg-white-900/90 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-slate-300 hover:text-purple-400"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <hr className="border-white/10" />
              <button className="w-full bg-purple-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-purple-500/20">
                Contact Now
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
