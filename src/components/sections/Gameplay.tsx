"use client";

import React from "react";
import { motion } from "framer-motion";

const steps = [
  { id: "01", title: "MATCH COLORS", desc: "Keep the flow going by matching the active family color." },
  { id: "02", title: "MATCH NUMBERS", desc: "Change the family by matching the card number." },
  { id: "03", title: "UNLEASH POWERS", desc: "Use character-specific cards to attack or defend." },
  { id: "04", title: "REVERSE & SKIP", desc: "Control the turn order and sabotage opponents." },
  { id: "05", title: "WILD OREO", desc: "Change to any color at any time with the legendary Oreo." },
  { id: "06", title: "EMPTY HAND", desc: "Be the first to discard all cards to win the battle!" },
];

export default function Gameplay() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-7xl md:text-8xl font-bebas leading-none mb-8"
            >
              HOW TO <span className="text-sourav">PLAY?</span>
            </motion.h2>
            <p className="text-xl font-poppins opacity-60 mb-12 max-w-xl">
              Easy to learn, hard to master. SJV CARDS combines classic matching mechanics with deep strategic layers.
            </p>

            <div className="space-y-4">
              {steps.map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.6, 
                    delay: i * 0.15,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  whileHover={{ x: 20, backgroundColor: "rgba(0, 0, 0, 0.03)" }}
                  className="group flex items-center gap-8 p-6 border-b border-foreground/10 transition-all duration-300 rounded-xl"
                >
                  <span className="text-4xl font-bebas text-sourav group-hover:scale-125 transition-transform">{step.id}</span>
                  <div>
                    <h3 className="text-2xl font-bebas tracking-wide group-hover:text-sourav transition-colors">{step.title}</h3>
                    <p className="text-sm font-poppins opacity-50 group-hover:opacity-100 transition-opacity">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, rotateY: 45 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="relative hidden lg:block"
          >
            <div className="absolute inset-0 bg-sourav/20 blur-[150px] rounded-full" />
            <div className="grid grid-cols-2 gap-4">
              <img src="/assets/cards/AMMA.png" className="w-full rotate-[-10deg] translate-y-10" alt="Card" />
              <img src="/assets/cards/SOURAV.png" className="w-full rotate-[10deg]" alt="Card" />
              <img src="/assets/cards/PIYUSH.png" className="w-full rotate-[-5deg] -translate-y-10" alt="Card" />
              <img src="/assets/cards/KUNALI.png" className="w-full rotate-[15deg] translate-x-10" alt="Card" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
