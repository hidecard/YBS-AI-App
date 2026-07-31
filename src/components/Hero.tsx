"use client";
import { useState } from "react";
import { Download, Shield, MapPin, Clock, Smartphone, ChevronRight } from "lucide-react";
import Image from "next/image";

const heroScreenshots = [

  {
    src: "/screenshots/find route.jpg",
    alt: "YBS AI Find Route",
    label: "AI Route Finder",
  },
  {
    src: "/screenshots/route detail.jpg",
    alt: "YBS AI Route Detail",
    label: "Live Navigation",
  },
    {
    src: "/screenshots/home page.jpg",
    alt: "YBS AI Home Screen",
    label: "Home Dashboard",
  },
];

export default function Hero() {
  const [activeFrame, setActiveFrame] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-black min-h-screen flex items-center pt-24 pb-16">
      {/* Background Mesh Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-primary-500/10 blur-[150px] animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-yellow-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#0a0a0a_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: App Value Proposition */}
          <div className="space-y-8 lg:col-span-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-500/10 to-yellow-500/10 backdrop-blur-md text-primary-400 px-4 py-1.5 rounded-full text-sm font-medium border border-primary-500/20 shadow-sm">
              <Clock size={14} className="text-yellow-400" />
              <span>Myanmar&apos;s #1 Bus Navigation App</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Navigate Yangon&apos;s Buses{" "}
              <span className="bg-gradient-to-r from-primary-400 via-yellow-400 to-white bg-clip-text text-transparent block mt-1">
                with AI Assistance
              </span>
            </h1>

            <p className="text-lg text-yellow-100/70 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              YBS AI is an offline-first Flutter app built to transform your daily transit. Get instant Burmese-language AI route advice, community-sourced updates, and live arrival alerts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="/ybs_aiV3.1.3.apk"
                download="ybs_aiV3.1.3.apk"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-primary-500 to-yellow-500 hover:from-primary-600 hover:to-yellow-600 text-black font-semibold px-8 py-4 rounded-xl shadow-lg shadow-yellow-500/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Download size={20} />
                <span>Download APK (55 MB)</span>
                <ChevronRight size={16} className="opacity-70" />
              </a>
              
              <div className="flex items-center gap-2 bg-black/80 border border-yellow-500/20 backdrop-blur-sm px-4 py-3 rounded-xl text-xs text-yellow-400 shadow-sm">
                <Shield size={16} className="text-yellow-400" />
                <span>Offline • No Ads • Open Source</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 pt-6 border-t border-yellow-500/20">
              <div className="flex items-center gap-3 bg-black/30 p-3 rounded-xl border border-yellow-500/10">
                <div className="p-2 rounded-lg bg-primary-500/10 text-primary-400">
                  <MapPin size={18} />
                </div>
                <div className="text-left">
                  <p className="text-xs text-yellow-400/60">Connectivity</p>
                  <p className="text-sm font-semibold text-white">100% Offline Ops</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-black/30 p-3 rounded-xl border border-yellow-500/10">
                <div className="p-2 rounded-lg bg-yellow-500/10 text-yellow-400">
                  <Smartphone size={18} />
                </div>
                <div className="text-left">
                  <p className="text-xs text-yellow-400/60">Compatibility</p>
                  <p className="text-sm font-semibold text-white">Android 6.0+</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: 3D Isometric Screen Cascade */}
          <div className="lg:col-span-6 flex justify-center items-center perspective-[1200px] pt-12 lg:pt-0">
            <div className="relative w-full max-w-[480px] h-[500px] sm:h-[580px] transform-gpu rotate-x-[54deg] rotate-z-[-45deg] skew-x-[10deg]">
              
              {/* Loop through screenshots and arrange them staggered in simulated 3D space */}
              {heroScreenshots.map((screen, idx) => {
                // Generates staggered positioning for the isometric grid layers
                const offsets = [
                  "top-0 left-0 z-10",         // Top-left background screen
                  "top-16 left-20 z-20",      // Mid screen
                  "top-32 left-40 z-30"       // Front prominent screen
                ];

                const isCurrent = activeFrame === idx;
                const isAnyHovered = activeFrame !== null;

                return (
                  <div
                    key={idx}
                    className={`absolute w-[180px] sm:w-[210px] h-[370px] sm:h-[430px] ${offsets[idx]} transition-all duration-500 ease-out`}
                    style={{
                      transform: isCurrent 
                        ? "translateZ(40px) translateY(-20px)" 
                        : isAnyHovered 
                        ? "translateZ(0px) opacity(0.35)" 
                        : "translateZ(20px)"
                    }}
                    onMouseEnter={() => setActiveFrame(idx)}
                    onMouseLeave={() => setActiveFrame(null)}
                  >
                    {/* Shadow underneath each frame matching 3D projection */}
                    <div className="absolute inset-4 bg-black/60 blur-xl translate-y-8 translate-x-4 transition-opacity duration-300 opacity-80" />

                    {/* Premium Device Frame Container */}
                    <div className={`relative w-full h-full bg-black p-2 rounded-[2.2rem] transition-all duration-300 border border-yellow-500/20 ring-1
                      ${isCurrent ? 'ring-primary-400/80 shadow-[0_0_40px_rgba(234,179,8,0.4)]' : 'ring-yellow-500/20'}
                    `}>
                      {/* Notch simulation */}
                      <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-14 h-3 bg-black rounded-full z-20" />
                      
                      {/* Screen Content */}
                      <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden bg-black border border-yellow-500/10 shadow-inner">
                        <Image
                          src={screen.src}
                          alt={screen.alt}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                        
                        {/* Interactive overlay on active screen state */}
                        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 flex items-end p-4
                          ${isCurrent ? 'opacity-100' : 'opacity-0'}
                        `}>
                          <span className="text-black text-xs font-bold tracking-wider uppercase bg-yellow-400/80 px-2.5 py-1 rounded-md backdrop-blur-sm shadow-md">
                            {screen.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}