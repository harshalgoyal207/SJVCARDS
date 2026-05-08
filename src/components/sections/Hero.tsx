"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion } from "framer-motion";
import CardScene from "../hero/CardScene";
import BackgroundAnimation from "../ui/BackgroundAnimation";

export default function Hero() {
  const heroCards = [
    "/assets/cards/SOURAV.png",
    "/assets/cards/OREO.png",
    "/assets/cards/PIYUSH.png",
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-white">
      <BackgroundAnimation />
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sourav/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-kunali/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 container mx-auto h-full flex flex-col justify-center items-center text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-9xl md:text-[12rem] font-bebas leading-none tracking-tighter drop-shadow-[0_0_30px_rgba(235,54,54,0.3)]"
            >
              SJV <span className="text-sourav">CARDS</span>
            </motion.h1>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-2xl md:text-3xl font-montserrat font-bold tracking-[0.3em] uppercase text-sourav"
          >
            The Ultimate Family Battle Card Game
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="max-w-3xl mx-auto text-xl md:text-2xl text-foreground/70 font-poppins leading-relaxed"
          >
            A premium collectible strategy card game inspired by the iconic SJV universe. 
            Experience strategy, chaos, and competition like never before.
          </motion.p>
        </motion.div>
      </div>

      {/* 3D Scene Container */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <Canvas dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
            <CardScene cards={heroCards} />
          </Canvas>
        </Suspense>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="font-bebas text-sm tracking-widest opacity-50">SCROLL</span>
        <div className="w-[2px] h-10 bg-foreground/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-sourav" />
        </div>
      </motion.div>
    </section>
  );
}
