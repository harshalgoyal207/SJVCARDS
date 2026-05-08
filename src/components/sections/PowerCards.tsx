"use client";

import React from "react";
import { motion } from "framer-motion";

const powerCards = [
  {
    name: "CHACHAJI",
    power: "+2 DRAW",
    effect: "Next player draws 2 cards.",
    role: "Fast Attack",
    image: "/assets/cards/CHACHAJI.png",
    color: "from-red-500 to-orange-500",
    copies: "2 per color",
    totalCopies: 8,
    colors: ["bg-sourav", "bg-piyush", "bg-kunali", "bg-sahil"],
    strategy: "Play this early to pile pressure. Stack with another +2 to force +4 on the next player.",
  },
  {
    name: "CHACHI",
    power: "+4 DRAW + COLOR CHANGE",
    effect: "Next player draws 4 cards and the active color changes to your choice.",
    role: "Heavy Attack",
    image: "/assets/cards/CHACHIJI.png",
    color: "from-purple-500 to-pink-500",
    copies: "1 per color",
    totalCopies: 4,
    colors: ["bg-sourav", "bg-piyush", "bg-kunali", "bg-sahil"],
    strategy: "The most devastating attack card. Save it for critical moments when opponents have few cards left.",
  },
  {
    name: "AMMA",
    power: "REVERSE",
    effect: "The direction of play reverses. Clockwise becomes counter-clockwise and vice versa.",
    role: "Strategic Control",
    image: "/assets/cards/AMMA.png",
    color: "from-blue-500 to-cyan-500",
    copies: "2 per color",
    totalCopies: 8,
    colors: ["bg-sourav", "bg-piyush", "bg-kunali", "bg-sahil"],
    strategy: "Use to dodge an incoming attack or redirect play toward a weaker opponent.",
  },
  {
    name: "DADU",
    power: "SKIP ALL",
    effect: "All other players skip their turn. Play returns to you immediately.",
    role: "Mass Control",
    image: "/assets/cards/DADA.png",
    color: "from-emerald-500 to-teal-500",
    copies: "1 per color",
    totalCopies: 4,
    colors: ["bg-sourav", "bg-piyush", "bg-kunali", "bg-sahil"],
    strategy: "The ultimate tempo card. Use it when you're close to winning to lock everyone else out.",
  },
  {
    name: "BADE PAPA",
    power: "SHIELD",
    effect: "Blocks any incoming attack card (+2 or +4). The attack is completely nullified.",
    role: "Defensive",
    image: "/assets/cards/BADE PAPA.png",
    color: "from-yellow-500 to-amber-500",
    copies: "2 per color",
    totalCopies: 8,
    colors: ["bg-sourav", "bg-piyush", "bg-kunali", "bg-sahil"],
    strategy: "Hold onto this card when you suspect an attack is coming. Timing is everything.",
  },
  {
    name: "BADI MUMMY",
    power: "SAVE",
    effect: "Cancels any penalty or negative effect targeting you. Acts as a universal defense.",
    role: "Support",
    image: "/assets/cards/BADI MUMMY.png",
    color: "from-green-500 to-lime-500",
    copies: "2 per color",
    totalCopies: 8,
    colors: ["bg-sourav", "bg-piyush", "bg-kunali", "bg-sahil"],
    strategy: "Your safety net. Best used against unexpected attacks when you have no Shield available.",
  },
  {
    name: "AVANTIKA",
    power: "REFLECT",
    effect: "Reflects any attack back to the player who played it. They suffer their own attack.",
    role: "Counter Strategy",
    image: "/assets/cards/AVANTIKA.png",
    color: "from-indigo-500 to-blue-500",
    copies: "1 per color",
    totalCopies: 4,
    colors: ["bg-sourav", "bg-piyush", "bg-kunali", "bg-sahil"],
    strategy: "The most satisfying card in the game. Wait for a heavy +4 attack, then reflect it back.",
  },
  {
    name: "OREO",
    power: "WILD CARD",
    effect: "Can be played on any card regardless of color or number. Player chooses the next active color.",
    role: "Universal Wild",
    image: "/assets/cards/OREO.png",
    color: "from-gray-900 to-black",
    copies: "4 total (no color)",
    totalCopies: 4,
    colors: [],
    strategy: "The ultimate flex card. Use it to change the game's color to your strongest hand.",
    special: true,
  },
];

export default function PowerCards() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl md:text-8xl font-bebas leading-none mb-6"
          >
            POWER CARD <span className="text-sourav">UNIVERSE</span>
          </motion.h2>
          <p className="font-poppins text-lg opacity-60 max-w-2xl mx-auto">
            The heart of the chaos. Master these unique abilities to turn the tide of battle.
          </p>

          {/* Summary Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            <div className="text-center px-6">
              <p className="text-5xl font-bebas text-sourav">8</p>
              <p className="text-xs font-montserrat tracking-[0.2em] opacity-40 uppercase">Card Types</p>
            </div>
            <div className="text-center px-6">
              <p className="text-5xl font-bebas text-sourav">48</p>
              <p className="text-xs font-montserrat tracking-[0.2em] opacity-40 uppercase">Total Power Cards</p>
            </div>
            <div className="text-center px-6">
              <p className="text-5xl font-bebas text-sourav">4</p>
              <p className="text-xs font-montserrat tracking-[0.2em] opacity-40 uppercase">Colors</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {powerCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ 
                y: -15,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group cursor-pointer"
            >
              <div className={`relative aspect-[3/4] rounded-3xl overflow-hidden mb-6 shadow-xl transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)]`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                <img 
                  src={card.image} 
                  alt={card.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <h3 className="text-3xl font-bebas tracking-wide">{card.name}</h3>
                  <span className="text-[10px] font-bold tracking-[0.2em] opacity-40 uppercase">{card.role}</span>
                </div>
                <p className="text-sourav font-montserrat font-bold text-sm tracking-widest">{card.power}</p>
                <p className="text-sm font-poppins opacity-60 leading-relaxed">{card.effect}</p>
                
                {/* Color dots + copies */}
                <div className="flex items-center justify-between pt-2 border-t border-foreground/10">
                  <div className="flex gap-1.5">
                    {card.colors.length > 0 ? (
                      card.colors.map((c, ci) => (
                        <div key={ci} className={`w-3 h-3 rounded-full ${c}`} />
                      ))
                    ) : (
                      <div className="w-3 h-3 rounded-full bg-foreground" />
                    )}
                  </div>
                  <span className="text-[10px] font-montserrat font-bold tracking-wider opacity-50">
                    {card.copies} — {card.totalCopies} TOTAL
                  </span>
                </div>

                {/* Strategy tip */}
                <div className="bg-foreground/5 rounded-xl p-3 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-[10px] font-montserrat font-bold tracking-[0.15em] opacity-40 mb-1 uppercase">Strategy Tip</p>
                  <p className="text-xs font-poppins opacity-70 leading-relaxed">{card.strategy}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
