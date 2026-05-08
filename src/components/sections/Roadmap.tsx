"use client";

import React from "react";
import { motion } from "framer-motion";

const milestones = [
  { year: "2024 Q3", title: "GEN 1 LAUNCH", desc: "The original 116 cards family battle release." },
  { year: "2024 Q4", title: "GOLD EDITION", desc: "Limited edition holographic power cards." },
  { year: "2025 Q1", title: "EXPANSION PACK", desc: "32 new character cards and mechanics." },
  { year: "2025 Q2", title: "MOBILE APP", desc: "Digital SJV universe on iOS & Android." },
  { year: "2025 Q3", title: "TOURNAMENT MODE", desc: "Official competitive family leagues." },
];

export default function Roadmap() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl md:text-8xl font-bebas leading-none mb-6"
          >
            FUTURE <span className="text-kunali">VISION</span>
          </motion.h2>
          <p className="font-poppins text-lg opacity-60 max-w-2xl mx-auto">
            The SJV universe is just beginning. Join us on our journey to redefine family gaming.
          </p>
        </div>

        <div className="relative">
          {/* Horizontal Line */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-foreground/10 hidden lg:block" />
          
          <div className="flex flex-col lg:flex-row justify-between gap-12 relative z-10">
            {milestones.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 text-center group"
              >
                <div className="mb-6 lg:mb-0 relative">
                  <div className="w-6 h-6 bg-foreground rounded-full mx-auto relative z-20 group-hover:scale-150 transition-transform duration-300 group-hover:bg-kunali" />
                </div>
                <div className={`mt-8 ${i % 2 === 0 ? "lg:mt-16" : "lg:-mt-48"} bg-[#F8F8F8] p-8 rounded-2xl border border-foreground/5 hover:shadow-xl transition-all duration-500`}>
                  <span className="text-kunali font-montserrat font-bold text-xs tracking-[0.2em]">{item.year}</span>
                  <h3 className="text-3xl font-bebas tracking-wide my-4">{item.title}</h3>
                  <p className="text-sm font-poppins opacity-60">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
