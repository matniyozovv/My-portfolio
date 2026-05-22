"use client";

import React, { useState } from "react";
import { Compass, BookOpen, MapPin, Milestone, Sun } from "lucide-react";

interface KhorezmSight {
  id: string;
  name: string;
  year: string;
  story: string;
  details: string;
  coordinates: string; // for high-tech SVG mapping mock
}

const SIGHTS: KhorezmSight[] = [
  {
    id: "ichan-qala",
    name: "Ichan Qala Fortification",
    year: "5th Century BC",
    story: "The first site in Central Asia to be designated as a UNESCO World Heritage site. An intact open-air medieval city protected by pristine tall clay battlements.",
    details: "Contains inside its walls more than 50 outstanding historic monuments and 250 ancient houses, dating mainly from the 18th or 19th centuries.",
    coordinates: "M 40,40 L 160,20 L 180,180 L 20,160 Z"
  },
  {
    id: "kalta-minor",
    name: "Kalta Minor Minaret",
    year: "1851 AD",
    story: "Commissioned by Muhammad Amin Khan to be the absolute tallest minaret in the entire Islamic world, reaching 80 meters. However, it remained gloriously unfinished.",
    details: "Fully covered in gorgeous glazed turquoise, emerald tiles, and beautiful dark majolica. The legendary silhouette of Khiva.",
    coordinates: "M 100,50 L 120,50 L 130,190 L 90,190 Z"
  },
  {
    id: "al-khwarizmi",
    name: "House of Al-Khwarizmi",
    year: "780 AD (Birth)",
    story: "Khorezm is the legendary birthplace of the legendary mathematician Muhammad ibn Musa al-Khwarizmi, who gifted the world 'Algebra' and 'Algorithm'.",
    details: "His astronomical and trigonometric charts laid the mathematical algorithms for modern computation, computing codes, and planetary science.",
    coordinates: "M 120,80 A 40,40 0 1,1 200,160"
  }
];

export default function HistoricalKhorezm() {
  const [activeSight, setActiveSight] = useState<KhorezmSight>(SIGHTS[0]);

  return (
    <div className="w-full bg-[#050b14] border border-orange-500/15 hover:border-orange-500/25 transition-all rounded-2xl p-4 sm:p-5 text-slate-100 flex flex-col gap-4">
      {/* Ancient Header indicator */}
      <div className="flex justify-between items-center border-b border-orange-500/15 pb-3">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-orange-400 animate-spin" style={{ animationDuration: '20s' }} />
          <span className="font-mono text-xs tracking-wider text-orange-300">HISTORICAL SITE SIMULATOR</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-orange-400/90 bg-orange-950/20 px-2 py-0.5 rounded border border-orange-500/10">
          <Sun className="w-3.5 h-3.5 text-orange-400" />
          <span>Uzbekistan, Khorezm</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* SVG Interactive Vector Screen */}
        <div className="md:col-span-5 bg-slate-950/90 rounded-xl p-3 border border-slate-900 flex flex-col justify-between items-center relative aspect-square overflow-hidden group">
          <div className="absolute top-2 left-3 text-[9px] font-mono text-slate-500">
            [ COORDINATES_MAP ]
          </div>

          {/* Interactive vector mapping */}
          <div className="w-full flex-1 flex items-center justify-center relative">
            <svg className="w-full h-40 max-w-[200px]" viewBox="0 0 220 220">
              {/* Outer boundary radar circles */}
              <circle cx="110" cy="110" r="100" fill="none" stroke="rgba(249, 115, 22, 0.08)" strokeDasharray="3,3" />
              <circle cx="110" cy="110" r="70" fill="none" stroke="rgba(249, 115, 22, 0.05)" />
              <circle cx="110" cy="110" r="40" fill="none" stroke="rgba(249, 115, 22, 0.1)" strokeDasharray="5,5" />

              {/* Dynamic pathway based on active selection */}
              <path
                d={activeSight.coordinates}
                fill="rgba(249, 115, 22, 0.15)"
                stroke="#f97316"
                strokeWidth="1.8"
                className="transition-all duration-500 ease-in-out"
                style={{ filter: "drop-shadow(0 0 4px rgba(249, 115, 22, 0.3))" }}
              />

              {/* Central pulse dot representing Al Khwarizmi origin */}
              <circle cx="110" cy="110" r="5" fill="#f97316" className="animate-pulse" />
            </svg>

            {/* Glowing tech overlay */}
            <div className="absolute inset-x-0 bottom-1 flex justify-center text-[10px] font-mono text-orange-400">
              SECTOR ACTIVE: <span className="text-white ml-1 font-bold">{activeSight.id.toUpperCase()}</span>
            </div>
          </div>

          <p className="text-[10px] text-center text-slate-500 font-mono">
            Hover selectors to inspect UNESCO coordinates.
          </p>
        </div>

        {/* Sights selector tabs & storyteller */}
        <div className="md:col-span-7 flex flex-col justify-between gap-3">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap gap-2">
              {SIGHTS.map((sight) => (
                <button
                  key={sight.id}
                  onClick={() => setActiveSight(sight)}
                  className={`cursor-pointer px-3 py-1.5 rounded-lg font-mono text-[11px] border transition-all ${
                    activeSight.id === sight.id
                      ? "bg-orange-500/15 border-orange-500 text-orange-300 font-medium"
                      : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {sight.name.split(" ")[0]}
                </button>
              ))}
            </div>

            <div className="mt-2 space-y-2">
              <div className="flex items-baseline gap-2">
                <h5 className="font-display font-bold text-base text-orange-200">{activeSight.name}</h5>
                <span className="text-[10px] bg-slate-900 px-1.5 py-0.5 border border-slate-800 rounded text-slate-400 font-mono">
                  {activeSight.year}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {activeSight.story}
              </p>

              <div className="p-2 bg-slate-950 rounded-lg border border-slate-900 text-[11px] text-slate-400 italic">
                {activeSight.details}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-2">
            <Milestone className="w-3.5 h-3.5 text-orange-500" />
            <span>Design inspiration modeled after ancient terracotta clay walls and turquoise mosaic tiles.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
