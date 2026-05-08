"use client";

import React from "react";
import { motion } from "framer-motion";

const composition = [
  { label: "ZERO CARDS", count: "4", desc: "1 per family color" },
  { label: "NUMBER CARDS", count: "72", desc: "2 sets of 1-9 per color" },
  { label: "POWER CARDS", count: "44", desc: "11 color-based powers per family" },
  { label: "OREO WILD", count: "4", desc: "The legendary black wildcards" },
];

export default function CardComposition() {
  return (
    <section className="py-32 bg-white border-y border-foreground/5">
      <div className="container mx-auto px-4 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-6xl md:text-7xl font-bebas leading-none mb-20"
        >
          COMPLETE DECK <span className="text-sourav">STRUCTURE</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {composition.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative p-10 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-500 group cursor-default"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-foreground text-background flex items-center justify-center rounded-2xl text-4xl font-bebas group-hover:bg-sourav transition-colors">
                {item.count}
              </div>
              <h3 className="mt-8 text-2xl font-bebas tracking-wide group-hover:text-sourav transition-colors">{item.label}</h3>
              <p className="mt-4 text-sm font-poppins opacity-50 uppercase tracking-widest">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="mt-32 p-12 bg-white rounded-[40px] border border-foreground/5 max-w-5xl mx-auto shadow-2xl transition-all duration-500"
        >
          <div className="flex flex-col md:flex-row items-center justify-around gap-12">
            <motion.div whileHover={{ scale: 1.1 }} className="text-center cursor-default group">
              <p className="text-8xl font-bebas leading-none group-hover:text-sourav transition-colors">124</p>
              <p className="font-montserrat font-bold tracking-[0.3em] opacity-40">TOTAL CARDS</p>
            </motion.div>
            <div className="h-[2px] w-20 bg-foreground/10 rotate-90 hidden md:block" />
            <motion.div whileHover={{ scale: 1.1 }} className="text-center cursor-default group">
              <p className="text-8xl font-bebas leading-none group-hover:text-sourav transition-colors">76</p>
              <p className="font-montserrat font-bold tracking-[0.3em] opacity-40">NUMBERS</p>
            </motion.div>
            <div className="h-[2px] w-20 bg-foreground/10 rotate-90 hidden md:block" />
            <motion.div whileHover={{ scale: 1.1 }} className="text-center cursor-default group">
              <p className="text-8xl font-bebas leading-none group-hover:text-sourav transition-colors">48</p>
              <p className="font-montserrat font-bold tracking-[0.3em] opacity-40">POWERS</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
