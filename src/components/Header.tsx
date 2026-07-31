"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Download, Globe } from "lucide-react";

const navigation = [
  { name: "Features", href: "#features" },
  { name: "Screenshots", href: "#screenshots" },
  { name: "Community", href: "#community" },
  { name: "Download", href: "#download" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ${
          isScrolled 
            ? "py-3 bg-black backdrop-blur-2xl border-b border-yellow-500/10 shadow-lg shadow-black/40" 
            : "py-5 bg-black border-b border-yellow-500/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            
            {/* Logo and Version Frame */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                YBS <span className="bg-gradient-to-r from-primary-400 to-yellow-400 bg-clip-text text-transparent">AI</span>
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 bg-black border border-yellow-500/10 p-1 rounded-full">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-yellow-100/60 hover:text-primary-400 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 relative group"
                >
                  <span className="relative z-10">{item.name}</span>
                  <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-500 rounded-full opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"></span>
                </Link>
              ))}
            </nav>

            {/* Actions: Download Button & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <a
                href="https://ybs-ai.arkaryan.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2.5 bg-black/50 hover:bg-black text-yellow-100 font-semibold py-2.5 px-5 rounded-xl transition-all duration-300 border border-yellow-500/10 text-sm"
              >
                <Globe size={16} />
                <span>Web Version</span>
              </a>

              <a
                href="/ybs_aiV3.1.3.apk"
                download="ybs_aiV3.1.3.apk"
                className="hidden sm:inline-flex items-center gap-2.5 bg-gradient-to-r from-primary-500 to-yellow-500 hover:from-primary-600 hover:to-yellow-600 text-black font-semibold py-2.5 px-5 rounded-xl transition-all duration-300 shadow-md shadow-primary-500/15 hover:shadow-primary-500/25 hover:-translate-y-0.5 text-sm"
              >
                <Download size={16} />
                <span>Download APK</span>
              </a>

              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 text-yellow-100/60 hover:text-primary-400 bg-black/50 hover:bg-black rounded-xl transition-colors border border-yellow-500/10"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Slide-out Nav */}
      <div 
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Deep Blurred Solid Black Backdrop Overlay */}
        <div 
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/90 backdrop-blur-md" 
        />
        
        {/* Menu List Frame */}
        <div 
          className={`absolute top-0 right-0 bottom-0 w-72 bg-black border-l border-yellow-500/10 p-6 flex flex-col pt-24 space-y-4 transition-transform duration-300 ease-out shadow-2xl ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-yellow-100/60 hover:text-primary-400 font-medium px-4 py-3 rounded-xl hover:bg-yellow-500/5 border border-transparent hover:border-yellow-500/10 transition-all duration-200"
            >
              {item.name}
            </Link>
          ))}
          
          <a
            href="https://ybs-ai.arkaryan.net/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2.5 text-yellow-100/60 hover:text-primary-400 font-medium px-4 py-3 rounded-xl hover:bg-yellow-500/5 border border-transparent hover:border-yellow-500/10 transition-all duration-200"
          >
            <Globe size={16} />
            <span>Web Version</span>
          </a>
          
          <div className="pt-6 border-t border-yellow-500/10 mt-auto">
            <a
              href="/ybs_aiV3.1.3.apk"
              download="ybs_aiV3.1.3.apk"
              className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-primary-500 to-yellow-500 text-black font-semibold py-3 px-4 rounded-xl shadow-md w-full text-sm"
            >
              <Download size={16} />
              <span>Download APK (55 MB)</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}