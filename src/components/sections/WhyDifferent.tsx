"use client";

import React from "react";
import { motion } from "framer-motion";

const features = [
  { title: "FAMILY ENTERTAINMENT", desc: "Built for every generation to play together." },
  { title: "STRATEGY GAMEPLAY", desc: "Calculated moves that can change in a second." },
  { title: "CREATOR UNIVERSE", desc: "A world inspired by the SJV legacy." },
  { title: "MODERN MECHANICS", desc: "Next-gen rules for faster, bolder games." },
];

export default function WhyDifferent() {
  return (
    <section className="py-40 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-7xl md:text-9xl font-bebas leading-none mb-16">
            WHY <span className="text-sourav">SJV CARDS?</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 text-center">
            {features.map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.3, duration: 0.8 }}
                className="space-y-4 group flex flex-col items-center"
              >
                <div className="w-16 h-[2px] bg-sourav group-hover:w-32 transition-all duration-500" />
                <h3 className="text-4xl font-bebas tracking-wide group-hover:text-sourav transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-base font-poppins opacity-50 leading-relaxed max-w-xs">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
