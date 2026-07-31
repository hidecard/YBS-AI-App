"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronRight, Home, Bot, Megaphone, Bus, Search, Star, Trophy } from "lucide-react";

const tabs = [
  {
    id: "home",
    name: "Home",
    icon: Home,
    description: "Quick actions, commute predictions, nearest stops, travel tips, recent searches",
    screenshot: "/screenshots/home page.jpg",
  },
  {
    id: "assistant",
    name: "AI Assistant",
    icon: Bot,
    description: "Burmese NLP chat interface for route queries with quick query chips",
    screenshot: "/screenshots/ai_ass.jpg",
  },
  {
    id: "new",
    name: "YBS New",
    icon: Megaphone,
    description: "Community real-time bus updates with voting and post reporting",
    screenshot: "/screenshots/ybs new.jpg",
  },
  {
    id: "routes",
    name: "Routes",
    icon: Bus,
    description: "Browse all YBS routes with OSM map, live bus positions, and stop details",
    screenshot: "/screenshots/route detail.jpg",
  },
  {
    id: "find",
    name: "Find Route",
    icon: Search,
    description: "Point-to-point planner with autocomplete, map picker, and Near Me GPS",
    screenshot: "/screenshots/find route.jpg",
  },
  {
    id: "favorites",
    name: "Favorites",
    icon: Star,
    description: "Saved trips, favorite stops and routes in one organized place",
    screenshot: "/screenshots/fav list.jpg",
  },
  {
    id: "leaderboard",
    name: "Leaderboard",
    icon: Trophy,
    description: "Community ranking, badge progression, and reward redemption",
    screenshot: "/screenshots/leaderboard list.jpg",
  },
];

export default function AppShowcase() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  const activeIndex = tabs.findIndex((t) => t.id === activeTab);

  const prevTab = tabs[(activeIndex - 1 + tabs.length) % tabs.length];
  const currentTab = tabs[activeIndex];
  const nextTab = tabs[(activeIndex + 1) % tabs.length];

  // Async timeout များကို ဖယ်ရှားပြီး State ကို တိုက်ရိုက် ပြောင်းလဲစေခြင်း
  const handleTabClick = (id: string) => {
    setActiveTab(id);
  };

  return (
    <section id="screenshots" className="py-24 md:py-32 bg-black relative overflow-hidden">
      {/* Decorative Minimalist Lighting */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-primary-500/10 to-transparent blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-500/5 rounded-full filter blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 text-primary-400 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
            Interactive Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 tracking-tight">
            7-Tab Interface
          </h2>
          <p className="text-lg text-yellow-100/60 max-w-2xl mx-auto leading-relaxed">
            Engineered using a structured <code className="text-primary-400 font-mono text-sm px-1.5 py-0.5 bg-black rounded border border-yellow-500/20">IndexedStack</code> navigation layer for instantaneous view swaps and background state preservation.
          </p>
        </div>

        {/* Two-Column Workspace Layout */}
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">

          {/* Left Panel: Clean Tab Nav Strips */}
          <div className="space-y-2.5 lg:col-span-5 order-2 lg:order-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`group w-full text-left flex items-start gap-4 p-4 rounded-xl transition-all duration-300 border ${
                    isActive
                      ? "bg-primary-500/10 border-primary-500/30 shadow-md shadow-primary-500/5"
                      : "bg-transparent border-transparent hover:bg-primary-500/5 hover:border-primary-500/10"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-br from-primary-500 to-yellow-500 text-white shadow-sm"
                      : "bg-primary-500/10 text-primary-400 group-hover:text-primary-300"
                  }`}>
                    <Icon size={18} />
                  </div>

                  <div className="flex-1 min-w-0 pt-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`font-bold text-sm transition-colors ${isActive ? "text-primary-400" : "text-white group-hover:text-primary-400"}`}>
                        {tab.name}
                      </h3>
                      <ChevronRight size={14} className={`text-yellow-500/30 transition-transform duration-300 ${isActive ? 'translate-x-0.5 text-primary-400' : 'group-hover:translate-x-0.5'}`} />
                    </div>
                    <p className={`text-xs mt-1 leading-relaxed transition-colors line-clamp-2 ${isActive ? 'text-yellow-100/70' : 'text-yellow-100/40 group-hover:text-yellow-100/60'}`}>
                      {tab.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Panel: Phone Mockup */}
          <div className="lg:col-span-7 flex justify-center items-center order-1 lg:order-2">
            <div className="relative w-full max-w-[540px] h-[420px] sm:h-[480px] flex items-center justify-center">

              {/* Left Wing (Previous Viewport Preview) */}
              <div
                onClick={() => handleTabClick(prevTab.id)}
                className="absolute left-0 w-[140px] sm:w-[160px] h-[280px] sm:h-[330px] rounded-[1.8rem] overflow-hidden border border-yellow-500/10 bg-black opacity-20 scale-90 blur-[1px] cursor-pointer transition-all duration-500 hover:opacity-40 z-10"
              >
                {/* Div Container တွင် Key ပေး၍ Element တစ်ခုလုံးကို force re-render လုပ်ခြင်း */}
                <div key={`prev-${prevTab.id}`} className="relative w-full h-full">
                  <Image
                    src={prevTab.screenshot}
                    alt="Previous View Context"
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Central Premium Device Showcase Container */}
              <div className="relative w-[210px] sm:w-[240px] h-[410px] sm:h-[470px] z-20 transition-transform duration-500">
                {/* Simulated Soft Phone Shadow Layer */}
                <div className="absolute inset-x-6 bottom-[-20px] h-8 bg-black/80 blur-xl rounded-full mix-blend-multiply" />

                {/* Physical Chassis Outlines */}
                <div className="relative w-full h-full bg-black p-2.5 rounded-[2.8rem] border border-yellow-500/20 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] ring-1 ring-yellow-500/10">
                  {/* Dynamic Island Sensor Bar */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-30 border border-yellow-500/20" />

                  {/* Internal Glass Window */}
                  <div className="relative w-full h-full rounded-[2.2rem] overflow-hidden bg-black border border-yellow-500/10">
                    
                    {/* Div Container တွင် Key ပေး၍ Element တစ်ခုလုံးကို force re-render လုပ်ခြင်း */}
                    <div key={`current-${currentTab.id}`} className="relative w-full h-full">
                      <Image
                        src={currentTab.screenshot}
                        alt={`YBS AI ${currentTab.name} Active Frame`}
                        fill
                        unoptimized
                        className="object-cover object-top opacity-100 scale-100 transition-all duration-200"
                      />
                    </div>

                    {/* Bottom Status Header Badge */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-yellow-500/20 shadow-md">
                      <p className="text-[10px] uppercase tracking-widest font-extrabold bg-gradient-to-r from-primary-400 to-yellow-400 bg-clip-text text-transparent whitespace-nowrap">
                        {currentTab.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Wing (Next Viewport Preview) */}
              <div
                onClick={() => handleTabClick(nextTab.id)}
                className="absolute right-0 w-[140px] sm:w-[160px] h-[280px] sm:h-[330px] rounded-[1.8rem] overflow-hidden border border-yellow-500/10 bg-black opacity-20 scale-90 blur-[1px] cursor-pointer transition-all duration-500 hover:opacity-40 z-10"
              >
                {/* Div Container တွင် Key ပေး၍ Element တစ်ခုလုံးကို force re-render လုပ်ခြင်း */}
                <div key={`next-${nextTab.id}`} className="relative w-full h-full">
                  <Image
                    src={nextTab.screenshot}
                    alt="Next View Context"
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}