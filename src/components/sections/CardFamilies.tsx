"use client";

import React from "react";
import { motion } from "framer-motion";

const families = [
  {
    name: "SOURAV FAMILY",
    color: "bg-sourav",
    textColor: "text-sourav",
    bgLight: "bg-[#FFF5F5]",
    description: "The main red number card family. Represents energy and bold strategy.",
    image: "/assets/cards/SOURAV.png",
    accent: "Red",
  },
  {
    name: "PIYUSH FAMILY",
    color: "bg-piyush",
    textColor: "text-piyush",
    bgLight: "bg-[#FFF8E7]",
    description: "The vibrant yellow number card family. Focuses on speed and quick thinking.",
    image: "/assets/cards/PIYUSH.png",
    accent: "Yellow",
  },
  {
    name: "KUNALI FAMILY",
    color: "bg-kunali",
    textColor: "text-kunali",
    bgLight: "bg-[#F4F8FF]",
    description: "The cool blue number card family. Master of calculated moves and balance.",
    image: "/assets/cards/KUNALI.png",
    accent: "Blue",
  },
  {
    name: "SAHIL FAMILY",
    color: "bg-sahil",
    textColor: "text-sahil",
    bgLight: "bg-[#F5FFF4]",
    description: "The fresh green number card family. Strategy focused on defense and control.",
    image: "/assets/cards/SAHIL.png",
    accent: "Green",
  },
];

const compositionData = {
  numbers: [
    { type: "0 CARD", qty: 1 },
    { type: "1-9 CARDS", qty: "2 EACH (18 TOTAL)" },
  ],
  powers: [
    { name: "CHACHAJI (+2)", qty: 2 },
    { name: "AMMA (REVERSE)", qty: 2 },
    { name: "BADE PAPA (SHIELD)", qty: 2 },
    { name: "BADI MUMMY (SAVE)", qty: 2 },
    { name: "CHACHI (+4)", qty: 1 },
    { name: "DADU (SKIP ALL)", qty: 1 },
    { name: "AVANTIKA (REFLECT)", qty: 1 },
  ]
};

export default function CardFamilies() {
  return (
    <section className="py-0 overflow-hidden">
      {families.map((family, i) => (
        <div key={i} className={`min-h-screen flex items-center ${family.bgLight} relative px-4 py-20`}>
          <div className="container mx-auto relative z-10">
            <div className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-20 items-center`}>
              <motion.div 
                initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="flex-1 space-y-8"
              >
                <p className={`font-montserrat font-bold tracking-[0.3em] ${family.textColor} uppercase`}>
                  FAMILY {i + 1}
                </p>
                <h2 className="text-7xl md:text-9xl font-bebas leading-none tracking-tighter">
                  {family.name}
                </h2>
                <p className="text-xl md:text-2xl font-poppins text-foreground/70 max-w-xl">
                  {family.description}
                </p>

                {/* Detailed Composition Table */}
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div className="space-y-4">
                    <h4 className="font-bebas text-2xl tracking-wide border-b border-foreground/10 pb-2">NUMBER CARDS</h4>
                    {compositionData.numbers.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm font-poppins">
                        <span className="opacity-60">{item.type}</span>
                        <span className="font-bold">{item.qty}</span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-foreground/10 flex justify-between items-center font-bebas text-xl">
                      <span>TOTAL NUMBERS</span>
                      <span className={family.textColor}>19</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-bebas text-2xl tracking-wide border-b border-foreground/10 pb-2">POWER CARDS</h4>
                    {compositionData.powers.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs font-poppins">
                        <span className="opacity-60">{item.name}</span>
                        <span className="font-bold">{item.qty}</span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-foreground/10 flex justify-between items-center font-bebas text-xl">
                      <span>TOTAL POWERS</span>
                      <span className={family.textColor}>11</span>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t-2 border-foreground/5">
                  <p className="font-bebas text-4xl">GRAND TOTAL: <span className={family.textColor}>30 CARDS</span></p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 100, rotate: i % 2 === 0 ? 10 : -10 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                className="flex-1 relative"
              >
                <div className={`absolute inset-0 ${family.color} opacity-10 blur-[100px] rounded-full`} />
                <img 
                  src={family.image} 
                  alt={family.name} 
                  className="w-full max-w-lg mx-auto drop-shadow-[0_50px_80px_rgba(0,0,0,0.2)] hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Elements */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className={`absolute -top-10 -right-10 w-24 h-24 ${family.color} rounded-full opacity-20`}
                />
              </motion.div>
            </div>
          </div>
          
          {/* Big Background Text */}
          <div className="absolute -bottom-20 -right-10 pointer-events-none opacity-[0.03] select-none">
            <h3 className="text-[30vw] font-bebas leading-none">{family.accent}</h3>
          </div>
        </div>
      ))}
    </section>
  );
}

