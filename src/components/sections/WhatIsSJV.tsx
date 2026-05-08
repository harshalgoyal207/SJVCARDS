"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
  { label: "PREMIUM CARDS", value: "116", color: "text-sourav" },
  { label: "CARD FAMILIES", value: "4", color: "text-kunali" },
  { label: "POWER CARDS", value: "8", color: "text-piyush" },
  { label: "STRATEGIES", value: "∞", color: "text-sahil" },
];

export default function WhatIsSJV() {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl md:text-7xl font-bebas leading-none mb-8">
              WHAT IS <span className="text-sourav">SJV CARDS?</span>
            </h2>
            <div className="space-y-6 text-lg text-foreground/70 font-poppins">
              <p>
                SJV CARDS is more than just a game—it's a premium collectible experience inspired by the iconic SJV universe. 
                Designed for families and competitive gamers alike, it blends deep strategy with chaotic fun.
              </p>
              <p>
                The game features 116 high-quality cards divided into 4 main families, each with unique powers and character themes. 
                Whether you're matching colors, numbers, or unleashing devastating power cards, every move counts.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-12">
              {stats.map((stat, i) => (
                <div key={i} className="p-6 border border-foreground/5 bg-[#F8F8F8] rounded-2xl">
                  <p className={stat.color + " text-5xl font-bebas mb-2"}>{stat.value}</p>
                  <p className="font-montserrat font-bold text-xs tracking-widest uppercase opacity-60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-sourav/20 via-transparent to-kunali/20 rounded-3xl rotate-3" />
            <div className="absolute inset-0 bg-white border-2 border-foreground rounded-3xl p-8 flex flex-col justify-center items-center shadow-2xl">
              <img 
                src="/assets/cards/OREO.png" 
                alt="Oreo Legendary Card" 
                className="w-2/3 h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
              />
              <div className="mt-8 text-center">
                <h3 className="text-3xl font-bebas tracking-wide">LEGENDARY OREO</h3>
                <p className="font-poppins text-sm opacity-60 italic">The Universal Wild Card</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
