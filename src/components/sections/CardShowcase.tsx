"use client";

import React from "react";
import { motion } from "framer-motion";

const cards = [
  "/assets/cards/SOURAV.png",
  "/assets/cards/PIYUSH.png",
  "/assets/cards/KUNALI.png",
  "/assets/cards/SAHIL.png",
  "/assets/cards/OREO.png",
  "/assets/cards/AMMA.png",
  "/assets/cards/CHACHAJI.png",
  "/assets/cards/AVANTIKA.png",
  "/assets/cards/BADE PAPA.png",
  "/assets/cards/DADA.png",
];

export default function CardShowcase() {
  // Triple the cards array to ensure a seamless infinite loop
  const tickerCards = [...cards, ...cards, ...cards];

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 mb-20 text-center">
        <h2 className="text-7xl md:text-8xl font-bebas leading-none mb-6">
          COLLECTIBLE <span className="text-sourav">GALLERY</span>
        </h2>
        <p className="font-poppins text-lg opacity-60">Every card is a premium masterpiece of design and strategy.</p>
      </div>

      <div className="relative flex overflow-hidden py-10">
        <motion.div 
          initial={{ x: "-50%" }}
          animate={{ x: "0%" }}
          transition={{ 
            duration: 30, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-12 whitespace-nowrap"
        >
          {tickerCards.map((card, i) => (
            <div 
              key={i} 
              className="w-[280px] h-[400px] flex-shrink-0 group"
            >
              <img 
                src={card} 
                alt="SJV Card" 
                className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3" 
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
